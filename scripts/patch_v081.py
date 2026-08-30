# -*- coding: utf-8 -*-
# v0.8.1: 스킬별 고유 아이콘/모션 + 미리보기=실전 이펙트, 몬스터 타게팅 유도 발사체
p = 'src/main.js'
s = open(p, encoding='utf-8').read()

# ===== 1) 스킬 아이콘: 원소 판별 + 타입 레이아웃으로 100종 전부 다르게 =====
old_icon_start = "// 스킬 아이콘 (타입별 벡터 드로잉, 캐시)"
old_icon_end = "function bindingSkill(idx) {"
i0 = s.index(old_icon_start)
i1 = s.index(old_icon_end)
new_icons = '''// 스킬 아이콘 — 원소(이름/색) × 타입 레이아웃으로 스킬마다 다르게 그린다
const iconCache = new Map();
function skillElement(sk) {
  const n = sk.name;
  if (/번개|뇌신|전하|연쇄|시간/.test(n)) return 'lightning';
  if (/화염|파이어|유성|불꽃|정화/.test(n)) return 'fire';
  if (/얼음|서리|절대|빙/.test(n)) return 'ice';
  if (/독|맹독/.test(n)) return 'poison';
  if (/그림자|암흑|암살|은신|무형/.test(n)) return 'shadow';
  if (/성|천국|천벌|축복|치유|가호|대기도|순교|수호|심판|빛/.test(n)) return 'holy';
  if (/동전|황금|금|물량|블랙|셀즈|특매|부메랑|계약|적자|시세|파산|호객|품절|후원|값/.test(n)) return 'gold';
  if (/분노|살육|압도|도발|피의|전투|최후|불굴/.test(n)) return 'blood';
  return 'arcane';
}
const ELE_COLOR = {
  lightning: '#9FE8FF', fire: '#FF7043', ice: '#81D4FA', poison: '#9CCC65',
  shadow: '#7E57C2', holy: '#FFE28A', gold: '#FFD700', blood: '#EF5350', arcane: '#B388FF',
};
function drawElementGlyph(ctx, ele, cx, cy, r) {
  ctx.save();
  ctx.strokeStyle = ELE_COLOR[ele]; ctx.fillStyle = ELE_COLOR[ele]; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  if (ele === 'lightning') {
    ctx.beginPath(); ctx.moveTo(cx + r * 0.3, cy - r); ctx.lineTo(cx - r * 0.35, cy + r * 0.1); ctx.lineTo(cx + r * 0.1, cy + r * 0.1); ctx.lineTo(cx - r * 0.3, cy + r); ctx.stroke();
  } else if (ele === 'fire') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx + r, cy, cx, cy + r * 0.9);
    ctx.quadraticCurveTo(cx - r, cy, cx, cy - r);
    ctx.fill();
  } else if (ele === 'ice') {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
  } else if (ele === 'poison') {
    for (const [dx, dy] of [[-r * 0.5, 0], [r * 0.5, -r * 0.3], [0, r * 0.5]]) {
      ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r * 0.3, 0, Math.PI * 2); ctx.fill();
    }
  } else if (ele === 'shadow') {
    ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.25, Math.PI * 1.25); ctx.fill();
  } else if (ele === 'holy') {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.35, cy + Math.sin(a) * r * 0.35);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
  } else if (ele === 'gold') {
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2); ctx.stroke();
    ctx.font = 'bold ' + r + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('₩', cx, cy + 1);
  } else if (ele === 'blood') {
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1010';
    ctx.beginPath(); ctx.arc(cx - r * 0.2, cy - r * 0.2, r * 0.22, 0, Math.PI * 2); ctx.fill();
  } else { // arcane
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.85, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function skillIconURL(s) {
  if (iconCache.has(s.name)) return iconCache.get(s.name);
  const c = document.createElement('canvas'); c.width = c.height = 48;
  const ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 0, 0, 48);
  grd.addColorStop(0, '#2b2118'); grd.addColorStop(1, '#15100a');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, 48, 48);
  // 타입 레이아웃
  const t = s.type;
  const col = '#' + new THREE.Color(s.color).getHexString();
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const cx = 24, cy = 24;
  if (t === 'melee') {
    const n = s.hits || 1;
    for (let i = 0; i < n; i++) {
      ctx.globalAlpha = 1 - i * 0.28;
      const off = (i - (n - 1) / 2) * 7;
      ctx.beginPath(); ctx.moveTo(8 + off, 40 - Math.abs(off)); ctx.lineTo(40 + off, 8 + Math.abs(off)); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (t === 'projectile') {
    const n = s.count || 1;
    for (let i = 0; i < n; i++) {
      const yy = cy + (i - (n - 1) / 2) * (n > 2 ? 11 : 13);
      ctx.beginPath(); ctx.arc(30, yy, n > 3 ? 4.5 : 6, 0, Math.PI * 2); ctx.fill();
      if (s.pierce) { ctx.beginPath(); ctx.moveTo(12, yy); ctx.lineTo(22, yy); ctx.stroke(); }
    }
    if (s.blast) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(30, cy, 11, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; }
  } else if (t === 'nova') {
    const rad = s.radius || 5;
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 10 + rad, 0, Math.PI * 2); ctx.stroke();
    if (rad >= 9) { ctx.beginPath(); ctx.arc(cx, cy, 18 + rad * 0.6, 0, Math.PI * 2); ctx.stroke(); }
  } else if (t === 'buff') {
    ctx.beginPath(); ctx.moveTo(24, 6); ctx.lineTo(37, 22); ctx.lineTo(30, 22); ctx.lineTo(30, 40); ctx.lineTo(18, 40); ctx.lineTo(18, 22); ctx.lineTo(11, 22); ctx.closePath(); ctx.fill();
  } else if (t === 'heal') {
    ctx.fillRect(20, 8, 8, 32); ctx.fillRect(8, 20, 32, 8);
  }
  // 원소 글리프 (우상단 작게) + 등급 점
  drawElementGlyph(ctx, skillElement(s), 37, 11, 6.5);
  const url = c.toDataURL();
  iconCache.set(s.name, url);
  return url;
}
'''
s = s[:i0] + new_icons + s[i1:]

# ===== 2) playSkillFx: 전투와 미리보기가 같은 모션을 쓰도록 추출 =====
anchor_fx = "function previewSkill(s) {"
fx_block = '''// 스킬 이펙트 재생 (전투/미리보기 공용) — preview=true면 피해 없음
function playSkillFx(s, ox, oy, oz, dir, preview = false, targetM = null) {
  const y = oy;
  if (s.type === 'melee') {
    const hits = s.hits || 1;
    const ang = Math.atan2(dir.x, dir.z);
    for (let i = 0; i < hits; i++) {
      setTimeout(() => addArcFx(ox, y, oz, ang + (hits > 1 ? (i - (hits - 1) / 2) * 0.5 : 0), s.arc || Math.PI * 0.7, s.color), i * 110);
    }
  } else if (s.type === 'projectile') {
    const count = s.count || 1;
    const baseAng = Math.atan2(dir.x, dir.z);
    const fromY = y + 3.2;
    for (let i = 0; i < count; i++) {
      const off = count === 1 ? 0 : (i - (count - 1) / 2) * (s.spread || 0);
      const ang = baseAng + off;
      let tx = ox + Math.sin(ang) * 12, tz = oz + Math.cos(ang) * 12, ty = fromY - 2.5;
      if (!preview && targetM) { tx = targetM.position.x; tz = targetM.position.z; ty = targetM.position.y + 1.2; }
      const dist = Math.hypot(tx - ox, tz - oz);
      const dur = Math.max(250, dist / (s.speed || 42) * 1000);
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), new THREE.MeshBasicMaterial({ color: s.color, transparent: true }));
      mesh.position.set(ox, fromY, oz);
      scene.add(mesh);
      fxMeshes.push({ mesh, born: performance.now(), dur, kind: 'proj', vx: Math.sin(ang) * (s.speed || 42), vz: Math.cos(ang) * (s.speed || 42), endRing: !!s.blast, endColor: s.color, endPos: [tx, ty, tz] });
    }
  } else if (s.type === 'nova') {
    addRingFx(ox, y, oz, s.color, s.radius || 5, 0.75);
    addRingFx(ox, y, oz, 0xFFFFFF, (s.radius || 5) * 0.55, 0.5);
  } else if (s.type === 'buff') {
    addRingFx(ox, y, oz, s.color, 3, 0.85);
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.95 }));
      sp.position.set(ox + (Math.random() - 0.5) * 1.4, y + 0.5, oz + (Math.random() - 0.5) * 1.4);
      scene.add(sp);
      fxMeshes.push({ mesh: sp, born: performance.now() + Math.random() * 250, dur: 700, kind: 'spark' });
    }
  } else if (s.type === 'heal') {
    addRingFx(ox, y, oz, s.color, 3, 0.85);
  }
}

'''
assert anchor_fx in s
s = s.replace(anchor_fx, fx_block + anchor_fx, 1)

# previewSkill을 playSkillFx 기반으로 교체
old_preview_start = "function previewSkill(s) {"
i0 = s.index(old_preview_start)
i1 = s.index("function openStatDetail() {")
new_preview = '''function previewSkill(s) {
  // 타겟이 있으면 타겟 위치에서, 없으면 플레이어 전방 7유닛에서 실전 모션 그대로 재생
  const dir = currentDir();
  const y = playerParts.group.position.y;
  const t = (player.inspect && monsters.includes(player.inspect)) ? player.inspect : null;
  let ox = playerState.x + dir.x * 7, oz = playerState.z + dir.z * 7;
  let oy = getTerrainHeight(ox, oz);
  let targetM = null;
  if (t) {
    targetM = t;
    ox = t.position.x; oz = t.position.z; oy = getTerrainHeight(ox, oz);
  }
  playSkillFx(s, playerState.x, y, playerState.z, dir, true, targetM);
  if (s.type === 'projectile' && !targetM) {
    // 비행 끝 지점에 착탄 링
    setTimeout(() => addRingFx(ox, oy, oz, s.color, s.blast ? s.blast + 1 : 2, 0.5), 400);
  }
  toast(`🔮 미리보기: ${s.name}${targetM ? ' → ' + t.userData.def.name : ''}`);
}
'''
s = s[:i0] + new_preview + s[i1:]

# ===== 3) tryCastSkill: 이펙트를 playSkillFx로 + 타겟 유도 =====
old_start = "function tryCastSkill(idx) {"
i0 = s.index(old_start)
i1 = s.index("// --- 몬스터 사망 처리는 damageMonster/killMonster가 담당. 접촉 피해/부활 ---")
new_cast = '''function tryCastSkill(idx) {
  if (!player.cls || player.dead) return;
  const s = bindingSkill(player.skillPage * 8 + idx);
  if (!s) return;
  const now = Date.now();
  const d = derived();
  const cd = s.cd * 1000 * d.cdMult * (1 - buffSum('cdPct') / 100);
  if ((skillCds.get(s.name) || 0) > now) return;
  if (player.mp < s.mp) { toast('MP가 부족합니다'); return; }
  player.mp -= s.mp;
  skillCds.set(s.name, now + cd);
  player.lastCombatAt = Date.now();
  attackMotion.t = 1;
  const dir = castDirAndSend();
  const y = playerParts.group.position.y;
  sendFx(s.name, playerState.x, playerState.z, dir.x, dir.z);

  // 클릭 타겟 (살아있는 몬스터만)
  const tgt = (player.inspect && monsters.includes(player.inspect)) ? player.inspect : null;

  playSkillFx(s, playerState.x, y, playerState.z, dir, false, tgt);

  if (s.type === 'melee') {
    // 타겟이 있으면 타겟 방향으로 자동 조준
    let aim = Math.atan2(dir.x, dir.z);
    if (tgt) {
      aim = Math.atan2(tgt.position.x - playerState.x, tgt.position.z - playerState.z);
      playerParts.group.rotation.y = aim;
    }
    const hits = s.hits || 1;
    const reach = 5.5 + (tgt ? 1.5 : 0);
    for (const m of monsters.slice()) {
      const dx = m.position.x - playerState.x, dz = m.position.z - playerState.z;
      const dist = Math.hypot(dx, dz);
      if (dist > reach) continue;
      if (tgt && m === tgt) { damageMonster(m, totalAtk() * s.power * hits); continue; }
      const ang = Math.atan2(dx, dz);
      let diff = (ang - aim) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (s.arc >= Math.PI * 1.9 || Math.abs(diff) <= s.arc / 2) {
        damageMonster(m, totalAtk() * s.power * hits);
      }
    }
  } else if (s.type === 'projectile') {
    // 유도: 타겟이 있으면 각 발사체가 타겟을 추적
    for (let i = 0; i < (s.count || 1); i++) {
      setTimeout(() => {
        if (player.dead) return;
        const from = new THREE.Vector3(playerState.x, playerParts.group.position.y + 3.2, playerState.z);
        const d2 = derived();
        fireProjectile(from, dir.x, dir.z, {
          speed: s.speed || 42, dmg: d2.spellPower * s.power, pierce: s.pierce, blast: s.blast, color: s.color,
          homing: tgt, count: s.count, index: i,
        });
      }, i * 90);
    }
  } else if (s.type === 'nova') {
    for (const m of monsters.slice()) {
      const dist = Math.hypot(m.position.x - playerState.x, m.position.z - playerState.z);
      if (dist <= s.radius + 1.5) {
        damageMonster(m, d.spell ? d.spellPower * s.power : totalAtk() * s.power);
        if (s.taunt) m.userData.aggro = true;
      }
    }
  } else if (s.type === 'buff') {
    player.buffs.push({ ...s, until: Date.now() + s.dur * 1000 });
    if (s.healPct) {
      const d2 = derived();
      player.hp = Math.min(d2.maxHp, player.hp + d2.maxHp * s.healPct / 100);
    }
    toast(`${s.name} 발동!`);
  } else if (s.type === 'heal') {
    const d2 = derived();
    player.hp = Math.min(d2.maxHp, player.hp + d2.maxHp * s.healPct / 100);
    toast(`HP 회복 +${Math.round(d2.maxHp * s.healPct / 100)}`);
  }
  renderStatusBars();
}

'''
s = s[:i0] + new_cast + s[i1:]

# ===== 4) fireProjectile: 유도 옵션 =====
s = s.replace("""  projectiles.push({
    mesh, life: 2.2, hitSet: new Set(),
    vx: dirX * opts.speed, vz: dirZ * opts.speed,
    dmg: opts.dmg, pierce: !!opts.pierce, blast: opts.blast || 0,
  });""",
"""  projectiles.push({
    mesh, life: 2.5, hitSet: new Set(),
    vx: dirX * opts.speed, vz: dirZ * opts.speed, speed: opts.speed,
    dmg: opts.dmg, pierce: !!opts.pierce, blast: opts.blast || 0,
    homing: opts.homing || null,
  });""")

# 루프: 유도 조향
s = s.replace("""    p.mesh.position.x += p.vx * dt;
    p.mesh.position.z += p.vz * dt;
    p.life -= dt;""",
"""    if (p.homing && monsters.includes(p.homing)) {
      const ddx = p.homing.position.x - p.mesh.position.x;
      const ddz = p.homing.position.z - p.mesh.position.z;
      const dd = Math.hypot(ddx, ddz) || 1;
      const wantX = (ddx / dd) * p.speed, wantZ = (ddz / dd) * p.speed;
      const k = Math.min(1, dt * 7);
      p.vx += (wantX - p.vx) * k;
      p.vz += (wantZ - p.vz) * k;
    }
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.z += p.vz * dt;
    p.life -= dt;""")

# ===== 5) 기본 공격(마법사 번개/성직자 성광)도 타겟 우선 스냅 =====
s = s.replace("""    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 1.1, playerState.z + dir.z * atk.range);
    let bestD = Infinity, bestM = null;""",
"""    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 1.1, playerState.z + dir.z * atk.range);
    let bestM = (player.inspect && monsters.includes(player.inspect) && Math.hypot(player.inspect.position.x - playerState.x, player.inspect.position.z - playerState.z) <= atk.range + 2) ? player.inspect : null;
    let bestD = bestM ? 0 : Infinity;""")
s = s.replace("""    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 0.1, playerState.z + dir.z * atk.range);
    let bestD = Infinity, bestM = null;""",
"""    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 0.1, playerState.z + dir.z * atk.range);
    let bestM = (player.inspect && monsters.includes(player.inspect) && Math.hypot(player.inspect.position.x - playerState.x, player.inspect.position.z - playerState.z) <= atk.range + 2) ? player.inspect : null;
    let bestD = bestM ? 0 : Infinity;""")

# ===== 6) 타겟 링 (클릭 타겟 표시) =====
anchor_ring = "// --- 플레이어 상태 ---"
ring_block = """// 클릭 타겟 표시 링
const targetRing = new THREE.Mesh(
  new THREE.RingGeometry(1.6, 2.0, 32),
  new THREE.MeshBasicMaterial({ color: 0xFF5533, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
targetRing.rotation.x = -Math.PI / 2;
targetRing.visible = false;
scene.add(targetRing);

""" + anchor_ring
assert anchor_ring in s
s = s.replace(anchor_ring, ring_block, 1)

s = s.replace("""  // NPC 접근 프롬프트
  nearNpc = null;""",
"""  // 타겟 링 표시
  const insp = player.inspect;
  if (insp && monsters.includes(insp)) {
    targetRing.visible = true;
    const gh = getTerrainHeight(insp.position.x, insp.position.z);
    targetRing.position.set(insp.position.x, gh + 0.15, insp.position.z);
    targetRing.rotation.z += dt * 1.5;
    targetRing.scale.setScalar(0.8 + (insp.userData.def.scale || 1) * 0.5 + Math.sin(Date.now() * 0.006) * 0.08);
  } else {
    targetRing.visible = false;
  }

  // NPC 접근 프롬프트
  nearNpc = null;""")

open(p, 'w', encoding='utf-8').write(s)
print('v0.8.1 patch ok')
