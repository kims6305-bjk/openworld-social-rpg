# -*- coding: utf-8 -*-
# v0.8 패치 B: K 스킬북, 모션보기 가시화, 몬스터 클릭 정보판, NPC 팔/플레이어 신발, 미리보기 앵커
p = 'src/main.js'
s = open(p, encoding='utf-8').read()

# B1) K키 스킬북
s = s.replace("""  if (e.code === 'KeyE' && !isTyping() && player.cls) {""",
"""  if (e.code === 'KeyK' && !isTyping() && player.cls) {
    toggleSkillbook();
    return;
  }
  if (e.code === 'KeyE' && !isTyping() && player.cls) {""")

s = s.replace("""function closeDialogue() {
  dialogueOpen = false;
  dialogueNpc = null;
  dlgBox.style.display = 'none';
}""",
"""function closeDialogue() {
  dialogueOpen = false;
  dialogueNpc = null;
  dlgBox.style.display = 'none';
}

// --- 스킬북 (K): 배운 스킬 드래그 배치 ---
const sbPanel = document.getElementById('skillbookPanel');
document.getElementById('sbClose').addEventListener('click', () => sbPanel.style.display = 'none');
function toggleSkillbook() {
  if (sbPanel.style.display === 'block') { sbPanel.style.display = 'none'; return; }
  openSkillbook();
}
function openSkillbook() {
  const grid = document.getElementById('sbGrid');
  const learnedNames = player.learned.map(x => x.name);
  const rows = player.learned.map(sk => {
    const slotNo = player.bindings.findIndex(b => b === sk.name);
    const slotText = slotNo >= 0 ? `단축키 ${KEY_LABELS[slotNo % 8]} (${Math.floor(slotNo / 8) + 1}p)` : '미배치';
    return `<div class="sbSkill" draggable="true" data-sb="${sk.name}" title="드래그해서 단축키 칸에 놓기">
      <img src="${skillIconURL(sk)}" alt="" />
      <div><b style="color:${sk.css || '#FFD54F'};">${sk.name}</b><br><span style="color:#9e9e9e;font-size:11px;">Lv.${sk.lv} · MP ${sk.mp} · ${sk.type}</span></div>
      <span class="slotNo">${slotText}</span>
    </div>`;
  }).join('');
  const learnable = learnableSkills(player.cls, player.lv, learnedNames);
  const nextHint = learnable.map(sk => {
    const cost = learnCostFor(sk.lv);
    return `<div style="color:#B388FF;font-size:11px;">✨ 배움 가능: ${sk.name} (Lv.${sk.lv}) — ${cost.item}×${cost.count} + ${cost.gold}G</div>`;
  }).join('');
  grid.innerHTML = rows || '<div style="color:#666;">배운 스킬이 없습니다 — 서쪽 신전에서 배우세요</div>' + `<div style="margin-top:8px;">${nextHint}</div>`;
  grid.querySelectorAll('[data-sb]').forEach(el => {
    el.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', el.dataset.sb));
  });
  sbPanel.style.display = 'block';
}""")

# Escape: 스킬북 닫기 (모달 다음)
s = s.replace("""  if (e.code === 'Escape') {
    if (questModal.style.display === 'flex') { closeModal(); return; }
    if (dialogueOpen) { closeDialogue(); return; }
  }""",
"""  if (e.code === 'Escape') {
    if (questModal.style.display === 'flex') { closeModal(); return; }
    if (sbPanel.style.display === 'block') { sbPanel.style.display = 'none'; return; }
    if (dialogueOpen) { closeDialogue(); return; }
  }""")

# B2) 몬스터 클릭 정보판
s = s.replace("""window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});""",
"""window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 몬스터 클릭 → 정보판 (이름/레벨/HP)
player.inspect = null;
const mobPlate = document.getElementById('mobPlate');
const mobName = document.getElementById('mobName');
const mobLv = document.getElementById('mobLv');
const mobHpFill = document.getElementById('mobHpFill');
renderer.domElement.addEventListener('pointerdown', e => {
  if (isTyping() || dialogueOpen || e.target.closest('#sidebar') || e.target.closest('#chatbox')) return;
  const rect = renderer.domElement.getBoundingClientRect();
  const ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  const ray = new THREE.Raycaster();
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(monsters, true);
  if (hits.length) {
    let obj = hits[0].object;
    while (obj.parent && !monsters.includes(obj)) obj = obj.parent;
    if (monsters.includes(obj)) {
      player.inspect = obj;
      systemMsg(`${obj.userData.def.name} Lv.${obj.userData.def.level} — HP ${obj.userData.hp}/${obj.userData.maxHp}`);
      return;
    }
  }
  player.inspect = null;
});
function updateMobPlate() {
  const m = player.inspect;
  if (!m || !monsters.includes(m)) {
    if (mobPlate.style.display === 'block') mobPlate.style.display = 'none';
    if (m && !monsters.includes(m)) player.inspect = null;
    return;
  }
  const v = m.position.clone();
  v.y += 3.4 * (m.userData.def.scale || 1);
  v.project(camera);
  if (v.z > 1) { mobPlate.style.display = 'none'; return; }
  mobPlate.style.display = 'block';
  mobPlate.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
  mobPlate.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight) + 'px';
  mobName.textContent = `${m.userData.def.name}`;
  mobLv.textContent = `Lv.${m.userData.def.level} · HP ${m.userData.hp}/${m.userData.maxHp}`;
  mobHpFill.style.width = `${Math.max(0, m.userData.hp / m.userData.maxHp * 100)}%`;
}""")

# 루프에서 정보판 갱신 (updateSkillbarCds 뒤)
s = s.replace("""  renderStatusBars();
  updateSkillbarCds();
  updateFx();""",
"""  renderStatusBars();
  updateSkillbarCds();
  updateMobPlate();
  updateFx();""")

# 몬스터 사망 시 정보판 해제
s = s.replace("""  trackMainKill(m.userData.type);""",
"""  if (player.inspect === m) player.inspect = null;
  trackMainKill(m.userData.type);""")

# B3) 모션보기 가시화: 플레이어 앞 7유닛 지점에서 재생
s = s.replace("""function previewSkill(s) {
  const dir = currentDir();
  const y = playerParts.group.position.y;
  if (s.type === 'melee') {
    addArcFx(playerState.x, y, playerState.z, Math.atan2(dir.x, dir.z), s.arc || Math.PI * 0.7, s.color);
  } else if (s.type === 'nova') {
    addRingFx(playerState.x, y, playerState.z, s.color, s.radius || 5, 0.7);
  } else if (s.type === 'heal' || s.type === 'buff') {
    addRingFx(playerState.x, y, playerState.z, s.color, 3, 0.7);
  } else if (s.type === 'projectile') {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 10), new THREE.MeshBasicMaterial({ color: s.color, transparent: true }));
    mesh.position.set(playerState.x, y + 3.2, playerState.z);
    scene.add(mesh);
    fxMeshes.push({ mesh, born: performance.now(), dur: 1100, kind: 'proj', vx: dir.x * (s.speed || 42), vz: dir.z * (s.speed || 42), trail: 0 });
  }
  toast(`🔮 미리보기: ${s.name}`);
}""",
"""function previewSkill(s) {
  // 대화창에 가리지 않도록 플레이어 앞 7유닛 지점에서 크게 재생
  const dir = currentDir();
  const px = playerState.x + dir.x * 7, pz = playerState.z + dir.z * 7;
  const py = getTerrainHeight(px, pz);
  const y = playerParts.group.position.y;
  if (s.type === 'melee') {
    addArcFx(px, py, pz, Math.atan2(dir.x, dir.z), s.arc || Math.PI * 0.7, s.color);
    addRingFx(px, py, pz, s.color, (s.radius || 2) + 1, 0.5);
  } else if (s.type === 'nova') {
    addRingFx(px, py, pz, s.color, s.radius || 5, 0.9);
  } else if (s.type === 'heal' || s.type === 'buff') {
    addRingFx(px, py, pz, s.color, 3.5, 0.9);
  } else if (s.type === 'projectile') {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), new THREE.MeshBasicMaterial({ color: s.color, transparent: true }));
    mesh.position.set(playerState.x, y + 3.2, playerState.z);
    scene.add(mesh);
    fxMeshes.push({ mesh, born: performance.now(), dur: 1200, kind: 'proj', vx: dir.x * (s.speed || 42), vz: dir.z * (s.speed || 42), trail: 0 });
  }
  toast(`🔮 미리보기: ${s.name}`);
}""")

open(p, 'w', encoding='utf-8').write(s)
print('main patch B ok')
