# -*- coding: utf-8 -*-
# v0.8 패치: 몬스터 클릭 정보판, 가방 24칸 페이지, 스킬 아이콘+K 스킬북 드래그, 모션보기 가시화, 캐릭터 보강
import re

# ===== 1) index.html: 몬스터 정보판 + 스킬북 패널 + CSS =====
p = 'index.html'
s = open(p, encoding='utf-8').read()

s = s.replace("""  <!-- 퀘스트/메인 스토리 팝업 -->""",
"""  <!-- 몬스터 정보판 -->
  <div id="mobPlate">
    <div id="mobName"></div>
    <div class="mobHp"><div id="mobHpFill"></div></div>
    <div id="mobLv"></div>
  </div>

  <!-- 스킬북 (K) -->
  <div id="skillbookPanel">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <b style="color:#FFD54F;">📖 스킬북</b>
      <button id="sbClose" style="background:none;border:none;color:#999;cursor:pointer;">✕</button>
    </div>
    <div style="color:#9e9e9e;font-size:11px;margin:4px 0;">스킬을 <b style="color:#FFD54F;">드래그</b>해서 아래 단축키 칸(1~8)에 놓으세요</div>
    <div id="sbGrid"></div>
  </div>

  <!-- 퀘스트/메인 스토리 팝업 -->""")

s = s.replace("""    .dlgBtn.sm { padding:3px 10px; font-size:11px; }""",
"""    .dlgBtn.sm { padding:3px 10px; font-size:11px; }
    /* 몬스터 정보판 */
    #mobPlate { position:fixed; transform:translate(-50%,-100%); z-index:9; pointer-events:none; display:none;
      background:rgba(0,0,0,.7); border:1px solid #666; border-radius:6px; padding:4px 10px; text-align:center; min-width:110px; }
    #mobName { color:#FF8A80; font:bold 12px monospace; }
    #mobLv { color:#ccc; font:10px monospace; }
    .mobHp { width:100%; height:7px; background:#3a1010; border-radius:4px; overflow:hidden; margin:3px 0; }
    #mobHpFill { height:100%; background:linear-gradient(#ef5350,#b71c1c); width:100%; }
    /* 스킬북 */
    #skillbookPanel { position:fixed; top:110px; left:10px; width:290px; max-height:52vh; overflow-y:auto; z-index:40; display:none;
      background:linear-gradient(#2a2118,#1d1710); border:2px solid #8a6a45; border-radius:10px; padding:12px; color:#f0e6d2; font:12px/1.6 monospace; }
    #sbGrid { display:flex; flex-direction:column; gap:6px; margin-top:6px; }
    .sbSkill { display:flex; align-items:center; gap:8px; background:rgba(255,213,79,.07); border:1px solid #5a4a30; border-radius:8px; padding:6px 8px; cursor:grab; }
    .sbSkill:hover { border-color:#FFD54F; }
    .sbSkill img { width:36px; height:36px; border-radius:6px; }
    .sbSkill .slotNo { margin-left:auto; color:#9e9e9e; font-size:11px; }
    .skill.hasIcon { color:#fff; text-shadow:0 1px 2px #000; }
    .skill .nm.iconed { margin-top:30px; font-size:9px; }""")
open(p, 'w', encoding='utf-8').write(s)
print('html ok')

# ===== 2) main.js =====
p = 'src/main.js'
s = open(p, encoding='utf-8').read()

# 2-1) 가방 24칸 + 페이지
s = s.replace("bag: new Array(8).fill(null),", "bag: new Array(24).fill(null), bagPage: 0,")

# 사이드바 가방 렌더: 페이지네이션
s = s.replace("""  bagSlotsEl.innerHTML = player.bag.map((it, i) => {
    if (!it) return `<div class="slot" style="color:#555;">${i + 1}. (빈 칸)</div>`;
    if (it.usable) return `<div class="slot clickable" data-bag="${i}" style="color:#8ecfff;">🧪 ${it.name} <span style="color:#666;">(클릭: 사용)</span></div>`;
    if (it.misc) return `<div class="slot clickable" data-bag="${i}" style="color:#d8cdb8;">📦 ${it.name} <span style="color:#888;">판매 ${it.sell}G</span></div>`;
    const broken = it.dur <= 0;
    return `<div class="slot clickable" data-bag="${i}" style="color:#eee;"><span style="color:${it.css};">${it.name}</span> <span style="color:#FFD54F;">${bonusText(it)}</span><br><span style="font-size:10px;color:${broken ? '#ff5252' : '#9e9e9e'};">${broken ? '✖ 파손' : `내구도 ${it.dur}/${it.maxDur}`} · 판매 ${it.sell}G</span></div>`;
  }).join('');""",
"""  const itemCount = player.bag.filter(Boolean).length;
  const maxPage = Math.max(0, Math.ceil(Math.max(itemCount, 1) / 8) - 1);
  player.bagPage = Math.min(player.bagPage, maxPage);
  const pg = player.bagPage;
  const pageBtn = (dir, label) => `<span class="clickable" data-bagpage="${dir}" style="color:${label === '‹' && pg === 0 ? '#555' : '#FFD54F'};cursor:pointer;">${label}</span>`;
  bagSlotsEl.innerHTML = `<div style="text-align:right;font-size:10px;color:#888;">${itemCount}/24 ${pg > 0 || itemCount > (pg + 1) * 8 ? pageBtn('prev', '‹') + ' ' + (pg + 1) + ' ' + pageBtn('next', '›') : ''}</div>` +
    player.bag.slice(pg * 8, pg * 8 + 8).map((it, k) => {
      const i = pg * 8 + k;
      if (!it) return `<div class="slot" style="color:#555;">${k + 1}. (빈 칸)</div>`;
      if (it.usable) return `<div class="slot clickable" data-bag="${i}" style="color:#8ecfff;">🧪 ${it.name} <span style="color:#666;">(클릭: 사용)</span></div>`;
      if (it.misc) return `<div class="slot clickable" data-bag="${i}" style="color:#d8cdb8;">📦 ${it.name} <span style="color:#888;">판매 ${it.sell}G</span></div>`;
      const broken = it.dur <= 0;
      return `<div class="slot clickable" data-bag="${i}" style="color:#eee;"><span style="color:${it.css};">${it.name}</span> <span style="color:#FFD54F;">${bonusText(it)}</span><br><span style="font-size:10px;color:${broken ? '#ff5252' : '#9e9e9e'};">${broken ? '✖ 파손' : `내구도 ${it.dur}/${it.maxDur}`} · 판매 ${it.sell}G</span></div>`;
    }).join('');""")

# 페이지 버튼 핸들러
s = s.replace("""  bagSlotsEl.querySelectorAll('[data-bag]').forEach(el =>
    el.addEventListener('click', () => bagClick(+el.dataset.bag)));""",
"""  bagSlotsEl.querySelectorAll('[data-bag]').forEach(el =>
    el.addEventListener('click', () => bagClick(+el.dataset.bag)));
  bagSlotsEl.querySelectorAll('[data-bagpage]').forEach(el =>
    el.addEventListener('click', () => { player.bagPage += el.dataset.bagpage === 'next' ? 1 : -1; renderSidebar(); }));""")

# 2-2) 스킬 아이콘 생성기 + 바인딩 + 렌더 교체
s = s.replace("""function renderSkillbar() {
  const learned = player.learned;
  const pageCount = Math.max(1, Math.ceil(learned.length / 10));
  player.skillPage = Math.min(player.skillPage, pageCount - 1);
  const start = player.skillPage * 10;
  skillbarEl.innerHTML = `<div class="pageTag" id="pageTag">[C] ${player.skillPage + 1}/${pageCount}p</div>` +""",
"""// 스킬 아이콘 (타입별 벡터 드로잉, 캐시)
const iconCache = new Map();
function skillIconURL(s) {
  if (iconCache.has(s.name)) return iconCache.get(s.name);
  const c = document.createElement('canvas'); c.width = c.height = 48;
  const ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 0, 0, 48);
  grd.addColorStop(0, '#2b2118'); grd.addColorStop(1, '#15100a');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, 48, 48);
  const col = '#' + new THREE.Color(s.color).getHexString();
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const t = s.type;
  if (t === 'melee') {
    ctx.beginPath(); ctx.moveTo(10, 38); ctx.lineTo(38, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 10); ctx.lineTo(38, 34); ctx.stroke();
  } else if (t === 'projectile') {
    ctx.beginPath(); ctx.arc(28, 24, 8, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.arc(14, 24, 5, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  } else if (t === 'nova') {
    ctx.beginPath(); ctx.arc(24, 24, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(24, 24, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 24, 19, 0, Math.PI * 2); ctx.stroke();
  } else if (t === 'buff') {
    ctx.beginPath(); ctx.moveTo(24, 8); ctx.lineTo(38, 26); ctx.lineTo(30, 26); ctx.lineTo(30, 40); ctx.lineTo(18, 40); ctx.lineTo(18, 26); ctx.lineTo(10, 26); ctx.closePath(); ctx.fill();
  } else if (t === 'heal') {
    ctx.fillRect(20, 10, 8, 28); ctx.fillRect(10, 20, 28, 8);
  }
  const url = c.toDataURL();
  iconCache.set(s.name, url);
  return url;
}
function bindingSkill(idx) {
  const name = player.bindings[idx];
  return name ? player.learned.find(x => x.name === name) || null : null;
}
function renderSkillbar() {
  const learned = player.learned;
  const pageCount = Math.max(1, Math.ceil((learned.length || 1) / 8));
  player.skillPage = Math.min(player.skillPage, pageCount - 1);
  const start = player.skillPage * 8;
  skillbarEl.innerHTML = `<div class="pageTag" id="pageTag">[C] ${player.skillPage + 1}/${pageCount}p · [K] 스킬북</div>` +""")

# 슬롯 렌더 부분(10개→8개, 아이콘+바인딩+드롭)
s = s.replace("""    Array.from({ length: 8 }, (_, i) => {
      const s = learned[start + i];
      if (s) {
        return `<div class="skill" data-skill="${i}" title="${s.name} (Lv.${s.lv} 습득)">
          <span class="k">${KEY_LABELS[i]}</span>
          <div class="nm">${s.name}</div>
          <span class="mp">${s.mp}</span>
          <div class="cd"></div>
        </div>`;
      }
      const learnable = learnableSkills(player.cls, player.lv, learned.map(x => x.name));
      const hint = i === 0 && learnable.length ? `<div class="nm" style="color:#B388FF;">신전↗</div>` : '<div class="nm" style="color:#555;">·</div>';
      return `<div class="skill locked" title="신전에서 스킬을 배우세요"><span class="k">${KEY_LABELS[i]}</span>${hint}<div class="cd"></div></div>`;
    }).join('') +""",
"""    Array.from({ length: 8 }, (_, i) => {
      const s = bindingSkill(start + i);
      if (s) {
        return `<div class="skill hasIcon" data-skill="${i}" title="${s.name} (Lv.${s.lv})" style="${skillIconStyle(s)}">
          <span class="k">${KEY_LABELS[i]}</span>
          <div class="nm iconed">${s.name}</div>
          <span class="mp">${s.mp}</span>
          <div class="cd"></div>
        </div>`;
      }
      const learnable = learnableSkills(player.cls, player.lv, learned.map(x => x.name));
      const hint = i === 0 && learnable.length ? `<div class="nm" style="color:#B388FF;">신전↗</div>` : '<div class="nm" style="color:#555;">·</div>';
      return `<div class="skill locked" data-skill="${i}" title="신전에서 스킬을 배우거나, K 스킬북에서 드래그하세요"><span class="k">${KEY_LABELS[i]}</span>${hint}<div class="cd"></div></div>`;
    }).join('') +""")

# 클릭/드래그 핸들러
s = s.replace("""  skillbarEl.querySelectorAll('[data-skill]').forEach(el =>
    el.addEventListener('click', () => tryCastSkill(+el.dataset.skill)));
  skillbarEl.querySelectorAll('[data-potion]').forEach(el =>
    el.addEventListener('click', () => useQuickPotion(el.dataset.potion)));""",
"""  skillbarEl.querySelectorAll('[data-skill]').forEach(el => {
    const idx = +el.dataset.skill;
    el.addEventListener('click', () => tryCastSkill(idx));
    el.addEventListener('dragover', e => e.preventDefault());
    el.addEventListener('drop', e => {
      e.preventDefault();
      const name = e.dataTransfer.getData('text/plain');
      if (name && player.learned.find(x => x.name === name)) {
        player.bindings[start + idx] = name;
        renderSkillbar();
        toast(`단축키 ${KEY_LABELS[idx]} → ${name}`);
      }
    });
  });
  skillbarEl.querySelectorAll('[data-potion]').forEach(el =>
    el.addEventListener('click', () => useQuickPotion(el.dataset.potion)));""")

# updateSkillbarCds: 바인딩 기반
s = s.replace("""    const s = player.learned[player.skillPage * 8 + +el.dataset.skill];
    if (!s) return;""",
"""    const s = bindingSkill(player.skillPage * 8 + +el.dataset.skill);
    if (!s) return;""")

# tryCastSkill: 바인딩 기반
s = s.replace("""function tryCastSkill(idx) {
  if (!player.cls || player.dead) return;
  const s = player.learned[player.skillPage * 8 + idx];
  if (!s) return;""",
"""function tryCastSkill(idx) {
  if (!player.cls || player.dead) return;
  const s = bindingSkill(player.skillPage * 8 + idx);
  if (!s) return;""")

# 습득 시 자동 배치 + bindings 초기화
s = s.replace("buffs: [], lastCombatAt: 0, dead: false, invulnUntil: 0, learned: [], skillPage: 0,",
"buffs: [], lastCombatAt: 0, dead: false, invulnUntil: 0, learned: [], bindings: new Array(24).fill(null), skillPage: 0,")
s = s.replace("""      player.learned.push(sk);
      const idx = player.learned.length - 1;
      systemMsg(`✨ 스킬 습득: [${sk.name}] — 키 ${KEY_LABELS[idx % 8]} (페이지 ${Math.floor(idx / 8) + 1})`);
      renderSkillbar(); renderSidebar();
      openDialogue(npcDef);""",
"""      player.learned.push(sk);
      const free = player.bindings.findIndex(b => !b);
      if (free >= 0) player.bindings[free] = sk.name;
      systemMsg(`✨ 스킬 습득: [${sk.name}] — K 스킬북에서 드래그해 단축키에 배치하세요`);
      renderSkillbar(); renderSidebar();
      openDialogue(npcDef);""")

open(p, 'w', encoding='utf-8').write(s)
print('main patch 1 ok')
