// 메디치: 오픈월드 소셜 RPG — 통합 서버 (v0.9 배포판)
// - 정적 게임 파일(dist/) 서빙 + WebSocket 릴레이를 같은 포트에서 (배포 1개 서비스로 해결)
// - WS 경로: /ws  |  정원 30명  |  회의 룸(화상) 분리
// 실행: node server.cjs   (dist가 없으면 npm run build 먼저)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 8080;
const DIST = path.join(__dirname, 'dist');
const MAX_PLAYERS = 30;
const clients = new Set();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(req.url.split('?')[0]); } catch (e) { urlPath = '/'; }
  if (urlPath === '/ws') return; // WebSocket 업그레이드는 아래에서 처리
  if (urlPath === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('ok');
  }

  let file = path.normalize(path.join(DIST, urlPath === '/' ? 'index.html' : urlPath));
  if (!file.startsWith(DIST)) { res.writeHead(403); return res.end('forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) {
      // SPA 폴백
      fs.readFile(path.join(DIST, 'index.html'), (e2, d2) => {
        if (e2) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('dist 폴더가 없습니다 — npm run build 먼저 실행'); }
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(d2);
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  if (clients.size >= MAX_PLAYERS) {
    ws.send(JSON.stringify({ type: 'full' }));
    ws.close();
    return;
  }
  ws.id = Math.random().toString(36).slice(2);
  ws.inVideoRoom = false;
  clients.add(ws);

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw); } catch (e) { return; }

    if (msg.type === 'join') {
      ws.send(JSON.stringify({
        type: 'welcome',
        id: ws.id,
        peers: [...clients].filter(c => c !== ws).map(c => ({ id: c.id, cls: c.cls, lv: c.lv, g: c.g, name: c.name })),
        videoPeers: [...clients].filter(c => c !== ws && c.inVideoRoom).map(c => c.id),
      }));
      const joinMsg = JSON.stringify({ type: 'join', id: ws.id, cls: ws.cls, lv: ws.lv, g: ws.g, name: ws.name });
      clients.forEach(c => { if (c !== ws) c.send(joinMsg); });
    } else if (msg.type === 'meta') {
      ws.cls = msg.cls; ws.lv = msg.lv; ws.g = msg.g; ws.name = String(msg.name || ws.name || '').slice(0, 12);
      const metaMsg = JSON.stringify({ type: 'meta', id: ws.id, cls: ws.cls, lv: ws.lv, g: ws.g, name: ws.name });
      clients.forEach(c => { if (c !== ws) c.send(metaMsg); });
    } else if (msg.type === 'chat') {
      const data = JSON.stringify({ type: 'chat', id: ws.id, name: ws.name, text: String(msg.text).slice(0, 300) });
      clients.forEach(c => { if (c !== ws) c.send(data); });
    } else if (msg.type === 'pos') {
      const data = JSON.stringify({ type: 'pos', id: ws.id, x: +msg.x || 0, z: +msg.z || 0, ry: +msg.ry || 0 });
      clients.forEach(c => { if (c !== ws) c.send(data); });
    } else if (msg.type === 'fx') {
      const data = JSON.stringify({ type: 'fx', id: ws.id, skill: String(msg.skill || '').slice(0, 40), x: +msg.x || 0, z: +msg.z || 0, dirX: +msg.dirX || 0, dirZ: +msg.dirZ || 0 });
      clients.forEach(c => { if (c !== ws) c.send(data); });
    } else if (msg.type === 'video_join') {
      ws.inVideoRoom = true;
      clients.forEach(c => { if (c !== ws) c.send(JSON.stringify({ type: 'video_member', id: ws.id, in: true })); });
    } else if (msg.type === 'video_leave') {
      ws.inVideoRoom = false;
      clients.forEach(c => { if (c !== ws) c.send(JSON.stringify({ type: 'video_member', id: ws.id, in: false })); });
    } else if (msg.to && msg.to !== ws.id) {
      for (const c of clients) {
        if (c.id === msg.to) { c.send(JSON.stringify({ ...msg, from: ws.id })); break; }
      }
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
    const leaveMsg = JSON.stringify({ type: 'leave', id: ws.id });
    clients.forEach(c => c.send(leaveMsg));
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Medici RPG server on http://0.0.0.0:${PORT}  (game + relay, capacity ${MAX_PLAYERS})`);
});
