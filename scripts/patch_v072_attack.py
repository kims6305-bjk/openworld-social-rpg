# -*- coding: utf-8 -*-
# v0.7.2 패치: 마법사=번개 대시, 성직자=성광 기둥 (기본 공격 히트스캔화)
p = 'src/main.js'
s = open(p, encoding='utf-8').read()

# 1) 이펙트 헬퍼: 지그재그 번개 + 성광 기둥 (fxMeshes 정의 뒤 삽입)
anchor = "function addArcFx(x, y, z, angleY, arc, color) {"
add = """// 번개: 지그재그 튜브 볼트 (마법사 기본 공격)
function jaggedBolt(from, to, color) {
  const pts = [];
  const segs = 9;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = from.clone().lerp(to, t);
    if (i > 0 && i < segs) {
      p.x += (Math.random() - 0.5) * 1.7;
      p.y += (Math.random() - 0.5) * 0.9;
      p.z += (Math.random() - 0.5) * 1.7;
    }
    pts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const mk = (radius, col, op) => {
    const geo = new THREE.TubeGeometry(curve, 40, radius, 5, false);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(m);
    fxMeshes.push({ mesh: m, born: performance.now(), dur: 240, kind: 'fade' });
    return m;
  };
  mk(0.05, 0x9FE8FF, 0.95);
  mk(0.13, color, 0.55);
  // 타격 지점 섬광
  const flash = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 10), new THREE.MeshBasicMaterial({ color: 0xD6F2FF, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  flash.position.copy(to);
  scene.add(flash);
  fxMeshes.push({ mesh: flash, born: performance.now(), dur: 220, kind: 'trail' });
  addRingFx(to.x, to.y - 2.2, to.z, 0x9FE8FF, 2.2, 0.3);
}

// 성광 기둥 (성직자 기본 공격)
function holyBeam(at) {
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 1.05, 16, 14, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xFFE28A, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.set(at.x, at.y + 7, at.z);
  scene.add(beam);
  fxMeshes.push({ mesh: beam, born: performance.now(), dur: 420, kind: 'fade' });
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.4, 16, 10, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  core.position.set(at.x, at.y + 7, at.z);
  scene.add(core);
  fxMeshes.push({ mesh: core, born: performance.now(), dur: 320, kind: 'fade' });
  addRingFx(at.x, at.y, at.z, 0xFFE28A, 3.2, 0.45);
  addRingFx(at.x, at.y, at.z, 0xFFFFFF, 1.8, 0.35);
  // 상승 빛 입자
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), new THREE.MeshBasicMaterial({ color: 0xFFF3B0, transparent: true, opacity: 0.95 }));
    sp.position.set(at.x + (Math.random() - 0.5) * 1.6, at.y + 0.3, at.z + (Math.random() - 0.5) * 1.6);
    scene.add(sp);
    fxMeshes.push({ mesh: sp, born: performance.now() + Math.random() * 200, dur: 650, kind: 'spark' });
  }
}

"""
assert anchor in s
s = s.replace(anchor, add + anchor, 1)

# 2) updateFx에 spark 타입
s = s.replace("""    } else if (f.kind === 'trail') {
      f.mesh.scale.setScalar(1 - t * 0.8);
      f.mesh.material.opacity = 0.55 * (1 - t);
    } else {""",
"""    } else if (f.kind === 'trail') {
      f.mesh.scale.setScalar(1 - t * 0.8);
      f.mesh.material.opacity = 0.55 * (1 - t);
    } else if (f.kind === 'spark') {
      f.mesh.position.y += 2.4 * 0.016;
      f.mesh.material.opacity = 0.95 * (1 - t);
    } else {""")

# 3) BASIC_ATTACKS: 마법사/성직자 히트스캔화
s = s.replace("""  mage:    { kind: 'projectile', speed: 40, power: 0.9, cd: 700, color: 0x4FC3F7 },
  priest:  { kind: 'projectile', speed: 36, power: 0.9, cd: 700, color: 0xFFD54F },""",
"""  mage:    { kind: 'lightning', range: 14, power: 0.95, cd: 700, color: 0x9FE8FF },
  priest:  { kind: 'holy', range: 11, power: 0.9, cd: 700, color: 0xFFE28A },""")

# 4) basicAttack 분기 추가
s = s.replace("""  } else {
    fireProjectile(
      new THREE.Vector3(playerState.x, y + 3.2, playerState.z),
      dir.x, dir.z,
      { speed: atk.speed, dmg: d.mainAtk * atk.power, color: atk.color }
    );
  }
  player.lastCombatAt = Date.now();
}""",
"""  } else if (atk.kind === 'lightning') {
    // 번개 대시: 시선 방향 히트스캔, 몬스터에 스냅
    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 1.1, playerState.z + dir.z * atk.range);
    let bestD = Infinity, bestM = null;
    for (const m of monsters) {
      const dx = m.position.x - playerState.x, dz = m.position.z - playerState.z;
      const dist = Math.hypot(dx, dz);
      if (dist > atk.range) continue;
      const ang = Math.atan2(dx, dz);
      let diff = (ang - Math.atan2(dir.x, dir.z)) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) > 0.32) continue;
      if (dist < bestD) { bestD = dist; bestM = m; }
    }
    if (bestM) target.set(bestM.position.x, bestM.position.y + 1, bestM.position.z);
    const from = new THREE.Vector3(playerState.x + dir.x * 0.6, y + 3.4, playerState.z + dir.z * 0.6);
    jaggedBolt(from, target, atk.color);
    for (const m of monsters.slice()) {
      if (Math.hypot(m.position.x - target.x, m.position.z - target.z) < 2.4) damageMonster(m, d.mainAtk * atk.power);
    }
  } else if (atk.kind === 'holy') {
    // 성광 기둥: 하늘에서 빛이 떨어지는 심판
    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 0.1, playerState.z + dir.z * atk.range);
    let bestD = Infinity, bestM = null;
    for (const m of monsters) {
      const dx = m.position.x - playerState.x, dz = m.position.z - playerState.z;
      const dist = Math.hypot(dx, dz);
      if (dist > atk.range + 1) continue;
      const ang = Math.atan2(dx, dz);
      let diff = (ang - Math.atan2(dir.x, dir.z)) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) > 0.4) continue;
      if (dist < bestD) { bestD = dist; bestM = m; }
    }
    if (bestM) target.set(bestM.position.x, getTerrainHeight(bestM.position.x, bestM.position.z), bestM.position.z);
    holyBeam(target);
    for (const m of monsters.slice()) {
      if (Math.hypot(m.position.x - target.x, m.position.z - target.z) < 2.6) damageMonster(m, d.mainAtk * atk.power);
    }
  } else {
    fireProjectile(
      new THREE.Vector3(playerState.x, y + 3.2, playerState.z),
      dir.x, dir.z,
      { speed: atk.speed, dmg: d.mainAtk * atk.power, color: atk.color }
    );
  }
  player.lastCombatAt = Date.now();
}""")

open(p, 'w', encoding='utf-8').write(s)
print('attack patch ok')
