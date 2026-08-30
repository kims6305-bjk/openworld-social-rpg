import * as THREE from 'three';
import { init as initScene, getScene, getCamera, getRenderer, getControls } from './domain/scene_core.js';
import { buildGround, getTerrainHeight, SUMMER_WATER_CENTER, SUMMER_WATER_RADIUS } from './domain/scene_terrain.js';
import { WORLD_HALF_SIZE } from './domain/scene_constants.js';
import { CLASSES, learnCostFor, learnableSkills } from './domain/classes.js';
import { xpNeeded, derive, MAX_LEVEL } from './domain/progression.js';
import { SLOT_LABELS, ITEMS_DB, ITEM_BY_ID, generateItem, POTIONS, MISC, SHOPS, rollRarity, RARITIES, itemBonusText } from './domain/equipment.js';
import { MONSTERS, SPAWN_DEFS } from './domain/monsters.js';
import { QuestSystem } from './domain/quest_system.js';
import { MAIN_QUESTS } from './domain/quests.js';
import { initMultiplayer, sendPosition, sendMeta, sendFx, setName, systemMsg } from './multiplayer.js';

// --- 씬/렌더러/카메라 ---
await initScene({ fov: 60, bgColor: 0x87CEEB });
const scene = getScene();
const camera = getCamera();
const renderer = getRenderer();
const controls = getControls();
camera.position.set(10, 6, 16);
controls.enableDamping = true;
controls.target.set(0, 0, 0);
controls.maxDistance = 40;
controls.minDistance = 8;
controls.maxPolarAngle = Math.PI / 2.1;
controls.enablePan = false;
scene.fog = new THREE.Fog(0x87CEEB, 120, 560);

// --- 조명/구름 ---
scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const sun = new THREE.DirectionalLight(0xfff4e5, 2.5);
sun.position.set(60, 100, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 300;
sun.shadow.camera.left = -240;
sun.shadow.camera.right = 240;
sun.shadow.camera.top = 240;
sun.shadow.camera.bottom = -240;
scene.add(sun);
const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(5, 16, 16), new THREE.MeshBasicMaterial({ color: 0xFFEB3B }));
sunMesh.position.set(80, 90, -60);
scene.add(sunMesh);
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
for (let i = 0; i < 8; i++) {
  const cloud = new THREE.Group();
  for (let j = 0; j < 5; j++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(2 + Math.random() * 2, 8, 8), cloudMat);
    puff.position.set(j * 2.5 - 5, Math.random() * 1.5, Math.random() * 2);
    cloud.add(puff);
  }
  cloud.position.set((Math.random() - 0.5) * 240, 35 + Math.random() * 20, (Math.random() - 0.5) * 240);
  scene.add(cloud);
}

// --- 지형/도로/호수 ---
buildGround();
const roadMat = new THREE.MeshStandardMaterial({ color: 0x424242, roughness: 0.95 });
function conformPlane(geo, lift = 0.1) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setZ(i, getTerrainHeight(pos.getX(i), -pos.getY(i)) + lift);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}
const roadHGeo = new THREE.PlaneGeometry(WORLD_HALF_SIZE * 2, 6, 240, 1);
conformPlane(roadHGeo);
const roadH = new THREE.Mesh(roadHGeo, roadMat);
roadH.rotation.x = -Math.PI / 2; scene.add(roadH);
const roadVGeo = new THREE.PlaneGeometry(6, WORLD_HALF_SIZE * 2, 1, 240);
conformPlane(roadVGeo);
const roadV = new THREE.Mesh(roadVGeo, roadMat);
roadV.rotation.x = -Math.PI / 2; scene.add(roadV);
const roadCircleGeo = new THREE.RingGeometry(13, 19, 48, 6);
conformPlane(roadCircleGeo);
const roadCircle = new THREE.Mesh(roadCircleGeo, roadMat);
roadCircle.rotation.x = -Math.PI / 2; scene.add(roadCircle);
const lake = new THREE.Mesh(
  new THREE.CircleGeometry(SUMMER_WATER_RADIUS, 40),
  new THREE.MeshStandardMaterial({ color: 0x42A5F5, transparent: true, opacity: 0.8, roughness: 0.15 })
);
lake.rotation.x = -Math.PI / 2;
lake.position.set(SUMMER_WATER_CENTER.x, -0.1, SUMMER_WATER_CENTER.z);
scene.add(lake);

// --- 캐릭터 공장 (직업 색상 + 장비 틴트) ---
function createCharacter(bodyColor, gender = 'm') {
  const g = new THREE.Group();
  const mk = (color) => new THREE.MeshStandardMaterial({ color });
  const female = gender === 'f';
  const torso = new THREE.Mesh(new THREE.BoxGeometry(female ? 0.85 : 1, 1.4, female ? 0.52 : 0.6), mk(bodyColor));
  torso.position.y = 2; torso.castShadow = true; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 10), mk(0xFFCC80));
  head.position.y = 3; head.castShadow = true; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(female ? 0.58 : 0.55, 12, 8, 0, Math.PI * 2, 0, Math.PI * (female ? 0.62 : 0.55)), mk(0x3E2723));
  hair.position.y = female ? 3.08 : 3.1; hair.rotation.x = -0.1; g.add(hair);
  if (female) {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.15, 0.26), mk(0x4E342E));
    backHair.position.set(0, 2.5, -0.32); g.add(backHair);
  }
  const armGeo = new THREE.CapsuleGeometry(female ? 0.19 : 0.22, 0.8, 4, 8);
  const armX = female ? 0.58 : 0.7;
  const leftArm = new THREE.Mesh(armGeo, mk(bodyColor)); leftArm.position.set(-armX, 2, 0); g.add(leftArm);
  const rightArm = new THREE.Mesh(armGeo, mk(bodyColor)); rightArm.position.set(armX, 2, 0); g.add(rightArm);
  const legGeo = new THREE.CapsuleGeometry(0.25, 0.9, 4, 8);
  const leftLeg = new THREE.Mesh(legGeo, mk(0x424242)); leftLeg.position.set(-0.3, 0.7, 0); g.add(leftLeg);
  const rightLeg = new THREE.Mesh(legGeo, mk(0x424242)); rightLeg.position.set(0.3, 0.7, 0); g.add(rightLeg);
  const shoeMat = mk(female ? 0x5a3a5a : 0x2b2b2b);
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.46), shoeMat); shoeL.position.set(-0.3, 0.07, 0.08); g.add(shoeL);
  const shoeR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.46), shoeMat); shoeR.position.set(0.3, 0.07, 0.08); g.add(shoeR);
  if (female) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.82, 1.35, 10), mk(bodyColor));
    skirt.position.y = 1.25; skirt.castShadow = true; g.add(skirt);
  }
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.09, 8, 16), mk(0x3E2723));
  belt.rotation.x = Math.PI / 2; belt.position.y = female ? 1.75 : 1.55; belt.visible = false; g.add(belt);
  const charm = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshStandardMaterial({ color: 0xFFD54F, emissive: 0xFFD54F, emissiveIntensity: 0.8 }));
  charm.position.y = 3.8; charm.visible = false; g.add(charm);
  return { group: g, torso, head, hair, leftArm, rightArm, leftLeg, rightLeg, belt, charm };
}
function applyEquipVisuals(parts, equipped) {
  const tint = (mesh, color) => { mesh.material.color.setHex(color); };
  // 기본값 복원
  tint(parts.torso, parts.baseColor); tint(parts.leftArm, parts.baseColor); tint(parts.rightArm, parts.baseColor);
  tint(parts.head, 0xFFCC80); tint(parts.hair, 0x3E2723);
  tint(parts.leftLeg, 0x424242); tint(parts.rightLeg, 0x424242);
  parts.belt.visible = false; parts.charm.visible = false;
  const slotColor = { head: 0xFFCC80, chest: parts.baseColor, arms: parts.baseColor, legs: 0x424242, belt: 0x3E2723, accessory: 0xFFD54F };
  for (const [slot, item] of Object.entries(equipped || {})) {
    if (!item) continue;
    if (slot === 'head') { tint(parts.head, item.color); tint(parts.hair, item.color); }
    else if (slot === 'chest') { tint(parts.torso, item.color); tint(parts.leftArm, item.color); tint(parts.rightArm, item.color); }
    else if (slot === 'arms') { tint(parts.leftArm, item.color); tint(parts.rightArm, item.color); }
    else if (slot === 'legs') { tint(parts.leftLeg, item.color); tint(parts.rightLeg, item.color); }
    else if (slot === 'belt') { parts.belt.visible = true; parts.belt.material.color.setHex(item.color); }
    else if (slot === 'accessory') { parts.charm.visible = true; parts.charm.material.color.setHex(item.color); }
    void slotColor;
  }
}

// --- 직업별 무기 (검/단검/지팡이/돈주머니) ---
function buildWeapon(kind) {
  const g = new THREE.Group();
  const mk = (color, metal = 0.6) => new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: 0.35 });
  if (kind === 'sword') {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.5, 0.13), mk(0xC5D3DB, 0.85));
    blade.position.y = 0.75; g.add(blade);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.08, 0.18), mk(0x8a6a45, 0.4));
    guard.position.y = 0.02; g.add(guard);
    g.position.set(0.9, 2.2, 0.4);
  } else if (kind === 'dagger') {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.1), mk(0xB39DDB, 0.85));
    blade.position.y = 0.28; g.add(blade);
    g.position.set(0.75, 2.1, 0.45);
    const dagger2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.1), mk(0xB39DDB, 0.85));
    dagger2.position.set(-0.75, 2.1, 0.45); dagger2.rotation.y = 0.4;
    g.add(dagger2); // 왼손 단검은 그룹 원점 기준
  } else if (kind === 'staff') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.4, 8), mk(0x5D4037, 0.1));
    shaft.position.y = 0.9; g.add(shaft);
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), new THREE.MeshStandardMaterial({
      color: 0x7C4DFF, emissive: 0x7C4DFF, emissiveIntensity: 1.4, roughness: 0.15 }));
    orb.position.y = 2.25; g.add(orb);
    g.userData.orb = orb;
    g.position.set(0.85, 1.1, 0.35);
  } else if (kind === 'pouch') {
    const pouch = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), mk(0x8a6a45, 0.1));
    pouch.position.set(0.62, 1.5, 0.3); pouch.scale.y = 1.15; g.add(pouch);
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 10), mk(0xFFD700, 0.9));
    coin.rotation.x = Math.PI / 2; coin.position.set(0.62, 1.85, 0.3); g.add(coin);
    g.position.set(0, 0, 0);
  }
  return g;
}

// 닉네임 라벨 (원격 플레이어 머리 위)
function makeNameSprite(name, clsKey) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.roundRect ? (ctx.beginPath(), ctx.roundRect(28, 8, 200, 44, 10), ctx.fill()) : ctx.fillRect(28, 8, 200, 44);
  ctx.font = 'bold 26px "Segoe UI", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = CLASSES[clsKey]?.css || '#FFD54F';
  ctx.fillText(String(name).slice(0, 10), 128, 31);
  const tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(2.6, 0.65, 1);
  sp.position.y = 4.7;
  return sp;
}

// --- 몬스터 공장 (TRD §6, 모양별 프로시저럴) ---
const monsters = [];
function monsterBody(g) { return g.children[0]; }
function buildMonsterShape(def) {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.6 });
  if (def.shape === 'slime') {
    const b = new THREE.Mesh(new THREE.SphereGeometry(1.8, 16, 12), body);
    b.scale.y = 0.75; b.castShadow = true; g.add(b);
    const eye = new THREE.SphereGeometry(0.25, 8, 8);
    const em = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const le = new THREE.Mesh(eye, em); le.position.set(-0.6, 0.35, 1.4); g.add(le);
    const re = new THREE.Mesh(eye, em); re.position.set(0.6, 0.35, 1.4); g.add(re);
  } else if (def.shape === 'wolf') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.5, 1.3), body); b.position.y = 0.8; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.4), new THREE.MeshStandardMaterial({ color: 0xD84315 }));
    h.position.set(1.9, 1.2, 0); g.add(h);
    const sn = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), new THREE.MeshStandardMaterial({ color: 0xFFCCBC }));
    sn.position.set(2.5, 1.1, 0); g.add(sn);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.28, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0xD84315 }));
    t.position.set(-1.7, 1.0, 0); t.rotation.z = Math.PI / 3; g.add(t);
  } else if (def.shape === 'bat') {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 10), body); b.castShadow = true; g.add(b);
    const wingGeo = new THREE.BoxGeometry(1.8, 0.1, 0.7);
    const wl = new THREE.Mesh(wingGeo, body); wl.position.set(-1.1, 0.2, 0); g.add(wl);
    const wr = new THREE.Mesh(wingGeo, body); wr.position.set(1.1, 0.2, 0); g.add(wr);
    const em = new THREE.MeshBasicMaterial({ color: 0xFF5252 });
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), em); e1.position.set(-0.25, 0.15, 0.6); g.add(e1);
    const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), em); e2.position.set(0.25, 0.15, 0.6); g.add(e2);
    g.userData.wings = [wl, wr];
  } else if (def.shape === 'goblin') {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 1.8, 8), body); b.position.y = 1.2; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), body); h.position.y = 2.6; g.add(h);
    const earGeo = new THREE.ConeGeometry(0.15, 0.7, 6);
    const el = new THREE.Mesh(earGeo, body); el.position.set(-0.7, 2.75, 0); el.rotation.z = Math.PI / 2.2; g.add(el);
    const er = new THREE.Mesh(earGeo, body); er.position.set(0.7, 2.75, 0); er.rotation.z = -Math.PI / 2.2; g.add(er);
    const club = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0x6D4C41 }));
    club.position.set(0.9, 1.4, 0.2); club.rotation.z = -0.4; g.add(club);
  } else if (def.shape === 'orc') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 1.2), body); b.position.y = 1.6; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 10), body); h.position.y = 3.3; g.add(h);
    const padGeo = new THREE.SphereGeometry(0.55, 8, 8);
    const p1 = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color: 0x4E342E })); p1.position.set(-1.15, 2.6, 0); g.add(p1);
    const p2 = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color: 0x4E342E })); p2.position.set(1.15, 2.6, 0); g.add(p2);
    const axe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.4, 0.15), new THREE.MeshStandardMaterial({ color: 0x5D4037 }));
    axe.position.set(1.3, 1.6, 0.3); g.add(axe);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.12), new THREE.MeshStandardMaterial({ color: 0x9E9E9E }));
    blade.position.set(1.65, 2.5, 0.3); g.add(blade);
  } else if (def.shape === 'golem') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 1.8), body); b.position.y = 2.2; b.castShadow = true; g.add(b);
    const h = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), body); h.position.y = 4.4; g.add(h);
    const armGeo = new THREE.BoxGeometry(0.8, 2.6, 0.8);
    const a1 = new THREE.Mesh(armGeo, body); a1.position.set(-1.8, 2.2, 0); g.add(a1);
    const a2 = new THREE.Mesh(armGeo, body); a2.position.set(1.8, 2.2, 0); g.add(a2);
    const em = new THREE.MeshBasicMaterial({ color: 0x00E5FF });
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), em); e1.position.set(-0.35, 4.5, 0.72); g.add(e1);
    const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), em); e2.position.set(0.35, 4.5, 0.72); g.add(e2);
  }
  g.userData.bodyMesh = monsterBody(g);
  return g;
}
function spawnMonster(type, x, z) {
  const def = MONSTERS[type];
  const g = buildMonsterShape(def);
  g.scale.setScalar(def.scale);
  g.userData.def = def;
  g.userData.type = type;
  g.userData.hp = def.hp;
  g.userData.maxHp = def.hp;
  g.userData.aggro = false;
  g.userData.speed = def.speed;
  g.userData.spawnX = x; g.userData.spawnZ = z;
  g.userData.hitFlashUntil = 0;
  g.position.set(x, 0, z);
  scene.add(g);
  monsters.push(g);
  return g;
}
// 스폰 배치 (서식지 존 내 랜덤, 겹침 최소화용 시드 오프셋)
SPAWN_DEFS.forEach((sd, idx) => {
  const ang = (idx * 2.399) % (Math.PI * 2); // 황금각 산포
  const rad = (sd.index + 0.5) / sd.count * sd.zone.r;
  const x = sd.zone.x + Math.cos(ang) * rad;
  const z = sd.zone.z + Math.sin(ang) * rad;
  spawnMonster(sd.type, x, z);
});

// --- 중세풍 월드 데코 (건물/우물/횃불/깃발/울타리/나무/바위) + NPC ---
import { buildWorldDecor, buildNpcMesh, buildGear, addFace } from './domain/world_decor.js';
import { NPCS, NPC_BY_ID } from './domain/npcs.js';
const decor = buildWorldDecor(scene, getTerrainHeight);
const npcMeshes = NPCS.map(def => {
  const g = buildNpcMesh(def);
  g.position.set(def.pos.x, getTerrainHeight(def.pos.x, def.pos.z), def.pos.z);
  g.rotation.y = Math.atan2(-def.pos.x, 20 - def.pos.z); // 마을 중앙 쪽 바라봄
  scene.add(g);
  return { def, group: g };
});

// 클릭 타겟 표시 링
const targetRing = new THREE.Mesh(
  new THREE.RingGeometry(1.6, 2.0, 32),
  new THREE.MeshBasicMaterial({ color: 0xFF5533, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
targetRing.rotation.x = -Math.PI / 2;
targetRing.visible = false;
scene.add(targetRing);

// --- 플레이어 상태 ---
const player = {
  cls: null, gender: 'm', name: '', lv: 1, xp: 0, hp: 1, mp: 1, gold: 0,
  bag: new Array(24).fill(null), bagPage: 0,
  equipped: { head: null, chest: null, arms: null, legs: null, belt: null, accessory: null },
  buffs: [], lastCombatAt: 0, dead: false, invulnUntil: 0, learned: [], bindings: new Array(24).fill(null), skillPage: 0,
};
function derived() { return derive(player.cls, player.lv, player.equipped); }
function buffSum(field, pct) {
  const now = Date.now();
  let v = 0;
  player.buffs.forEach(b => { if (b.until > now && field in b) v += (field === 'dmgRed' ? b.dmgRed : b[field]); });
  return pct ? v : v;
}
function totalAtk() { const d = derived(); return d.mainAtk * (1 + buffSum('atkPct') / 100); }
function dmgRedPct() { return Math.min(80, buffSum('dmgRed')); }

// --- UI 요소 ---
const hudEl = document.getElementById('hud');
const debugEl = document.getElementById('debug');
const toastEl = document.getElementById('toast');
const hpFill = document.getElementById('hpFill');
const mpFill = document.getElementById('mpFill');
const xpFill = document.getElementById('xpFill');
const charLabel = document.getElementById('charLabel');
const statLine = document.getElementById('statLine');
const equipSlotsEl = document.getElementById('equipSlots');
const bagSlotsEl = document.getElementById('bagSlots');
const goldSlotEl = document.getElementById('goldSlot');
const questSlotsEl = document.getElementById('questSlots');
const skillbarEl = document.getElementById('skillbar');
const minimapCanvas = document.getElementById('minimapCanvas');
const minimapCtx = minimapCanvas.getContext('2d');

let toastTimer = null;
function toast(text) {
  toastEl.textContent = text;
  toastEl.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.style.display = 'none'; }, 2200);
}

const quest = new QuestSystem();

// --- 메인 스토리 체인 (PRD §2, TRD §7-1): 한 번에 한 챕터 ---
const mainChain = MAIN_QUESTS.map(q => ({ ...q, count: 0, state: 'offered' }));
let mainIndex = 0;
function currentMain() { return mainIndex < mainChain.length ? mainChain[mainIndex] : null; }
function acceptMain() {
  const q = currentMain();
  if (q && q.state === 'offered') {
    q.state = 'active';
    systemMsg(`📜 메인 스토리 시작 — ${q.title}`);
    renderSidebar();
    toast(`⭐ ${q.title}`);
  }
}
function trackMainKill(type) {
  const q = currentMain();
  if (!q || q.state !== 'active' || q.type !== 'kill' || q.target !== type) return;
  q.count = Math.min(q.goal, q.count + 1);
  if (q.count >= q.goal) completeMain(q);
  else renderSidebar();
}
function trackMainLevel(lv) {
  const q = currentMain();
  if (!q || q.state !== 'active' || q.type !== 'level') return;
  q.count = Math.min(q.goal, lv);
  if (q.count >= q.goal) completeMain(q);
  else renderSidebar();
}
function completeMain(q) {
  // 목표 달성 → '보고 가능' 상태 (보상은 의뢰인에게 [보고하기]로 수령)
  q.state = 'completed';
  toast(`⭐ ${q.title} — 목표 달성!`);
  systemMsg(`⭐ ${q.title} 목표 달성! ${NPC_BY_ID[q.npc].name}에게 보고하세요 (사이드바 메인 스토리 클릭 → 진행 방법)`);
  renderSidebar();
}
function turnInMain() {
  const q = mainChain[mainIndex];
  if (!q || q.state !== 'completed') return null;
  q.state = 'done';
  applyReward(q);
  mainIndex += 1;
  const next = currentMain();
  if (next) {
    const giver = NPC_BY_ID[next.npc];
    systemMsg(`다음 챕터 해금: ${next.title} — ${giver.name}에게 가세요`);
  } else {
    systemMsg('🎉 모든 메인 스토리 완료! 피렌체의 아침이 밝았습니다.');
  }
  renderSidebar();
  return q;
}
function applyReward(q) {
  player.gold += q.rewardGold;
  let itemText = '';
  if (q.rewardItem) {
    const slot = player.bag.indexOf(null);
    if (slot >= 0) { player.bag[slot] = { ...ITEM_BY_ID[q.rewardItem] }; itemText = ` + ${ITEM_BY_ID[q.rewardItem].name}`; }
    else player.gold += 100;
  }
  systemMsg(`보상 수령: +${q.rewardGold}G${itemText}`);
  renderSidebar();
}
function notifyReportable(completed) {
  if (!completed.length) return;
  renderSidebar();
  completed.forEach(q => toast(`📜 ${q.title} — 보고 가능!`));
  systemMsg(`의뢰 목표 달성! 의뢰인에게 E키 대화로 보고하세요 (${completed.map(q => q.title).join(', ')})`);
}

// --- 직업 + 성별 선택 ---
function pickClass() {
  return new Promise(resolve => {
    let gender = 'm';
    const cards = document.getElementById('classCards');
    const holder = cards.parentElement;
    // 성별 토글
    const gbar = document.createElement('div');
    gbar.id = 'genderBar';
    gbar.innerHTML = `
      <button class="genderBtn selected" data-g="m">♂ 남성</button>
      <button class="genderBtn" data-g="f">♀ 여성</button>`;
    const nick = document.createElement('div');
    nick.innerHTML = `<input id="nickInput" maxlength="10" placeholder="닉네임 입력 (기본: 코시모)" style="width:300px;padding:10px 14px;background:rgba(255,255,255,.08);border:2px solid #444;border-radius:8px;color:#fff;font:14px monospace;outline:none;text-align:center;margin-bottom:14px;" />`;
    holder.insertBefore(gbar, cards);
    holder.insertBefore(nick, gbar);
    gbar.querySelectorAll('.genderBtn').forEach(btn => {
      btn.addEventListener('click', () => {
        gender = btn.dataset.g;
        gbar.querySelectorAll('.genderBtn').forEach(b => b.classList.toggle('selected', b === btn));
      });
    });
    cards.innerHTML = '';
    const emblem = { warrior: '⚔️', rogue: '🗡️', mage: '🔮', priest: '✨', merchant: '💰' };
    for (const c of Object.values(CLASSES)) {
      const div = document.createElement('div');
      div.className = 'ccard';
      div.style.borderColor = c.css;
      div.innerHTML = `
        <div class="emblem" style="background:${c.css}33;">${emblem[c.key]}</div>
        <h2 style="color:${c.css};">${c.name}</h2>
        <div class="stats">힘 ${c.base.str} · 민 ${c.base.dex} · 지 ${c.base.int}</div>
        <div class="desc">${c.desc}</div>`;
      div.addEventListener('click', () => {
        const name = (document.getElementById('nickInput')?.value || '').trim().slice(0, 10) || '코시모';
        resolve({ cls: c.key, gender, name });
      });
      cards.appendChild(div);
    }
  });
}

// --- 사이드바/스킬바 렌더 ---
function bonusText(item) {
  const label = { str: '힘', dex: '민', int: '지', hp: 'HP', mp: 'MP', speedPct: '이속' };
  return Object.entries(item.bonus).map(([k, v]) => `${label[k] || k}+${v}`).join(' ');
}
function renderSidebar() {
  const d = derived();
  charLabel.textContent = `${player.name || '이름없음'} · ${CLASSES[player.cls].name} · Lv.${player.lv} ${player.gender === 'f' ? '♀' : '♂'}`;
  charLabel.style.color = CLASSES[player.cls].css;
  const plus = (base, cur) => Math.abs(cur - base) > 0.01 ? ` <span style="color:#66BB6A;">(${cur > base ? '+' : ''}${Math.round((cur - base) * 10) / 10})</span>` : '';
  statLine.innerHTML = `힘 ${Math.round(d.str)}${plus(d.str, d.str)} · 민 ${Math.round(d.dex)} · 지 ${Math.round(d.int)}<br>` +
    `공격력 ${Math.round(totalAtk())} · 치명타 ${Math.round(d.critPct)}% <span style="color:#888;">(클릭: 상세)</span>`;
  statLine.style.cursor = 'pointer';
  statLine.onclick = openStatDetail;
  equipSlotsEl.innerHTML = Object.entries(SLOT_LABELS).map(([slot, label]) => {
    const it = player.equipped[slot];
    if (!it) return `<div class="slot clickable" data-eq="${slot}" style="color:#666;">${label}: —</div>`;
    const broken = it.dur <= 0;
    return `<div class="slot clickable" data-eq="${slot}" style="border-color:${it.css};"><span style="color:${it.css};">${it.name}</span> <span style="color:#FFD54F;">${bonusText(it)}</span><br><span style="font-size:10px;color:${broken ? '#ff5252' : '#9e9e9e'};">${broken ? '✖ 파손 — 수리 필요' : `내구도 ${it.dur}/${it.maxDur}`}</span></div>`;
  }).join('');
  const itemCount = player.bag.filter(Boolean).length;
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
    }).join('');
  goldSlotEl.textContent = `소지금: ${player.gold}G`;
  questSlotsEl.innerHTML = quest.render();
  const mainQuestEl = document.getElementById('mainQuestSlot');
  const mq = currentMain();
  if (mainQuestEl) {
    mainQuestEl.innerHTML = mq
      ? `<div class="slot" style="border-color:#FFD54F;">⭐ ${mq.title}<br><span style="color:#bbb;font-size:11px;">${mq.state === 'offered' ? `→ ${((NPC_BY_ID[mq.npc] || {}).name || '').split(' ')[0]} 찾기 (클릭: 진행방법)` : mq.state === 'completed' ? '<span style="color:#FFD54F;">✔ 보고 가능! (클릭)</span>' : `진행 ${mq.count}/${mq.goal} (클릭: 상세)`}</span></div>`
      : `<div class="slot" style="color:#66BB6A;">메인 스토리 완료 ✓ (클릭: 전체 보기)</div>`;
    mainQuestEl.style.cursor = 'pointer';
    mainQuestEl.onclick = openMainGuide;
  }
  questSlotsEl.querySelectorAll('[data-qid]').forEach(el =>
    el.addEventListener('click', () => { const q = quest.quest(el.dataset.qid); if (q) openQuestDetail(q); }));
  equipSlotsEl.querySelectorAll('[data-eq]').forEach(el =>
    el.addEventListener('click', () => unequip(el.dataset.eq)));
  bagSlotsEl.querySelectorAll('[data-bag]').forEach(el =>
    el.addEventListener('click', () => bagClick(+el.dataset.bag)));
  bagSlotsEl.querySelectorAll('[data-bagpage]').forEach(el =>
    el.addEventListener('click', () => { player.bagPage += el.dataset.bagpage === 'next' ? 1 : -1; renderSidebar(); }));
}
// 물약 아이콘 (플라스크 + 액체 색)
const potionIconCache = {};
function potionIconURL(kind) {
  if (potionIconCache[kind]) return potionIconCache[kind];
  const c = document.createElement('canvas'); c.width = c.height = 48;
  const ctx = c.getContext('2d');
  const liquid = kind === 'hp' ? '#e53935' : '#42a5f5';
  const glass = 'rgba(220,230,235,0.85)';
  ctx.fillStyle = glass;
  ctx.fillRect(20, 4, 8, 9);                       // 병목
  ctx.beginPath();
  ctx.moveTo(19, 12); ctx.lineTo(29, 12);
  ctx.lineTo(29, 20); ctx.quadraticCurveTo(39, 30, 37, 40);
  ctx.quadraticCurveTo(24, 46, 11, 40);
  ctx.quadraticCurveTo(9, 30, 19, 20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = liquid;
  ctx.beginPath();
  ctx.moveTo(13.5, 33); ctx.lineTo(34.5, 33); ctx.lineTo(36.6, 40);
  ctx.quadraticCurveTo(24, 46, 11.4, 40);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(22, 6, 4, 2);                       // 마개 하이라이트
  ctx.beginPath(); ctx.ellipse(18, 37, 3, 1.6, -0.4, 0, Math.PI * 2); ctx.fill();
  const url = c.toDataURL();
  potionIconCache[kind] = url;
  return url;
}
// 스킬 아이콘 — 원소(이름/색) × 타입 레이아웃으로 스킬마다 다르게 그린다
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
function skillIconStyle(s) { return `background-image:url(${skillIconURL(s)});background-size:cover;`; }
function bindingSkill(idx) {
  const name = player.bindings[idx];
  return name ? player.learned.find(x => x.name === name) || null : null;
}
const skillCds = new Map(); // skill -> 남은 시각(Date.now 기준 만료)
const KEY_LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
function renderSkillbar() {
  const learned = player.learned;
  const pageCount = Math.max(1, Math.ceil((learned.length || 1) / 8));
  player.skillPage = Math.min(player.skillPage, pageCount - 1);
  const start = player.skillPage * 8;
  const potions = { hp: player.bag.find(b => b && b.usable === 'hp'), mp: player.bag.find(b => b && b.usable === 'mp') };
  const potionCount = (k) => player.bag.filter(b => b && b.usable === k).length;
  skillbarEl.innerHTML = `<div class="pageTag" id="pageTag">[C] ${player.skillPage + 1}/${pageCount}p</div>` +
    Array.from({ length: 8 }, (_, i) => {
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
    }).join('') +
    `<div class="skill sep"></div>` +
    [['9', 'hp', 'HP 물약'], ['0', 'mp', 'MP 물약']].map(([k, kind, label]) => {
      const n = potionCount(kind);
      return `<div class="skill potion hasIcon" data-potion="${kind}" title="${label} — 클릭/단축키 사용" style="background-image:url(${potionIconURL(kind)});background-size:cover;">
        <span class="k">${k}</span>
        <div class="nm iconed">${label}</div>
        <span class="mp">×${n}</span>
        <div class="cd"></div>
      </div>`;
    }).join('');
  skillbarEl.querySelectorAll('[data-skill]').forEach(el => {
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
    el.addEventListener('click', () => useQuickPotion(el.dataset.potion)));
}
function updateSkillbarCds() {
  const now = Date.now();
  skillbarEl.querySelectorAll('[data-skill]').forEach(el => {
    const s = bindingSkill(player.skillPage * 8 + +el.dataset.skill);
    if (!s) return;
    const cdEl = el.querySelector('.cd');
    const until = skillCds.get(s.name) || 0;
    const remain = (until - now) / 1000;
    if (remain > 0) {
      cdEl.style.display = 'block';
      cdEl.textContent = remain >= 1 ? Math.ceil(remain) : remain.toFixed(1);
      el.classList.remove('ready');
    } else {
      cdEl.style.display = 'none';
      el.classList.add('ready');
    }
  });
}
function removeMisc(name, count) {
  let left = count;
  for (let i = 0; i < player.bag.length && left > 0; i++) {
    const it = player.bag[i];
    if (it && it.misc && it.name === name) { player.bag[i] = null; left--; }
  }
}
function renderStatusBars() {
  const d = derived();
  hpFill.style.width = `${Math.max(0, Math.min(100, player.hp / d.maxHp * 100))}%`;
  mpFill.style.width = `${Math.max(0, Math.min(100, player.mp / d.maxMp * 100))}%`;
  const need = xpNeeded(player.lv);
  xpFill.style.width = `${Math.min(100, player.xp / need * 100)}%`;
}

// --- 이펙트 (프로시저럴) ---
const fxMeshes = []; // { mesh, born, dur, kind, radius }
function addRingFx(x, y, z, color, radius, dur = 0.45) {
  const geo = new THREE.RingGeometry(0.4, 0.8, 32);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y + 0.1, z);
  scene.add(m);
  fxMeshes.push({ mesh: m, born: performance.now(), dur: dur * 1000, kind: 'ring', radius });
}
// 번개: 지그재그 튜브 볼트 (마법사 기본 공격)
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

function addArcFx(x, y, z, angleY, arc, color) {
  const geo = new THREE.CircleGeometry(4.6, 24, -arc / 2 + Math.PI / 2, arc);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = 0;
  m.position.set(x, y + 0.25, z);
  m.rotation.z = -angleY + Math.PI / 2;
  scene.add(m);
  fxMeshes.push({ mesh: m, born: performance.now(), dur: 280, kind: 'fade' });
}
function updateFx() {
  const now = performance.now();
  for (let i = fxMeshes.length - 1; i >= 0; i--) {
    const f = fxMeshes[i];
    const t = (now - f.born) / f.dur;
    if (t >= 1) {
      scene.remove(f.mesh);
      f.mesh.geometry.dispose(); f.mesh.material.dispose();
      fxMeshes.splice(i, 1);
      continue;
    }
    if (f.kind === 'ring') {
      const s = 0.5 + t * f.radius;
      f.mesh.scale.setScalar(s);
      f.mesh.material.opacity = 0.9 * (1 - t);
    } else if (f.kind === 'proj') {
      f.mesh.position.x += (f.vx || 0) * 0.016;
      f.mesh.position.z += (f.vz || 0) * 0.016;
      f.mesh.material.opacity = 1 - t * 0.6;
    } else if (f.kind === 'trail') {
      f.mesh.scale.setScalar(1 - t * 0.8);
      f.mesh.material.opacity = 0.55 * (1 - t);
    } else if (f.kind === 'spark') {
      f.mesh.position.y += 2.4 * 0.016;
      f.mesh.material.opacity = 0.95 * (1 - t);
    } else {
      f.mesh.material.opacity = 0.55 * (1 - t);
    }
  }
}

// --- 투사체 ---
const projectiles = [];
function fireProjectile(from, dirX, dirZ, opts) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), new THREE.MeshBasicMaterial({ color: opts.color }));
  mesh.position.copy(from); scene.add(mesh);
  projectiles.push({
    mesh, life: 2.5, hitSet: new Set(),
    vx: dirX * opts.speed, vz: dirZ * opts.speed, speed: opts.speed,
    dmg: opts.dmg, pierce: !!opts.pierce, blast: opts.blast || 0,
    homing: opts.homing || null,
  });
}
function damageMonster(m, rawDmg) {
  const d = derived();
  const isCrit = Math.random() * 100 < d.critPct;
  const dmg = Math.max(1, Math.round(rawDmg * (isCrit ? 1.5 : 1)));
  m.userData.hp -= dmg;
  m.userData.aggro = true;
  player.lastCombatAt = Date.now();
  const body = m.userData.bodyMesh;
  if (body) body.material.color.setHex(0xffffff);
  m.userData.hitFlashUntil = performance.now() + 150;
  if (m.userData.hp <= 0) killMonster(m);
  return { dmg, crit: isCrit };
}
function killMonster(m) {
  const def = m.userData.def;
  scene.remove(m);
  monsters.splice(monsters.indexOf(m), 1);
  // 보상: XP/금/드롭 (상인은 킬 경험치 절반 — 판매가 주 성장로)
  gainXp(player.cls === 'merchant' ? Math.max(1, Math.round(def.xp * 0.5)) : def.xp);
  const gold = Math.floor(def.gold[0] + Math.random() * (def.gold[1] - def.gold[0]));
  player.gold += gold;
  const drops = [];
  if (def.jelly && Math.random() < def.jelly) drops.push({ ...MISC.jelly });
  if (def.mat && Math.random() < def.mat.chance) drops.push({ name: def.mat.name, misc: true, sell: 15 });
  if (def.equipDrop && Math.random() < def.equipDrop) {
    const slots = ['head', 'chest', 'arms', 'legs', 'belt', 'accessory'];
    drops.push(generateItem(slots[Math.floor(Math.random() * slots.length)], rollRarity(def.rarityW)));
  }
  for (const drop of drops) {
    const slot = player.bag.indexOf(null);
    if (slot >= 0) player.bag[slot] = drop;
    else player.gold += 20;
  }
  if (drops.length) systemMsg(`획득: ${drops.map(d => d.name).join(', ')} (+${gold}G)`);
  else if (gold > 0) toast(`+${gold}G`);
  if (player.inspect === m) player.inspect = null;
  trackMainKill(m.userData.type);
  const reportable = [
    ...quest.addKill(m.userData.type),
    ...quest.updateCollect(bagMiscCounts()),
  ];
  notifyReportable(reportable);
  renderSidebar();
  // 15초 뒤 리스폰
  setTimeout(() => spawnMonster(m.userData.type, m.userData.spawnX, m.userData.spawnZ), 15000);
}
function bagMiscCounts() {
  const counts = {};
  player.bag.forEach(it => { if (it && it.misc) counts[it.name] = (counts[it.name] || 0) + 1; });
  return counts;
}
// --- 퀘스트 팝업 (상세/메인 가이드/보상) ---
const questModal = document.getElementById('questModal');
const qmTitle = document.getElementById('qmTitle');
const qmBody = document.getElementById('qmBody');
function openModal(title, bodyHtml) {
  qmTitle.textContent = title;
  qmBody.innerHTML = bodyHtml;
  questModal.style.display = 'flex';
}
function closeModal() {
  questModal.style.display = 'none';
  qmBody.innerHTML = ''; // 숨은 보상 버튼의 재클릭 방지
}
document.getElementById('qmClose').addEventListener('click', closeModal);
questModal.addEventListener('click', e => { if (e.target === questModal) closeModal(); });

// 스킬 이펙트 재생 (전투/미리보기 공용) — preview=true면 피해 없음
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

function previewSkill(s) {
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
function openStatDetail() {
  const d = derived();
  const eq = { str: 0, dex: 0, int: 0, hp: 0, mp: 0, atk: 0, speedPct: 0 };
  const eqNames = [];
  for (const it of Object.values(player.equipped)) {
    if (!it) continue;
    if (typeof it.dur === 'number' && it.dur <= 0) continue;
    for (const [k, v] of Object.entries(it.bonus || {})) if (k in eq) eq[k] += v;
    eqNames.push(`<span style="color:${it.css};">${it.name}</span>`);
  }
  const row = (label, formula, val) => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #3a2f20;padding:4px 0;"><span>${label}</span><span style="color:#FFE082;">${formula}</span></div>`;
  openModal('📊 스탯 상세 — 공식과 현재값', `
    <div class="dqReward" style="margin-bottom:8px;">장비 기여: ${eqNames.join(' · ') || '없음'} <span style="color:#9e9e9e;">(파손 장비 제외)</span></div>
    <h4 style="color:#FFD54F;margin:8px 0 2px;">힘 STR — 근접 전투</h4>
    ${row('근접 공격력', `10 + 힘×1.5 = 10 + ${Math.round(d.str * 1.5)}`, `+${Math.round(d.str * 1.5)}`)}
    ${row('최대 HP', `60 + 힘×6 + 장비${eq.hp ? `(${eq.hp})` : ''} = ${d.maxHp}`, `${d.maxHp}`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">민 DEX — 속도와 치명타</h4>
    ${row('치명타 확률', `민×0.4% (최대 40%)`, `${d.critPct.toFixed(1)}% (치명타 시 ×1.5)`)}
    ${row('공격 쿨다운 감소', `민×0.6% (최대 40%)`, `−${Math.round((1 - d.cdMult) * 100)}%`)}
    ${row('이동속도', `민×0.3%${eq.speedPct ? ` + 장비 ${eq.speedPct}%` : ''}`, `+${Math.round((d.speedMult - 1) * 100)}%`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">지 INT — 주문 마법</h4>
    ${row('주문 공격력', `10 + 지×1.5 = 10 + ${Math.round(d.int * 1.5)}`, `+${Math.round(d.int * 1.5)}`)}
    ${row('최대 MP', `40 + 지×4 + 장비${eq.mp ? `(${eq.mp})` : ''} = ${d.maxMp}`, `${d.maxMp}`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">파생 요약</h4>
    ${row('기본 공격(주스탯)', `${CLASSES[player.cls].spell ? '주문력' : '공격력'} 기준`, `${Math.round(d.mainAtk)}${buffSum('atkPct') ? ` ×버프${buffSum('atkPct')}%` : ''}`)}
    ${row('현재 HP/MP', `HP ${Math.round(player.hp)}/${d.maxHp} · MP ${Math.round(player.mp)}/${d.maxMp}`, `MP 자연회복 3/s · HP 2/s (비전투)`)}
    <div style="color:#9e9e9e;margin-top:8px;font-size:11px;">치명타는 모든 공격에 적용되며 피격 시 데미지 ×1.5. 쿨다운 감소는 기본 공격과 스킬 모두 적용.</div>`);
}

const SHOP_STOCK_SLOT_POOL = ['head', 'chest', 'arms', 'legs', 'belt', 'accessory'];
function openShop(shopId) {
  const shop = SHOPS[shopId];
  if (!shop) return;
  const isMerch = player.cls === 'merchant';
  let shopNote = '';
  const buyRows = shop.stock().map((it, i) => {
    const price = Math.max(1, Math.round(it.price * (isMerch ? 0.8 : 1)));
    const afford = player.gold >= price;
    return `<div class="shopRow"><span><span style="color:${it.css || '#ddd'};">${it.name}</span> <span style="color:#9e9e9e;font-size:11px;">${it.desc || itemBonusText(it)}</span></span><span><b style="color:#FFE082;">${price}G</b> <button class="dlgBtn sm" data-buy="${i}" ${afford ? '' : 'disabled style="opacity:.4;cursor:default;"'}>구매</button></span></div>`;
  }).join('');
  const isEquipped = (it) => Object.values(player.equipped).some(eq => eq === it);
  const sellRows = player.bag.map((it, i) => {
    if (!it || isEquipped(it)) return '';
    const sell = Math.max(1, Math.round((it.sell ?? Math.round((it.value || 0) / 2)) * (isMerch ? 1.5 : 1)));
    return `<div class="shopRow"><span><span style="color:${it.css || '#d8cdb8'};">${it.name}</span> ${it.slot ? `<span style="color:#9e9e9e;font-size:11px;">내구도 ${it.dur}/${it.maxDur}</span>` : ''}</span><span>${sell}G <button class="dlgBtn sm" data-sell="${i}">판매</button></span></div>`;
  }).join('');
  if (isMerch) shopNote = `<div style="color:#81C784;font-size:11px;margin-bottom:6px;">💰 상인 혜택: 구매 20% 할인 · 판매 +50% · 판매 시 경험치 획득!</div>`;
  let repairHtml = '';
  if (shop.repair) {
    const items = [...Object.values(player.equipped).filter(Boolean), ...player.bag.filter(it => it && it.slot)];
    let total = 0;
    const rows = items.map((it, idx) => {
      const need = it.maxDur - it.dur;
      if (need <= 0) return '';
      const cost = need * 2;
      total += cost;
      const key = (it.slot || 'x') + '_' + idx;
      return `<div class="shopRow"><span><span style="color:${it.css};">${it.name}</span> <span style="color:${it.dur === 0 ? '#ff5252' : '#9e9e9e'};font-size:11px;">${it.dur}/${it.maxDur}</span></span><span>${cost}G <button class="dlgBtn sm" data-repair-key="${key}">수리</button></span></div>`;
    }).join('');
    repairHtml = `<h4 style="color:#FFD54F;margin:12px 0 4px;">🔧 장비 수리 — 2G/포인트</h4>${rows || '<div style="color:#66BB6A;">모든 장비가 정상입니다.</div>'}
      ${total > 0 ? `<div style="text-align:right;margin-top:6px;"><button class="dlgBtn" data-repair-all="1">전체 수리 (${total}G)</button></div>` : ''}`;
  }
  openModal(`🏪 ${shop.name} — 소지금 ${player.gold}G`, `
    ${shopNote}
    <h4 style="color:#FFD54F;margin:0 0 4px;">🛒 구매</h4>${buyRows}
    <h4 style="color:#FFD54F;margin:12px 0 4px;">💰 판매</h4>${sellRows || '<div style="color:#666;">팔 수 있는 물건이 없습니다</div>'}
    ${repairHtml}`);
  const refresh = () => { closeModal(); openShop(shopId); renderSidebar(); renderSkillbar(); };
  qmBody.querySelectorAll('[data-buy]').forEach(btn => btn.addEventListener('click', () => {
    const it = shop.stock()[+btn.dataset.buy];
    const price = Math.max(1, Math.round(it.price * (player.cls === 'merchant' ? 0.8 : 1)));
    if (player.gold < price) { toast('골드가 부족합니다'); return; }
    const slot = player.bag.indexOf(null);
    if (slot < 0) { toast('가방이 가득 찼습니다'); return; }
    player.gold -= price;
    player.bag[slot] = { ...it };
    systemMsg(`구매: ${it.name} (−${price}G)`);
    refresh();
  }));
  qmBody.querySelectorAll('[data-sell]').forEach(btn => btn.addEventListener('click', () => {
    const i = +btn.dataset.sell;
    const it = player.bag[i];
    if (!it || isEquipped(it)) return;
    const sell = Math.max(1, Math.round((it.sell ?? Math.round((it.value || 0) / 2)) * (player.cls === 'merchant' ? 1.5 : 1)));
    player.bag[i] = null;
    player.gold += sell;
    systemMsg(`판매: ${it.name} (+${sell}G)`);
    if (player.cls === 'merchant') gainXp(Math.max(1, Math.round(sell * 0.8))); // 상인: 판매 경험치
    refresh();
  }));
  qmBody.querySelectorAll('[data-repair-key]').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.repairKey;
    const all = [...Object.values(player.equipped).filter(Boolean), ...player.bag.filter(it => it && it.slot)];
    const idx = +key.split('_')[1];
    const it = all[idx];
    if (!it) return;
    const cost = (it.maxDur - it.dur) * 2;
    if (player.gold < cost) { toast('골드가 부족합니다'); return; }
    player.gold -= cost;
    it.dur = it.maxDur;
    systemMsg(`수리 완료: ${it.name} (${cost}G)`);
    refreshEquipLook();
    refresh();
  }));
  qmBody.querySelectorAll('[data-repair-all]').forEach(btn => btn.addEventListener('click', () => {
    const all = [...Object.values(player.equipped).filter(Boolean), ...player.bag.filter(it => it && it.slot)];
    let total = 0;
    all.forEach(it => { const need = it.maxDur - it.dur; if (need > 0) { total += need * 2; it.dur = it.maxDur; } });
    if (total <= 0) return;
    if (player.gold < total) { toast('골드가 부족합니다'); return; }
    player.gold -= total;
    systemMsg(`전체 수리 완료 (${total}G)`);
    refreshEquipLook();
    refresh();
  }));
}

function openRewardModal(q) {
  openModal('✔ 퀘스트 완료 — ' + q.title, `
    <p style="color:#d8cdb8;">"${q.outro}"</p>
    <div class="dqReward">보수: <b style="color:#FFE082;">${q.rewardGold}G</b>${q.rewardItem ? ` + <b style="color:#FFE082;">${ITEM_BY_ID[q.rewardItem].name}</b>` : ''}</div>
    <div style="text-align:center;margin-top:12px;"><button class="dlgBtn" id="qmRewardBtn">보상 받기</button></div>`);
  document.getElementById('qmRewardBtn').addEventListener('click', () => {
    applyReward(q);
    closeModal();
    renderSidebar();
  });
}

function openQuestDetail(q) {
  const giver = NPC_BY_ID[q.npc];
  const goalText = q.type === 'kill' ? `${q.target} ${q.goal}마리 사냥` : q.type === 'collect' ? `${q.target} ${q.goal}개 수집` : `레벨 ${q.goal} 달성`;
  const status = q.state === 'offered' ? '미수락 (NPC에게 수락)'
    : q.state === 'active' ? `진행 중 (${q.count}/${q.goal})`
    : q.state === 'completed' ? '<span style="color:#FFD54F;">완료 가능 — 의뢰인에게 보고!</span>'
    : '<span style="color:#66BB6A;">완료</span>';
  openModal(`📜 ${q.title}`, `
    <p style="color:#d8cdb8;">"${q.intro}"</p>
    <div class="dqReward">의뢰인: ${giver.name} (${giver.role})</div>
    <div class="dqReward">목표: ${goalText} · 현재: ${q.count}/${q.goal}</div>
    <div class="dqReward">보수: ${q.rewardGold}G${q.rewardItem ? ` + ${ITEM_BY_ID[q.rewardItem].name}` : ''}</div>
    <div class="dqReward">상태: ${status}</div>
    ${q.state === 'completed' ? `<div style="color:#FFD54F;margin-top:8px;">→ ${giver.name}에게 E키로 대화하고 [퀘스트 완료]를 누르면 보상을 받습니다.</div>` : ''}
    ${q.state === 'active' ? `<div style="color:#bbb;margin-top:8px;">→ 목표 달성 후 의뢰인에게 보고하면 완료됩니다.</div>` : ''}`);
}

function openMainGuide() {
  const mq = currentMain();
  const chapters = mainChain.map((q, i) => {
    const mark = q.state === 'done' ? '✔' : (i === mainIndex ? '▶' : '·');
    const st = q.state === 'done' ? '완료' : q.state === 'completed' ? '보고 가능!' : i === mainIndex ? (q.state === 'active' ? `진행 ${q.count}/${q.goal}` : '수락 필요') : '잠김';
    const color = q.state === 'done' ? '#66BB6A' : i === mainIndex ? '#FFE082' : '#777';
    return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #3a2f20;color:${color};"><span>${mark} ${q.title}</span><span>${st}</span></div>`;
  }).join('');
  let current;
  if (mq) {
    const giver = NPC_BY_ID[mq.npc];
    current = `<div class="dlgCard main">
      <div class="dqTitle">⭐ 현재 챕터: ${mq.title}</div>
      <div class="dqIntro">"${mq.state === 'offered' ? mq.intro : '의뢰를 진행 중입니다.'}"</div>
      <div class="dqReward">의뢰인: ${giver.name} (${giver.role}) · 위치: 마을 ${mq.npc === 'giovanni' || mq.npc === 'ugo' ? '북쪽 팔라초' : mq.npc === 'brunelleschi' ? '동쪽 대성당 공사장' : mq.npc === 'lucrezia' ? '중앙 광장' : '각 건물 앞'}</div>
      <div class="dqReward">목표: ${mq.type === 'level' ? `레벨 ${mq.goal} 달성` : `${mq.target} ${mq.goal} 마리`} (${mq.count}/${mq.goal}) · 보수: ${mq.rewardGold}G${mq.rewardItem ? ` + ${ITEM_BY_ID[mq.rewardItem].name}` : ''}</div>
      ${mq.state === 'completed' ? '<div style="color:#FFD54F;margin-top:6px;">✔ 목표 달성! 의뢰인에게 보고하면 다음 챕터가 열립니다.</div>' : ''}
    </div>`;
  } else {
    current = '<div class="dlgCard done"><div class="dqTitle">✔ 모든 챕터 완료</div><div class="dqIntro">피렌체의 아침이 밝았습니다.</div></div>';
  }
  openModal('⭐ 메인 스토리 — 피렌체의 아침', `
    ${current}
    <h4 style="color:#FFD54F;margin:14px 0 4px;">챕터 목록</h4>${chapters}
    <div style="background:rgba(255,213,79,.07);border:1px solid #5a4a30;border-radius:8px;padding:10px 12px;margin-top:12px;color:#d8cdb8;">
      <b style="color:#FFD54F;">진행 방법</b><br>
      ① 사이드바 상단의 의뢰인 이름 확인 → 그에게 가서 <b>E키 대화</b><br>
      ② ⭐ 스토리 카드에서 <b>수락</b> → ③ 목표 달성 (사냥 / 수집 / 레벨)<br>
      ④ 다시 의뢰인에게 가서 <b>[보고하기]</b> → 보상 수령 & 다음 챕터 해금<br>
      <span style="color:#9e9e9e;">한 챕터가 끝나야 다음 챕터가 열립니다. 사이드 의뢰는 자유롭게 병행 가능.</span>
    </div>`);
}

// --- 경험치/레벨업 ---
function gainXp(n) {
  if (player.lv >= MAX_LEVEL) return;
  player.xp += n;
  while (player.lv < MAX_LEVEL && player.xp >= xpNeeded(player.lv)) {
    player.xp -= xpNeeded(player.lv);
    player.lv += 1;
    const d = derived();
    player.hp = d.maxHp; player.mp = d.maxMp;
    addRingFx(playerState.x, playerParts.group.position.y, playerState.z, 0xFFD54F, 5, 0.7);
    toast(`LEVEL UP!  Lv.${player.lv}`);
    const learnable = learnableSkills(player.cls, player.lv, player.learned.map(x => x.name));
    if (learnable.length) systemMsg(`✨ 스킬 배움 가능: ${learnable.map(x => x.name).join(', ')} — 서쪽 신전(지아노티)에서 재료와 함께 배우세요`);
    sendMeta(player.cls, player.lv, player.gender);
    const reportable = quest.checkLevel(player.lv);
    notifyReportable(reportable);
    trackMainLevel(player.lv);
  }
  renderSidebar();
  renderSkillbar();
  renderStatusBars();
}

// --- 장비 착용/해제 ---
function recalcAndHealClamp() {
  const d = derived();
  player.hp = Math.min(player.hp, d.maxHp);
  player.mp = Math.min(player.mp, d.maxMp);
}
function refreshEquipLook() {
  applyEquipVisuals(playerParts, player.equipped);
  rebuildGearLayer();
}
function rebuildGearLayer() {
  if (!playerParts || !playerParts.gearLayer) return;
  const layer = playerParts.gearLayer;
  layer.clear();
  for (const [slot, item] of Object.entries(player.equipped)) {
    if (!item) continue;
    for (const mesh of buildGear(slot, item)) layer.add(mesh);
  }
}
function bagClick(i) {
  const it = player.bag[i];
  if (!it) return;
  if (it.usable) {
    const d = derived();
    if (it.usable === 'hp') {
      if (player.hp >= d.maxHp) { systemMsg('HP가 이미 가득합니다.'); return; }
      player.hp = Math.min(d.maxHp, player.hp + d.maxHp * 0.5);
      toast(`HP 물약 사용 — +${Math.round(d.maxHp * 0.5)}`);
    } else if (it.usable === 'mp') {
      if (player.mp >= d.maxMp) { systemMsg('MP가 이미 가득합니다.'); return; }
      player.mp = Math.min(d.maxMp, player.mp + d.maxMp * 0.5);
      toast(`MP 물약 사용 — +${Math.round(d.maxMp * 0.5)}`);
    }
    player.bag[i] = null;
    renderSidebar(); renderStatusBars();
    return;
  }
  if (it.misc) { systemMsg(`${it.name} — 상점에서 판매하거나 의뢰에 쓰입니다.`); return; }
  const old = player.equipped[it.slot];
  player.equipped[it.slot] = it;
  player.bag[i] = old || null;
  recalcAndHealClamp();
  refreshEquipLook();
  renderSidebar();
}
function unequip(slot) {
  const it = player.equipped[slot];
  if (!it) return;
  const free = player.bag.indexOf(null);
  if (free < 0) { systemMsg('가방이 가득 찼습니다.'); return; }
  player.bag[free] = it;
  player.equipped[slot] = null;
  recalcAndHealClamp();
  refreshEquipLook();
  renderSidebar();
}

// --- 원격 플레이어 ---
const remotes = new Map();
function remoteColor(clsKey) { return (CLASSES[clsKey] && CLASSES[clsKey].color) || 0x4CAF50; }
function angleLerp(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
// 스킬 이름 → 정의 인덱스 (타인 이펙트 재생용)
const SKILL_BY_NAME = new Map();
for (const c of Object.values(CLASSES)) c.skills.forEach(s => SKILL_BY_NAME.set(s.name, s));

// --- 멀티플레이어 시작 ---
initMultiplayer({
  onPeerJoin(id, cls, lv, g, name) {
    if (remotes.has(id)) return;
    const ch = createCharacter(remoteColor(cls), g === 'f' ? 'f' : 'm');
    ch.baseColor = remoteColor(cls);
    const label = makeNameSprite(name || id.slice(0, 4), cls);
    ch.group.add(label);
    ch.group.position.set((Math.random() - 0.5) * 20, 0, (Math.random() - 0.5) * 20);
    scene.add(ch.group);
    remotes.set(id, { ...ch, label, name: name || id.slice(0, 4), cls: cls || null, gender: g === 'f' ? 'f' : 'm', lv: lv || 1, tx: ch.group.position.x, tz: ch.group.position.z, ry: 0 });
  },
  onPeerMove(id, x, z, ry) {
    const r = remotes.get(id);
    if (!r) return;
    r.tx = Math.max(-WORLD_HALF_SIZE, Math.min(WORLD_HALF_SIZE, x));
    r.tz = Math.max(-WORLD_HALF_SIZE, Math.min(WORLD_HALF_SIZE, z));
    r.ry = ry;
  },
  onPeerMeta(id, cls, lv, g, name) {
    const r = remotes.get(id);
    if (!r) return;
    const needRebuild = (cls && cls !== r.cls) || (g && g !== r.gender);
    const pos = r.group.position.clone();
    if (needRebuild) {
      scene.remove(r.group);
      r.cls = cls || r.cls;
      r.gender = (g === 'f' || g === 'm') ? g : r.gender;
      const ch = createCharacter(remoteColor(r.cls), r.gender);
      ch.baseColor = remoteColor(r.cls);
      ch.group.position.copy(pos);
      if (r.label) ch.group.add(r.label);
      scene.add(ch.group);
      Object.assign(r, ch, { group: ch.group });
    }
    if (name && name !== r.name) {
      r.name = name;
      if (r.label) { r.group.remove(r.label); r.label = makeNameSprite(name, r.cls); r.group.add(r.label); }
    }
    r.lv = lv;
  },
  onPeerLeave(id) {
    const r = remotes.get(id);
    if (r) { scene.remove(r.group); remotes.delete(id); }
  },
  onPeerFx(id, skillName, x, z) {
    const s = SKILL_BY_NAME.get(skillName);
    const color = s ? s.color : 0xFFD54F;
    const radius = s && s.radius ? s.radius : 4;
    addRingFx(x, getTerrainHeight(x, z), z, color, radius, 0.45);
  },
  onFull() { toast('서버 정원 초과 (30/30)'); },
});

// --- 입력 ---
const keys = {};
const chatInput = document.getElementById('chatInput');
function isTyping() {
  const el = document.activeElement;
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
}

// --- NPC 대화 (M2) ---
let dialogueOpen = false;
let dialogueNpc = null;
let nearNpc = null;
const dlgBox = document.getElementById('dialogueBox');
const dlgName = document.getElementById('dlgName');
const dlgText = document.getElementById('dlgText');
const dlgQuest = document.getElementById('dlgQuest');
const interactPrompt = document.getElementById('interactPrompt');
function inputLocked() { return isTyping() || dialogueOpen; }

function openDialogue(npcDef) {
  dialogueOpen = true;
  dialogueNpc = npcDef;
  dlgName.textContent = `${npcDef.emblem} ${npcDef.name} — ${npcDef.role}`;
  const dlgPortrait = document.getElementById('dlgPortrait');
  if (dlgPortrait) {
    dlgPortrait.style.display = 'block';
    dlgPortrait.onerror = () => { dlgPortrait.style.display = 'none'; };
    dlgPortrait.src = `/portraits/${npcDef.id}.png`;
  }
  dlgText.textContent = `${npcDef.greeting} "${npcDef.lines[Math.floor(Math.random() * npcDef.lines.length)]}"`;
  // 신전: 스킬 배움 (재료 + 골드) + 전체 로드맵 + 미리보기
  if (npcDef.id === 'giannoti') {
    const learnedNames = player.learned.map(x => x.name);
    const learnable = learnableSkills(player.cls, player.lv, learnedNames);
    const counts = bagMiscCounts();
    const roadmap = CLASSES[player.cls].skills.map(sk => {
      const cost = learnCostFor(sk.lv);
      const have = counts[cost.item] || 0;
      const canLearn = player.gold >= cost.gold && have >= cost.count;
      let badge, row = '';
      if (learnedNames.includes(sk.name)) {
        badge = '<span style="color:#66BB6A;">✔ 습득</span>';
        row = `<button class="dlgBtn sm" data-preview="${sk.name}">모션 보기</button>`;
      } else if (sk.lv > player.lv) {
        badge = `<span style="color:#666;">잠김 Lv.${sk.lv}</span> <span style="color:#888;font-size:10px;">준비물: ${cost.item}×${cost.count} + ${cost.gold}G</span>`;
      } else {
        badge = `<span style="color:${canLearn ? '#FFD54F' : '#ef9a9a'};">배움 가능 (${have}/${cost.count}·${cost.gold}G)</span>`;
        row = `<button class="dlgBtn sm" data-learn="${sk.name}" ${canLearn ? '' : 'disabled style="opacity:.4;"'}>배우기</button>
               <button class="dlgBtn sm" data-preview="${sk.name}">모션 보기</button>`;
      }
      return `<div class="shopRow"><span><b style="color:#FFD54F;">${sk.name}</b> <span style="color:#9e9e9e;font-size:11px;">Lv.${sk.lv} · ${sk.type}</span></span><span>${badge} ${row}</span></div>`;
    }).join('');
    dlgQuest.innerHTML = `<div class="dlgCard main"><div class="dqTitle">📖 스킬의 신전</div>
      <div class="dqIntro">"${npcDef.greeting}" 스킬은 레벨이 닿아야 배울 수 있고, 재료+골드가 필요하네. [모션 보기]를 누르면 직접 보여주지.</div></div>
      <div class="dlgCard"><div class="dqTitle">${CLASSES[player.cls].name} 스킬 로드맵 (${player.learned.length}/20)</div></div>${roadmap}`;
    dlgQuest.querySelectorAll('[data-learn]').forEach(btn => btn.addEventListener('click', () => {
      const skillName = btn.dataset.learn;
      const sk = CLASSES[player.cls].skills.find(x => x.name === skillName);
      const cost = learnCostFor(sk.lv);
      const have = bagMiscCounts()[cost.item] || 0;
      if (player.gold < cost.gold || have < cost.count) { toast('재료/골드가 부족합니다'); return; }
      player.gold -= cost.gold;
      removeMisc(cost.item, cost.count);
      player.learned.push(sk);
      const free = player.bindings.findIndex(b => !b);
      if (free >= 0) player.bindings[free] = sk.name;
      systemMsg(`✨ 스킬 습득: [${sk.name}] — K 스킬북에서 드래그해 단축키에 배치하세요`);
      renderSkillbar(); renderSidebar();
      openDialogue(npcDef);
    }));
    dlgQuest.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click', () => {
      const sk = CLASSES[player.cls].skills.find(x => x.name === btn.dataset.preview);
      if (sk) previewSkill(sk);
    }));
    dlgBox.style.display = 'block';
    return;
  }
  // 메인 스토리 카드 (현재 챕터의 의뢰인이면 스토리 대사 + 수락)
  let mainHtml = '';
  const mq = currentMain();
  if (mq) {
    if (mq.npc === npcDef.id) {
      if (mq.state === 'offered') {
        const rewardText = `${mq.rewardGold}G${mq.rewardItem ? ` + ${ITEM_BY_ID[mq.rewardItem].name}` : ''}`;
        mainHtml = `<div class="dlgCard main">
          <div class="dqTitle">⭐ 메인 스토리 — ${mq.title}</div>
          <div class="dqIntro">"${mq.intro}"</div>
          <div class="dqReward">보수: ${rewardText} · 목표: ${mq.type === 'level' ? `레벨 ${mq.goal} 달성` : `${mq.target} ${mq.goal}마리`}</div>
          <button class="dlgBtn" data-main-accept="1">수락</button>
        </div>`;
      } else if (mq.state === 'active') {
        mainHtml = `<div class="dlgCard"><div class="dqTitle">⭐ ${mq.title} <span style="color:#FFD54F;">(${mq.count}/${mq.goal})</span></div><div class="dqIntro">아직이군. 목표를 채우고 돌아오게.</div></div>`;
      } else if (mq.state === 'completed') {
        mainHtml = `<div class="dlgCard main">
          <div class="dqTitle">⭐ ${mq.title} — 보고를 기다린다</div>
          <button class="dlgBtn" data-main-turnin="1">보고하기 (완료)</button>
        </div>`;
      }
    } else if (mq.state === 'offered') {
      mainHtml = `<div class="dlgCard"><div class="dqTitle">⭐ 메인 스토리</div><div class="dqIntro">"${NPC_BY_ID[mq.npc].name}를 찾아가 보세요. 중요한 이야기가 있다고 하던데."</div></div>`;
    }
  }
  // 사이드 의뢰 카드
  const myQuests = quest.quests.filter(q => q.npc === npcDef.id);
  const sideHtml = myQuests.map(q => {
    if (q.state === 'offered') {
      const rewardText = `${q.rewardGold}G${q.rewardItem ? ` + ${ITEM_BY_ID[q.rewardItem].name}` : ''}`;
      return `<div class="dlgCard">
        <div class="dqTitle">📜 ${q.title}</div>
        <div class="dqIntro">"${q.intro}"</div>
        <div class="dqReward">보수: ${rewardText} · 목표: ${q.type === 'level' ? `레벨 ${q.goal}` : `${q.target} ${q.goal}개`}</div>
        <button class="dlgBtn" data-accept="${q.id}">의뢰 수락</button>
      </div>`;
    } else if (q.state === 'active') {
      return `<div class="dlgCard"><div class="dqTitle">⏳ ${q.title} <span style="color:#FFD54F;">(${q.count}/${q.goal})</span></div></div>`;
    } else if (q.state === 'completed') {
      return `<div class="dlgCard">
        <div class="dqTitle">✔ ${q.title} — 완료 가능</div>
        <div class="dqIntro">"다 해오셨네요! 보수를 받아가세요."</div>
        <button class="dlgBtn" data-turnin="${q.id}">퀘스트 완료</button>
      </div>`;
    } else if (q.state === 'done') {
      return `<div class="dlgCard done"><div class="dqTitle">✔ ${q.title}</div><div class="dqIntro">"${q.outro}"</div></div>`;
    }
    return '';
  }).join('');
  const shopBtn = SHOPS[npcDef.id]
    ? `<div class="dlgCard"><button class="dlgBtn" data-shop="1">🏪 ${SHOPS[npcDef.id].name} — 물건 사고팔기${SHOPS[npcDef.id].repair ? ' · 수리' : ''}</button></div>`
    : '';
  dlgQuest.innerHTML = mainHtml + sideHtml + shopBtn;
  dlgQuest.querySelectorAll('[data-shop]').forEach(btn => {
    btn.addEventListener('click', () => openShop(npcDef.id));
  });
  dlgQuest.querySelectorAll('[data-accept]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = quest.accept(btn.dataset.accept);
      if (q) {
        quest.updateCollect(bagMiscCounts()); // 수락 시점 보유 수량 즉시 반영
        systemMsg(`의뢰 수락: ${q.title} — 퀘스트 추적 시작`);
        renderSidebar();
        toast(`📜 ${q.title}`);
      }
      openDialogue(npcDef);
    });
  });
  dlgQuest.querySelectorAll('[data-turnin]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = quest.turnIn(btn.dataset.turnin);
      if (q) openRewardModal(q);
      openDialogue(npcDef);
    });
  });
  dlgQuest.querySelectorAll('[data-main-accept]').forEach(btn => {
    btn.addEventListener('click', () => {
      acceptMain();
      openDialogue(npcDef);
    });
  });
  dlgQuest.querySelectorAll('[data-main-turnin]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = turnInMain();
      if (q) openRewardModal(q);
      openDialogue(npcDef);
    });
  });
  dlgBox.style.display = 'block';
}
function closeDialogue() {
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
}
document.getElementById('dlgClose').addEventListener('click', closeDialogue);

window.addEventListener('keydown', e => {
  if (e.code === 'Escape') {
    if (questModal.style.display === 'flex') { closeModal(); return; }
    if (sbPanel.style.display === 'block') { sbPanel.style.display = 'none'; return; }
    if (dialogueOpen) { closeDialogue(); return; }
  }
  if (e.code === 'Tab') {
    e.preventDefault();
    if (document.activeElement === chatInput) chatInput.blur();
    else chatInput.focus();
    return;
  }
  if (e.code === 'KeyC' && !isTyping() && player.cls && player.learned.length > 8) {
    player.skillPage = (player.skillPage + 1) % Math.max(1, Math.ceil(player.learned.length / 8));
    renderSkillbar();
    toast(`스킬 페이지 ${player.skillPage + 1}`);
    return;
  }
  if (e.code === 'KeyK' && !isTyping() && player.cls) {
    toggleSkillbook();
    return;
  }
  if (e.code === 'KeyE' && !isTyping() && player.cls) {
    if (dialogueOpen) closeDialogue();
    else {
      // 프레임 상태와 무관하게 즉시 근접 판정 (백그라운드 스로틀 대비)
      let found = null;
      for (const n of npcMeshes) {
        if (Math.hypot(n.group.position.x - playerState.x, n.group.position.z - playerState.z) < 3.6) { found = n.def; break; }
      }
      if (found) openDialogue(found);
    }
    return;
  }
  if (inputLocked()) return;
  keys[e.code] = true;
  if (e.code === 'Digit9') { useQuickPotion('hp'); return; }
  if (e.code === 'Digit0') { useQuickPotion('mp'); return; }
  if (/^Digit[1-8]$/.test(e.code)) {
    tryCastSkill(+e.code.slice(5) - 1);
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
function useQuickPotion(kind) {
  if (!player.cls || player.dead) return;
  const idx = player.bag.findIndex(b => b && b.usable === kind);
  if (idx < 0) { toast(kind === 'hp' ? 'HP 물약이 없습니다 (물약상점 구매)' : 'MP 물약이 없습니다'); return; }
  bagClick(idx);
}

// --- 전투: 기본 공격 + 스킬 ---
const playerState = { x: 0, z: 0, speed: 11 };
let playerParts = null;
let sword = null;
let basicCdUntil = 0;
let castDir = new THREE.Vector3(0, 0, -1);
function currentDir() {
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  dir.y = 0; dir.normalize();
  return dir;
}
function castDirAndSend() {
  castDir = currentDir();
  return castDir;
}
window.addEventListener('keydown', e => {
  if (e.code !== 'Space' || inputLocked() || !player.cls) return;
  e.preventDefault();
  basicAttack();
});
// 직업별 기본 공격 (M2: 전사·도적은 무기 휘두르기, 마법사·성직자는 투사체)
const BASIC_ATTACKS = {
  warrior: { kind: 'melee', range: 3.8, arc: Math.PI * 0.55, power: 1.0, cd: 600, color: 0xE0E0E0 },
  rogue:   { kind: 'melee', range: 3.3, arc: Math.PI * 0.38, power: 0.85, cd: 430, color: 0xCE93D8 },
  mage:    { kind: 'lightning', range: 14, power: 0.95, cd: 700, color: 0x9FE8FF },
  priest:  { kind: 'holy', range: 11, power: 0.9, cd: 700, color: 0xFFE28A },
  merchant: { kind: 'projectile', speed: 46, power: 0.85, cd: 650, color: 0xFFD54F },
};
function basicAttack() {
  const now = performance.now();
  const d = derived();
  const atk = BASIC_ATTACKS[player.cls];
  const cd = atk.cd * d.cdMult * (1 - buffSum('cdPct') / 100);
  if (now < basicCdUntil) return;
  basicCdUntil = now + cd;
  attackMotion.t = 1;
  const dir = castDirAndSend();
  const y = playerParts.group.position.y;
  if (atk.kind === 'melee') {
    // 무기 휘두르기: 전방 부채꼴 참격
    addArcFx(playerState.x, y, playerState.z, Math.atan2(dir.x, dir.z), atk.arc, atk.color);
    for (const m of monsters.slice()) {
      const dx = m.position.x - playerState.x, dz = m.position.z - playerState.z;
      const dist = Math.hypot(dx, dz);
      if (dist > atk.range + (m.userData.def.scale - 1) * 1.5) continue;
      const ang = Math.atan2(dx, dz);
      let diff = (ang - Math.atan2(dir.x, dir.z)) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= atk.arc / 2) damageMonster(m, totalAtk() * atk.power);
    }
  } else if (atk.kind === 'lightning') {
    // 번개 대시: 시선 방향 히트스캔, 몬스터에 스냅
    let target = new THREE.Vector3(playerState.x + dir.x * atk.range, y + 1.1, playerState.z + dir.z * atk.range);
    let bestM = (player.inspect && monsters.includes(player.inspect) && Math.hypot(player.inspect.position.x - playerState.x, player.inspect.position.z - playerState.z) <= atk.range + 2) ? player.inspect : null;
    let bestD = bestM ? 0 : Infinity;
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
    let bestM = (player.inspect && monsters.includes(player.inspect) && Math.hypot(player.inspect.position.x - playerState.x, player.inspect.position.z - playerState.z) <= atk.range + 2) ? player.inspect : null;
    let bestD = bestM ? 0 : Infinity;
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
}
function tryCastSkill(idx) {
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

  if (s.type !== 'projectile') playSkillFx(s, playerState.x, y, playerState.z, dir, false, tgt);
  // projectile은 아래에서 실제 발사체가 곧 이펙트 (잔상 트레일 포함)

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

// --- 몬스터 사망 처리는 damageMonster/killMonster가 담당. 접촉 피해/부활 ---
function hurtPlayer(raw) {
  if (player.dead || performance.now() < player.invulnUntil) return;
  const dmg = Math.max(1, Math.round(raw * (1 - dmgRedPct() / 100)));
  player.hp -= dmg;
  player.lastCombatAt = Date.now();
  // 장비 내구도: 피격 시 착용 장비 전체 -1 (TRD §5-4)
  const broke = [];
  for (const it of Object.values(player.equipped)) {
    if (!it || typeof it.dur !== 'number' || it.dur <= 0) continue;
    it.dur -= 1;
    if (it.dur === 0) broke.push(it.name);
  }
  if (broke.length) {
    systemMsg(`⚠ 장비 파손: ${broke.join(', ')} — 보너스가 사라졌습니다! 대장간(토르발드)에서 수리하세요`);
    player.hp = Math.min(player.hp, derived().maxHp);
    renderSidebar();
  }
  if (player.hp <= 0) {
    player.dead = true;
    player.hp = 0;
    systemMsg('쓰러졌습니다... 마을에서 부활합니다.');
    setTimeout(() => {
      const d = derived();
      player.dead = false;
      player.hp = d.maxHp; player.mp = d.maxMp;
      playerState.x = 0; playerState.z = 0;
      player.invulnUntil = performance.now() + 2500;
      systemMsg('마을에서 부활했습니다. (3초 무적)');
    }, 2000);
  }
  renderStatusBars();
}

// --- HUD/미니맵 ---
function mapX(x) { return 80 + (x / WORLD_HALF_SIZE) * 70; }
function mapZ(z) { return 80 + (z / WORLD_HALF_SIZE) * 70; }
function drawMinimap() {
  minimapCtx.fillStyle = '#000'; minimapCtx.fillRect(0, 0, 160, 160);
  minimapCtx.fillStyle = '#4CAF50'; minimapCtx.fillRect(10, 10, 140, 140);
  minimapCtx.fillStyle = '#42A5F5';
  minimapCtx.beginPath();
  minimapCtx.arc(mapX(SUMMER_WATER_CENTER.x), mapZ(SUMMER_WATER_CENTER.z), SUMMER_WATER_RADIUS / WORLD_HALF_SIZE * 70, 0, Math.PI * 2);
  minimapCtx.fill();
  minimapCtx.fillStyle = '#26C6DA';
  remotes.forEach(r => minimapCtx.fillRect(mapX(r.group.position.x) - 1, mapZ(r.group.position.z) - 1, 3, 3));
  minimapCtx.fillStyle = '#F44336';
  monsters.forEach(m => minimapCtx.fillRect(mapX(m.position.x) - 1, mapZ(m.position.z) - 1, 3, 3));
  minimapCtx.fillStyle = '#FFEB3B';
  minimapCtx.beginPath(); minimapCtx.arc(mapX(playerState.x), mapZ(playerState.z), 4, 0, Math.PI * 2); minimapCtx.fill();
}

// --- 직업 선택 → 게임 시작 ---
const picked = await pickClass();
player.cls = picked.cls;
player.gender = picked.gender;
player.name = picked.name;
const clsDef = CLASSES[picked.cls];
playerParts = createCharacter(clsDef.color, picked.gender);
setName(player.name);
playerParts.baseColor = clsDef.color;
addFace(playerParts.head);
playerParts.gearLayer = new THREE.Group();
playerParts.group.add(playerParts.gearLayer);
scene.add(playerParts.group);
sword = buildWeapon(clsDef.weapon);
playerParts.group.add(sword);
playerParts.staffOrb = clsDef.weapon === 'staff' ? sword.userData.orb : null;
const d0 = derived();
player.hp = d0.maxHp; player.mp = d0.maxMp;
document.getElementById('classSelect').style.display = 'none';
systemMsg(`피렌체, 1429년 — 당신은 코시모 디 조반니 데 메디치. (${clsDef.name}의 길)`);
systemMsg('⭐ 팔라초 메디치의 조반니(아버지)에게 말을 걸어 메인 스토리를 시작하세요 — 우측 ⭐ 메인 스토리 클릭하면 진행 방법이 나옵니다');
sendMeta(player.cls, player.lv, player.gender);
setName(player.name);
renderSidebar(); renderSkillbar(); renderStatusBars();
toast(`${clsDef.name} · ${picked.gender === 'f' ? '여성' : '남성'} 선택!`);

// 리사이즈 대응
window.addEventListener('resize', () => {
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
  if (isTyping() || dialogueOpen || e.target.closest('#sidebar') || e.target.closest('#chatbox') || e.target.closest('#skillbookPanel')) return;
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
}


// --- 메인 루프 ---
const clock = new THREE.Clock();
const walkCycle = { t: 0 };
const attackMotion = { t: 0 };
let posTimer = 0;
let contactTimer = 0;
let sentCls = player.cls, sentLv = player.lv, sentGender = player.gender;

(function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.1);
  controls.update();

  // 이동
  const spd = playerState.speed * derived().speedMult * (1 + buffSum('speedPct') / 100) * dt;
  let inputX = 0, inputZ = 0;
  if (!inputLocked() && !player.dead) {
    if (keys['KeyW']) inputZ += 1;
    if (keys['KeyS']) inputZ -= 1;
    if (keys['KeyA']) inputX -= 1;
    if (keys['KeyD']) inputX += 1;
  }
  const isMoving = inputX !== 0 || inputZ !== 0;
  if (isMoving) {
    const camDir = new THREE.Vector3(); camera.getWorldDirection(camDir);
    camDir.y = 0; camDir.normalize();
    const right = new THREE.Vector3().crossVectors(camDir, new THREE.Vector3(0, 1, 0)).normalize();
    const mx = right.x * inputX + camDir.x * inputZ, mz = right.z * inputX + camDir.z * inputZ;
    const len = Math.hypot(mx, mz);
    if (len > 0) { playerState.x += (mx / len) * spd; playerState.z += (mz / len) * spd; }
    playerParts.group.rotation.y = Math.atan2(mx, mz);
    walkCycle.t += dt * 10;
  } else {
    walkCycle.t *= 0.9;
  }
  attackMotion.t = Math.max(0, attackMotion.t - dt * 8);

  playerState.x = Math.max(-WORLD_HALF_SIZE + 10, Math.min(WORLD_HALF_SIZE - 10, playerState.x));
  playerState.z = Math.max(-WORLD_HALF_SIZE + 10, Math.min(WORLD_HALF_SIZE - 10, playerState.z));
  playerParts.group.position.x = playerState.x;
  playerParts.group.position.z = playerState.z;
  playerParts.group.position.y = getTerrainHeight(playerState.x, playerState.z);

  // 걷기/공격 모션
  const swing = Math.sin(walkCycle.t) * 0.5;
  playerParts.leftArm.rotation.x = swing;
  playerParts.rightArm.rotation.x = -swing;
  playerParts.leftLeg.rotation.x = -swing;
  playerParts.rightLeg.rotation.x = swing;
  // 무기 휘두르기 모션 (전사/도적은 큰 참격, 캐스터는 가벼운 손목 스냅)
  const meleeCls = player.cls === 'warrior' || player.cls === 'rogue';
  attackMotion.t = Math.max(0, attackMotion.t - dt * (meleeCls ? 3.2 : 8));
  const attackSwing = attackMotion.t * Math.PI * (meleeCls ? 1.4 : 0.5);
  if (sword) {
    sword.rotation.x = Math.PI * 0.1 + attackSwing + Math.sin(walkCycle.t) * 0.4;
    sword.rotation.z = meleeCls ? -attackSwing * 1.15 : 0;
  }
  playerParts.rightArm.rotation.x = -swing - attackSwing * (meleeCls ? 1.0 : 0.5);
  playerParts.leftArm.rotation.x = swing + (meleeCls ? attackSwing * 0.3 : 0);
  // 캐스터 모션 차별화: 마법사=지팡이 하늘로 끌어올려 찌르기 / 성직자=기도(양팔 대칭) / 상인=코인 토스 스냅
  if (attackMotion.t > 0) {
    if (player.cls === 'mage') {
      playerParts.rightArm.rotation.x = -2.2 * attackMotion.t;
      playerParts.leftArm.rotation.x = swing * 0.5;
      playerParts.group.rotation.z = Math.sin(attackMotion.t * Math.PI) * 0.06;
    } else if (player.cls === 'priest') {
      playerParts.rightArm.rotation.x = -1.8 * attackMotion.t;
      playerParts.leftArm.rotation.x = -1.8 * attackMotion.t;
    } else if (player.cls === 'merchant') {
      playerParts.rightArm.rotation.x = -0.7 * attackMotion.t;
      playerParts.rightArm.rotation.z = -0.6 * Math.sin(attackMotion.t * Math.PI);
    }
  } else {
    playerParts.group.rotation.z = 0;
  }
  if (playerParts.staffOrb) {
    const glow = attackMotion.t > 0 ? 1 : 0.45 + Math.sin(Date.now() * 0.004) * 0.15;
    playerParts.staffOrb.material.emissiveIntensity = 0.8 + glow * 1.6;
    playerParts.staffOrb.scale.setScalar(0.9 + glow * 0.35);
  }
  // 걷기 바운스 + 대기 호흡
  if (isMoving) playerParts.torso.position.y = 2 + Math.abs(Math.sin(walkCycle.t)) * 0.08;
  else playerParts.torso.position.y = 2 + Math.sin(Date.now() * 0.002) * 0.03;

  // 타겟 링 표시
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
  nearNpc = null;
  if (!dialogueOpen) {
    for (const n of npcMeshes) {
      if (Math.hypot(n.group.position.x - playerState.x, n.group.position.z - playerState.z) < 3.4) {
        nearNpc = n.def;
        break;
      }
    }
  }
  if (nearNpc && !dialogueOpen) {
    interactPrompt.textContent = `[E] ${nearNpc.name} 와 대화`;
    interactPrompt.style.display = 'block';
  } else {
    interactPrompt.style.display = 'none';
  }
  // 횃불 깜빡임
  if (decor.torchLights) {
    for (const t of decor.torchLights) {
      const f = Math.sin(Date.now() * 0.012 + t.seed * 7) * 0.5 + Math.sin(Date.now() * 0.03 + t.seed) * 0.3;
      t.light.intensity = 7 + f * 2.5;
      t.flame.scale.setScalar(0.9 + f * 0.18);
    }
  }
  // NPC 팔 스윙 (가까운 NPC만)
  for (const n of npcMeshes) {
    const d2 = Math.hypot(n.group.position.x - playerState.x, n.group.position.z - playerState.z);
    if (d2 < 60 && n.group.userData.arms) {
      const sw = Math.sin(Date.now() * 0.002 + n.def.pos.x) * 0.12;
      n.group.userData.arms[0].rotation.x = sw;
      n.group.userData.arms[1].rotation.x = -sw;
    }
  }
  // 시민 배회
  if (decor.villagers) {
    for (const v of decor.villagers) {
      const dx = v.target.x - v.group.position.x, dz = v.target.z - v.group.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.3) {
        v.group.position.x += (dx / dist) * v.speed * dt;
        v.group.position.z += (dz / dist) * v.speed * dt;
        v.group.rotation.y = Math.atan2(dx, dz);
      } else {
        v.timer -= dt;
        if (v.timer <= 0) {
          v.target = { x: v.home.x + (Math.random() - 0.5) * 9, z: v.home.z + (Math.random() - 0.5) * 9 };
          v.timer = 2 + Math.random() * 4;
        }
      }
      v.group.position.y = getTerrainHeight(v.group.position.x, v.group.position.z);
      if (v.group.userData.arms) {
        const sw2 = Math.sin(Date.now() * 0.004 + v.home.x) * 0.2;
        v.group.userData.arms[0].rotation.x = sw2;
        v.group.userData.arms[1].rotation.x = -sw2;
      }
    }
  }

  // 몬스터 AI + 접촉 피해
  contactTimer += dt;
  const canHurt = contactTimer >= 0.8;
  if (canHurt) contactTimer = 0;
  const nowMs = performance.now();
  monsters.forEach(m => {
    const dist = Math.hypot(m.position.x - playerState.x, m.position.z - playerState.z);
    const ud = m.userData;
    if (!ud.aggro && ud.def.sight > 0 && dist < ud.def.sight) ud.aggro = true;
    if (ud.aggro && dist > 4) {
      const ddx = playerState.x - m.position.x, ddz = playerState.z - m.position.z;
      const d = Math.hypot(ddx, ddz) || 1;
      m.position.x += (ddx / d) * ud.speed * dt;
      m.position.z += (ddz / d) * ud.speed * dt;
      m.rotation.y = Math.atan2(ddx, ddz);
    } else if (ud.aggro && dist <= 4) {
      const ddx = m.position.x - playerState.x, ddz = m.position.z - playerState.z;
      const d = Math.hypot(ddx, ddz) || 1;
      m.position.x += (ddx / d) * ud.speed * dt * 0.4;
      m.position.z += (ddz / d) * ud.speed * dt * 0.4;
      if (canHurt && !player.dead) hurtPlayer(ud.def.contact);
    }
    const gh = getTerrainHeight(m.position.x, m.position.z);
    if (ud.type === 'slime') {
      m.position.y = gh + Math.abs(Math.sin(Date.now() * 0.003 + m.position.x)) * 0.5;
      if (ud.bodyMesh) ud.bodyMesh.scale.y = 0.7 + Math.sin(Date.now() * 0.004 + m.position.z) * 0.15;
    } else if (ud.type === 'bat') {
      m.position.y = gh + 2.2 + Math.sin(Date.now() * 0.004 + m.position.x) * 0.4;
      if (ud.wings) { ud.wings[0].rotation.z = Math.sin(Date.now() * 0.02) * 0.6; ud.wings[1].rotation.z = -Math.sin(Date.now() * 0.02) * 0.6; }
    } else {
      m.position.y = gh;
    }
    // 피격 플래시 복원
    if (ud.hitFlashUntil && nowMs > ud.hitFlashUntil && ud.bodyMesh) {
      ud.bodyMesh.material.color.setHex(ud.def.color);
      ud.hitFlashUntil = 0;
    }
  });

  // 투사체
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    if (p.homing && monsters.includes(p.homing)) {
      const ddx = p.homing.position.x - p.mesh.position.x;
      const ddz = p.homing.position.z - p.mesh.position.z;
      const dd = Math.hypot(ddx, ddz) || 1;
      const wantX = (ddx / dd) * p.speed, wantZ = (ddz / dd) * p.speed;
      const k = Math.min(1, dt * 14);
      p.vx += (wantX - p.vx) * k;
      p.vz += (wantZ - p.vz) * k;
    }
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.z += p.vz * dt;
    p.life -= dt;
    // 잔상 (트레일)
    p.trail = (p.trail || 0) - dt;
    if (p.trail <= 0) {
      p.trail = 0.045;
      const t = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), new THREE.MeshBasicMaterial({ color: p.mesh.material.color.getHex(), transparent: true, opacity: 0.55 }));
      t.position.copy(p.mesh.position);
      scene.add(t);
      fxMeshes.push({ mesh: t, born: performance.now(), dur: 300, kind: 'trail' });
    }
    for (const m of monsters) {
      if (p.hitSet.has(m)) continue;
      if (Math.hypot(p.mesh.position.x - m.position.x, p.mesh.position.z - m.position.z) < 2.6 * (m.userData.def.scale || 1)) {
        p.hitSet.add(m);
        const { dmg, crit } = damageMonster(m, p.dmg);
        if (p.blast) {
          addRingFx(m.position.x, getTerrainHeight(m.position.x, m.position.z), m.position.z, p.mesh.material.color.getHex(), p.blast, 0.4);
          for (const m2 of monsters.slice()) {
            if (m2 === m || p.hitSet.has(m2)) continue;
            if (Math.hypot(m2.position.x - m.position.x, m2.position.z - m.position.z) <= p.blast) damageMonster(m2, p.dmg * 0.6);
          }
        }
        if (crit) toast(`치명타! ${dmg}`);
        if (!p.pierce) { p.life = 0; break; }
      }
    }
    if (p.life <= 0) { scene.remove(p.mesh); projectiles.splice(i, 1); }
  }

  // 원격 아바타 보간 + 내 위치/메타 전송
  remotes.forEach(r => {
    const k = Math.min(1, dt * 10);
    r.group.position.x += (r.tx - r.group.position.x) * k;
    r.group.position.z += (r.tz - r.group.position.z) * k;
    r.group.position.y = getTerrainHeight(r.group.position.x, r.group.position.z);
    r.group.rotation.y = angleLerp(r.group.rotation.y, r.ry, k);
    const sw = Math.sin(Date.now() * 0.01) * 0.3;
    r.leftArm.rotation.x = sw; r.rightArm.rotation.x = -sw;
  });
  posTimer -= dt;
  if (posTimer <= 0) {
    posTimer = 0.1;
    sendPosition(playerState.x, playerState.z, playerParts.group.rotation.y);
    if (sentCls !== player.cls || sentLv !== player.lv || sentGender !== player.gender) {
      sentCls = player.cls; sentLv = player.lv; sentGender = player.gender;
      sendMeta(player.cls, player.lv, player.gender);
    }
  }

  // 버프 만료/재생
  const nowD = Date.now();
  player.buffs = player.buffs.filter(b => b.until > nowD);
  const outOfCombat = nowD - player.lastCombatAt > 3000;
  if (outOfCombat && !player.dead) {
    const d = derived();
    if (player.hp < d.maxHp) player.hp = Math.min(d.maxHp, player.hp + 2 * dt + buffSum('regen') * dt);
    if (player.mp < d.maxMp) player.mp = Math.min(d.maxMp, player.mp + 3 * dt);
  }

  controls.target.set(playerState.x, playerParts.group.position.y + 2, playerState.z);
  hudEl.textContent = `위치: (${playerState.x.toFixed(0)}, ${playerState.z.toFixed(0)}) | 몬스터: ${monsters.length} | XP ${player.xp}/${xpNeeded(player.lv)} | WASD 이동 · Space 공격 · 1~0 스킬`;
  debugEl.textContent = `HP ${Math.max(0, Math.round(player.hp))}/${derived().maxHp} · MP ${Math.round(player.mp)}/${derived().maxMp} | FPS ${(1 / Math.max(dt, 0.001)).toFixed(0)}`;
  renderStatusBars();
  updateSkillbarCds();
  updateMobPlate();
  updateFx();
  drawMinimap();
  renderer.render(scene, camera);
})();

// 디버그 훅
window.__game = {
  player, playerState, playerParts, monsters, remotes, quest,
  scene, camera, projectiles, getTerrainHeight, gainXp, itemsDb: ITEMS_DB,
  renderSidebar, renderStatusBars, renderSkillbar,
};
