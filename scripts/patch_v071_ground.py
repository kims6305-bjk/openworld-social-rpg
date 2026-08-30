# -*- coding: utf-8 -*-
# v0.7.1 패치: NPC/몬스터 착지 정렬 + 지형 웅덩이 완화 + 도로 리프트
import io

# 1) NPC 발바닥 정렬 (세계_decor)
p = 'src/domain/world_decor.js'
s = open(p, encoding='utf-8').read()

old_npc = """  const tunic = new THREE.Mesh(
    female ? new THREE.CylinderGeometry(0.4, 0.78, 1.9, 10) : new THREE.CylinderGeometry(0.42, 0.55, 1.7, 8),
    M({ color: def.color, roughness: 0.85 }));
  tunic.position.y = female ? 1.35 : 1.35; tunic.castShadow = true; g.add(tunic);
  if (!female) {
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 6, 12), M({ color: 0x3E2723 }));
    belt.rotation.x = Math.PI / 2; belt.position.y = 1.0; g.add(belt);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 10), M({ color: 0xFFCC80 }));
  head.position.y = 2.55; head.castShadow = true; g.add(head);
  addFace(head);
  if (female) {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.24), M({ color: 0x4E342E }));
    backHair.position.set(0, 2.25, -0.28); g.add(backHair);
  }
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 10), M({ color: def.hat }));
  brim.position.y = 2.92; g.add(brim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.35, 10), M({ color: def.hat }));
  top.position.y = 3.1; g.add(top);
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), M({ color: 0xFFD54F, side: THREE.DoubleSide }));
  emblem.position.set(0, 1.75, 0.53); g.add(emblem);"""
new_npc = """  const tunic = new THREE.Mesh(
    female ? new THREE.CylinderGeometry(0.4, 0.78, 1.9, 10) : new THREE.CylinderGeometry(0.42, 0.55, 1.7, 8),
    M({ color: def.color, roughness: 0.85 }));
  tunic.position.y = female ? 1.0 : 0.95; tunic.castShadow = true; g.add(tunic);
  if (!female) {
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 6, 12), M({ color: 0x3E2723 }));
    belt.rotation.x = Math.PI / 2; belt.position.y = 0.65; g.add(belt);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 10), M({ color: 0xFFCC80 }));
  head.position.y = 2.25; head.castShadow = true; g.add(head);
  addFace(head);
  if (female) {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.24), M({ color: 0x4E342E }));
    backHair.position.set(0, 1.95, -0.28); g.add(backHair);
  }
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 10), M({ color: def.hat }));
  brim.position.y = 2.62; g.add(brim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.35, 10), M({ color: def.hat }));
  top.position.y = 2.8; g.add(top);
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), M({ color: 0xFFD54F, side: THREE.DoubleSide }));
  emblem.position.set(0, 1.3, female ? 0.62 : 0.53); g.add(emblem);"""
assert old_npc in s, 'npc block not found'
s = s.replace(old_npc, new_npc)

# 고블린
old_gob = """    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 1.8, 8), body); b.position.y = 1.2; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), body); h.position.y = 2.6; g.add(h);"""
s = s.replace(old_gob, """    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 1.8, 8), body); b.position.y = 0.9; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), body); h.position.y = 2.3; g.add(h);""")
s = s.replace("el.position.set(-0.7, 2.75, 0);", "el.position.set(-0.7, 2.45, 0);")
s = s.replace("er.position.set(0.7, 2.75, 0);", "er.position.set(0.7, 2.45, 0);")
s = s.replace("club.position.set(0.9, 1.4, 0.2);", "club.position.set(0.9, 1.1, 0.2);")

# 오크
s = s.replace("const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 1.2), body); b.position.y = 1.6;",
              "const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 1.2), body); b.position.y = 1.1;")
s = s.replace("const h = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 10), body); h.position.y = 3.3;",
              "const h = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 10), body); h.position.y = 2.8;")
s = s.replace("p1.position.set(-1.15, 2.6, 0);", "p1.position.set(-1.15, 2.1, 0);")
s = s.replace("p2.position.set(1.15, 2.6, 0);", "p2.position.set(1.15, 2.1, 0);")
s = s.replace("axe.position.set(1.3, 1.6, 0.3);", "axe.position.set(1.3, 1.1, 0.3);")
s = s.replace("blade.position.set(1.65, 2.5, 0.3);", "blade.position.set(1.65, 2.0, 0.3);")

# 골렘
s = s.replace("const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 1.8), body); b.position.y = 2.2;",
              "const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 1.8), body); b.position.y = 1.6;")
s = s.replace("const h = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), body); h.position.y = 4.4;",
              "const h = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), body); h.position.y = 3.8;")
s = s.replace("const a1 = new THREE.Mesh(armGeo, body); a1.position.set(-1.8, 2.2, 0); g.add(a1);",
              "const a1 = new THREE.Mesh(armGeo, body); a1.position.set(-1.8, 1.6, 0); g.add(a1);")
s = s.replace("const a2 = new THREE.Mesh(armGeo, body); a2.position.set(1.8, 2.2, 0); g.add(a2);",
              "const a2 = new THREE.Mesh(armGeo, body); a2.position.set(1.8, 1.6, 0); g.add(a2);")
s = s.replace("e1.position.set(-0.35, 4.5, 0.72);", "e1.position.set(-0.35, 3.9, 0.72);")
s = s.replace("e2.position.set(0.35, 4.5, 0.72);", "e2.position.set(0.35, 3.9, 0.72);")

# 광장 높이
s = s.replace("plaza.position.set(0, 0.03, 0);", "plaza.position.set(0, 0.07, 0);")
open(p, 'w', encoding='utf-8').write(s)
print('world_decor ok')

# 2) 지형 웅덩이 완화
p = 'src/domain/scene_terrain.js'
s = open(p, encoding='utf-8').read()
old_t = """  h *= (1 - waterFlatten);
  return h;"""
new_t = """  h *= (1 - waterFlatten);
  if (h < 0) h *= 0.35;
  return h;"""
assert old_t in s, 'terrain block not found'
s = s.replace(old_t, new_t)
open(p, 'w', encoding='utf-8').write(s)
print('terrain ok')

# 3) 도로 리프트 상향
p = 'src/main.js'
s = open(p, encoding='utf-8').read()
s = s.replace("function conformPlane(geo, lift = 0.04) {", "function conformPlane(geo, lift = 0.1) {")
open(p, 'w', encoding='utf-8').write(s)
print('road lift ok')
