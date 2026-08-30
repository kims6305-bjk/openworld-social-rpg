// 멀티플레이어: 시그널링 + 텍스트 채팅 + 위치/이펙트 릴레이 + 회의 룸(화상/마이크/화면공유) — TRD §8
// 화상은 회의 룸 참가자끼리만 연결된다(30인 월드와 분리). main.js는 콜백으로 월드 이벤트를 받는다.

let ws = null;
let myId = null;
let myStream = null;
let selfBox = null;
let inRoom = false;
const peers = {};          // id -> { pc, boxes } — 회의 룸 멤버만 생성
const ICE_SERVERS = [{ urls: 'stun:stun.l.google.com:19302' }];

let cb = {};
export function initMultiplayer(callbacks = {}) {
  cb = callbacks;

  // --- 참여자 비디오 박스 ---
  const participants = document.getElementById('participants');
  function addBox(id, stream, label, target, muted = true) {
    const wrap = document.createElement('div');
    wrap.className = 'pwrap';
    const video = document.createElement('video');
    video.srcObject = stream;
    video.autoplay = true;
    video.playsInline = true;
    video.muted = muted;
    wrap.appendChild(video);
    const lbl = document.createElement('div');
    lbl.className = 'pid';
    lbl.textContent = label || id.slice(0, 4);
    wrap.appendChild(lbl);
    (target || participants).appendChild(wrap);
    makeDraggable(wrap);
    makeResizable(wrap);
    return { wrap, video };
  }

  function makeDraggable(el) {
    let startX, startY, startLeft, startTop, moving = false;
    el.addEventListener('mousedown', (e) => {
      if (e.target.tagName === 'VIDEO') return;
      moving = true;
      startX = e.clientX; startY = e.clientY;
      startLeft = el.offsetLeft; startTop = el.offsetTop;
      el.style.cursor = 'grabbing';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!moving) return;
      el.style.left = (startLeft + e.clientX - startX) + 'px';
      el.style.top = (startTop + e.clientY - startY) + 'px';
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    });
    window.addEventListener('mouseup', () => {
      if (moving) { moving = false; el.style.cursor = 'grab'; }
    });
  }

  function makeResizable(el) {
    const handle = document.createElement('div');
    handle.className = 'resize';
    el.appendChild(handle);
    let startX, startY, startW, startH, resizing = false;
    handle.addEventListener('mousedown', (e) => {
      resizing = true;
      startX = e.clientX; startY = e.clientY;
      startW = el.offsetWidth; startH = el.offsetHeight;
      e.preventDefault();
      e.stopPropagation();
    });
    window.addEventListener('mousemove', (e) => {
      if (!resizing) return;
      el.style.width = Math.max(120, startW + e.clientX - startX) + 'px';
      el.style.height = Math.max(80, startH + e.clientY - startY) + 'px';
    });
    window.addEventListener('mouseup', () => { resizing = false; });
  }

  function setupSelfBox() {
    if (selfBox || !myId || !myStream) return;
    selfBox = addBox(myId, myStream, '나');
  }

  // --- WebSocket ---
  const wsProto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  // 개발(vite 5173)에서는 프록시된 :8080, 배포(동일 오리진)에서는 /ws — TRD §8
  const wsBase = (location.port === '5173' || location.port === '4173')
    ? `${location.hostname}:8080`
    : location.host;
  ws = new WebSocket(`${wsProto}//${wsBase}/ws`);
  ws.onopen = () => ws.send(JSON.stringify({ type: 'join' }));
  ws.onmessage = async (e) => {
    let msg;
    try { msg = JSON.parse(e.data); } catch (err) { return; }

    if (msg.type === 'full') {
      systemMsg('서버 정원(30명)이 가득 찼습니다. 잠시 후 다시 시도하세요.');
      cb.onFull && cb.onFull();
    } else if (msg.type === 'welcome') {
      myId = msg.id;
      const vp = (msg.videoPeers || []).length;
      systemMsg(`접속 완료 — 내 ID ${myId.slice(0, 4)} | 월드 ${msg.peers.length}명 | 회의 중 ${vp}명`);
      (msg.peers || []).forEach(p => cb.onPeerJoin && cb.onPeerJoin(p.id, p.cls, p.lv, p.g, p.name));
      cb.onReady && cb.onReady(myId);
    } else if (msg.type === 'join') {
      systemMsg(`${msg.id.slice(0, 4)}님이 입장했습니다.`);
      cb.onPeerJoin && cb.onPeerJoin(msg.id, msg.cls, msg.lv, msg.g, msg.name);
    } else if (msg.type === 'meta') {
      cb.onPeerMeta && cb.onPeerMeta(msg.id, msg.cls, msg.lv, msg.g, msg.name);
    } else if (msg.type === 'leave') {
      systemMsg(`${msg.id.slice(0, 4)}님이 퇴장했습니다.`);
      removePeer(msg.id);
      cb.onPeerLeave && cb.onPeerLeave(msg.id);
    } else if (msg.type === 'chat') {
      addChat(msg.name || msg.id, msg.text);
    } else if (msg.type === 'pos') {
      cb.onPeerMove && cb.onPeerMove(msg.id, msg.x, msg.z, msg.ry);
    } else if (msg.type === 'fx') {
      cb.onPeerFx && cb.onPeerFx(msg.id, msg.skill, msg.x, msg.z, msg.dirX, msg.dirZ);
    } else if (msg.type === 'video_member') {
      if (msg.in) {
        systemMsg(`${msg.id.slice(0, 4)}님이 회의에 참가했습니다.`);
        cb.onVideoMemberJoin && cb.onVideoMemberJoin(msg.id);
        if (inRoom) await createOffer(msg.id);
      } else {
        systemMsg(`${msg.id.slice(0, 4)}님이 회의를 나갔습니다.`);
        removePeer(msg.id);
        cb.onVideoMemberLeave && cb.onVideoMemberLeave(msg.id);
      }
    } else if (msg.from && msg.from !== myId) {
      const peer = peers[msg.from];
      if (!peer) return; // 회의 룸 멤버가 아닌 피어와는 WebRTC하지 않는다
      if (msg.type === 'offer') {
        await peer.pc.setRemoteDescription(msg.sdp);
        const answer = await peer.pc.createAnswer();
        await peer.pc.setLocalDescription(answer);
        wsSend({ type: 'answer', sdp: peer.pc.localDescription, to: msg.from });
      } else if (msg.type === 'answer') {
        if (peer.pc.signalingState !== 'stable') {
          await peer.pc.setRemoteDescription(msg.sdp).catch(() => {});
        }
      } else if (msg.type === 'ice' && msg.candidate) {
        try { await peer.pc.addIceCandidate(msg.candidate); } catch (err) { /* 무시 */ }
      }
    }
  };

  // --- 회의 참가 / 나가기 ---
  const meetingBtn = document.getElementById('meetingBtn');
  if (meetingBtn) {
    meetingBtn.addEventListener('click', async () => {
      if (!inRoom) {
        try {
          myStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        } catch (err) {
          systemMsg('카메라/마이크를 사용할 수 없습니다. 권한을 확인하세요.');
          return;
        }
        inRoom = true;
        wsSend({ type: 'video_join' });
        setupSelfBox();
        meetingBtn.textContent = '회의 나가기';
        systemMsg('회의 룸에 참가했습니다. (화상·마이크·화면공유 활성)');
      } else {
        leaveRoom();
      }
    });
  }
  function leaveRoom() {
    inRoom = false;
    wsSend({ type: 'video_leave' });
    if (myStream) { myStream.getTracks().forEach(t => t.stop()); myStream = null; }
    if (selfBox) {
      if (selfBox.wrap.parentNode) selfBox.wrap.parentNode.removeChild(selfBox.wrap);
      selfBox = null;
    }
    Object.keys(peers).forEach(id => removePeer(id));
    const meetingBtn = document.getElementById('meetingBtn');
    if (meetingBtn) meetingBtn.textContent = '회의 참가';
    systemMsg('회의 룸에서 나왔습니다.');
  }

  // --- 화면공유 (회의 룸 안에서만) ---
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      if (!inRoom) { systemMsg('화면공유는 회의 참가 중에만 가능합니다.'); return; }
      try {
        const screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
        const screenArea = document.getElementById('screenShareArea');
        if (screenArea) screenArea.innerHTML = '';
        const myBox = addBox(myId, screen, '화면공유', screenArea);
        for (const id of Object.keys(peers)) {
          screen.getTracks().forEach(t => { try { peers[id].pc.addTrack(t, screen); } catch (e) {} });
        }
        screen.getTracks()[0].onended = () => {
          if (myBox.wrap.parentNode) myBox.wrap.parentNode.removeChild(myBox.wrap);
          if (screenArea) screenArea.innerHTML = '';
        };
      } catch (e) { /* 취소됨 */ }
    });
  }

  // --- 채팅 ---
  const chatbox = document.getElementById('chatbox');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  function addChat(id, text) {
    const div = document.createElement('div');
    div.className = 'msg player';
    div.textContent = `[${id}] ${text}`;
    chatbox.insertBefore(div, chatbox.lastElementChild);
    chatbox.scrollTop = chatbox.scrollHeight;
  }
  function sendChat() {
    const text = chatInput.value.trim();
    if (!text || !ws || ws.readyState !== 1) return;
    ws.send(JSON.stringify({ type: 'chat', text }));
    addChat(myName || '나', text);
    chatInput.value = '';
  }
  chatSend.addEventListener('click', sendChat);
  chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendChat(); });
}

// --- 시스템 메시지 (입장/퇴장/퀘스트/레벨업 등) ---
export function systemMsg(text) {
  const chatbox = document.getElementById('chatbox');
  const div = document.createElement('div');
  div.className = 'msg system';
  div.textContent = `* ${text}`;
  chatbox.insertBefore(div, chatbox.lastElementChild);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function wsSend(obj) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj));
}

export function sendPosition(x, z, ry) { wsSend({ type: 'pos', x, z, ry }); }
let myName = '';
export function setName(name) { myName = name; wsSend({ type: 'meta', name }); }
export function sendMeta(cls, lv, g) { wsSend({ type: 'meta', cls, lv, g }); }
export function sendFx(skill, x, z, dirX, dirZ) { wsSend({ type: 'fx', skill, x, z, dirX, dirZ }); }

// --- WebRTC 피어 (회의 룸 멤버 한정) ---
function ensurePeer(id) {
  if (peers[id]) return peers[id];
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  peers[id] = { pc, boxes: [] };
  pc.onicecandidate = (e) => {
    if (e.candidate) wsSend({ type: 'ice', candidate: e.candidate, to: id });
  };
  pc.ontrack = (e) => {
    const participants = document.getElementById('participants');
    const box = addBoxRemote(participants, id, e.streams[0]);
    peers[id].boxes.push(box);
  };
  if (myStream) {
    myStream.getTracks().forEach(t => pc.addTrack(t, myStream));
  }
  return peers[id];
}

function addBoxRemote(participants, id, stream) {
  const wrap = document.createElement('div');
  wrap.className = 'pwrap';
  const video = document.createElement('video');
  video.srcObject = stream;
  video.autoplay = true;
  video.playsInline = true;
  video.muted = false; // 마이크 소리 재생 (회의 참가 제스처 이후 생성이라 자동재생 허용)
  wrap.appendChild(video);
  const lbl = document.createElement('div');
  lbl.className = 'pid';
  lbl.textContent = id.slice(0, 4);
  wrap.appendChild(lbl);
  participants.appendChild(wrap);
  return { wrap, video };
}

async function createOffer(id) {
  const peer = ensurePeer(id);
  const offer = await peer.pc.createOffer();
  await peer.pc.setLocalDescription(offer);
  wsSend({ type: 'offer', sdp: peer.pc.localDescription, to: id });
}

function removePeer(id) {
  if (!peers[id]) return;
  (peers[id].boxes || []).forEach(b => {
    if (b.wrap && b.wrap.parentNode) b.wrap.parentNode.removeChild(b.wrap);
    if (b.video && b.video.srcObject) {
      b.video.srcObject.getTracks().forEach(t => t.stop());
      b.video.srcObject = null;
    }
  });
  if (peers[id].pc) peers[id].pc.close();
  delete peers[id];
}
