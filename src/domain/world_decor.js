// 중세풍 월드 데코 (M2) — 프로시저럴 캔버스 텍스처 기반
// 석재 기초 + 목골조 벽 + 초가/기와 지붕 건물, 우물, 횃불, 깃발, 울타리, 참나무/소나무, 바위, NPC
import * as THREE from 'three';

// --- 캔버스 텍스처 헬퍼 ---
function canvasTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  return t;
}

export function stoneTexture() {
  return canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#8a8a86'; ctx.fillRect(0, 0, s, s);
    const rows = 4;
    const h = s / rows;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * h;
      for (let x = -h; x < s; x += h * 1.6) {
        const shade = 120 + Math.random() * 40;
        ctx.fillStyle = `rgb(${shade},${shade - 4},${shade - 10})`;
        ctx.fillRect(x + off + 3, r * h + 3, h * 1.6 - 6, h - 6);
      }
    }
    ctx.strokeStyle = 'rgba(60,58,54,0.9)'; ctx.lineWidth = 3;
    for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * h); ctx.lineTo(s, r * h); ctx.stroke(); }
  }, 2);
}

export function timberWallTexture() {
  return canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(0, 0, s, s); // 석회 벽
    for (let i = 0; i < 260; i++) { // 얼룩
      ctx.fillStyle = `rgba(190,170,130,${Math.random() * 0.25})`;
      ctx.beginPath(); ctx.arc(Math.random() * s, Math.random() * s, 2 + Math.random() * 7, 0, 7); ctx.fill();
    }
    const beam = '#5d4037';
    ctx.fillStyle = beam;
    const w = 14; // 세로/가로 보
    [0, s - w].forEach(p => { ctx.fillRect(p, 0, w, s); ctx.fillRect(0, p, s, w); });
    ctx.fillRect(0, s * 0.5 - w / 2, s, w);
    ctx.fillRect(0, s * 0.25 - w / 4, s, w / 2);
    ctx.fillRect(0, s * 0.75 - w / 4, s, w / 2);
    ctx.strokeStyle = beam; ctx.lineWidth = 10; // X 가새
    ctx.beginPath(); ctx.moveTo(20, s * 0.52); ctx.lineTo(s - 20, s - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s - 20, s * 0.52); ctx.lineTo(20, s - 20); ctx.stroke();
  });
}

export function thatchTexture() {
  return canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#b89050'; ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) {
      ctx.fillStyle = `rgba(${140 + Math.random() * 60},${100 + Math.random() * 40},${40 + Math.random() * 30},0.7)`;
      ctx.fillRect(0, y, s, 5);
      ctx.fillStyle = 'rgba(90,65,25,0.35)';
      ctx.fillRect(0, y + 6, s, 2);
    }
    for (let i = 0; i < 130; i++) { // 지푸라기
      ctx.strokeStyle = `rgba(${180 + Math.random() * 60},${150 + Math.random() * 50},80,0.5)`;
      ctx.beginPath();
      const x = Math.random() * s, y = Math.random() * s;
      ctx.moveTo(x, y); ctx.lineTo(x + 6, y + 2); ctx.stroke();
    }
  }, 2);
}

export function tileTexture() {
  return canvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#7a3b2e'; ctx.fillRect(0, 0, s, s);
    const tw = 32, th = 26;
    for (let y = 0; y < s; y += th) {
      for (let x = -tw; x < s; x += tw) {
        const off = (y / th) % 2 ? tw / 2 : 0;
        const g = ctx.createLinearGradient(x, y, x, y + th);
        g.addColorStop(0, '#9c5040'); g.addColorStop(1, '#5e2c22');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x + off + tw / 2, y + th, tw / 2, Math.PI, 0);
        ctx.fill();
      }
    }
  }, 2);
}

export function woodTexture() {
  return canvasTex(128, (ctx, s) => {
    ctx.fillStyle = '#6d4c33'; ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 16) {
      ctx.fillStyle = `rgba(${90 + Math.random() * 40},${60 + Math.random() * 25},${35 + Math.random() * 15},0.8)`;
      ctx.fillRect(x + 1, 0, 14, s);
      ctx.strokeStyle = 'rgba(40,25,12,0.5)';
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, s); ctx.stroke();
    }
  }, 2);
}

export function signTexture(emblem) {
  return canvasTex(128, (ctx, s) => {
    ctx.fillStyle = '#8a6a45'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#4e342e'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, s - 10, s - 10);
    ctx.font = '64px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(emblem, s / 2, s / 2 + 4);
  });
}

// 얼굴 — 눈·코·입 (v0.4) : 머리 구(반경 0.5)에 부착
export function addFace(head) {
  const dark = new THREE.MeshBasicMaterial({ color: 0x241a12 });
  const skin = head.material.color.getHex();
  for (const sx of [-0.17, 0.17]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), dark);
    eye.position.set(sx, 0.06, 0.44);
    head.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), new THREE.MeshStandardMaterial({ color: skin, roughness: 0.7 }));
  nose.position.set(0, -0.04, 0.5);
  nose.rotation.x = Math.PI / 2;
  head.add(nose);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.04), dark);
  mouth.position.set(0, -0.17, 0.44);
  head.add(mouth);
}

// 장비 외형 메시 (v0.4) — 캐릭터 로컬 좌표, 아이템 색상 적용
export function buildGear(slot, item) {
  const color = item.color;
  const metal = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.35 });
  const meshes = [];
  if (slot === 'head') {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), metal);
    dome.position.y = 3.02; dome.castShadow = true; meshes.push(dome);
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 16), metal);
    brim.rotation.x = Math.PI / 2; brim.position.y = 2.98; meshes.push(brim);
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 6), metal);
    crest.position.y = 3.5; meshes.push(crest);
  } else if (slot === 'chest') {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(1.14, 1.5, 0.76), metal);
    plate.position.y = 2; plate.castShadow = true; meshes.push(plate);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.07, 8, 14), metal);
    collar.rotation.x = Math.PI / 2; collar.position.y = 2.72; meshes.push(collar);
  } else if (slot === 'arms') {
    for (const sx of [-0.7, 0.7]) {
      const bracer = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.85, 8), metal);
      bracer.position.set(sx, 2, 0); bracer.castShadow = true; meshes.push(bracer);
    }
  } else if (slot === 'legs') {
    for (const sx of [-0.3, 0.3]) {
      const greave = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.0, 0.34), metal);
      greave.position.set(sx, 0.72, 0); greave.castShadow = true; meshes.push(greave);
    }
  } else if (slot === 'belt') {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.2), metal);
    pouch.position.set(0.25, 1.5, 0.36); pouch.castShadow = true; meshes.push(pouch);
  } else if (slot === 'accessory') {
    const seal = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshStandardMaterial({
      color, emissive: color, emissiveIntensity: 0.9, roughness: 0.2, metalness: 0.5,
    }));
    seal.position.y = 3.95; meshes.push(seal);
  }
  return meshes;
}

// 이정표 — 목주 + 캔버스 텍스트 패 (출몰 몬스터 정보)
export function buildSignpost(title, lines, accent = '#FFD54F') {
  const g = new THREE.Group();
  const woodMat = M({ map: woodTexture() });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 6), woodMat);
  pole.position.y = 1.3; pole.castShadow = true; g.add(pole);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 64 + lines.length * 52;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4e342e'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#8a6a45'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, c.width - 12, c.height - 12);
  ctx.textAlign = 'left';
  ctx.font = 'bold 40px "Segoe UI", sans-serif'; ctx.fillStyle = accent;
  ctx.fillText(title, 28, 58);
  ctx.font = '34px "Segoe UI", sans-serif'; ctx.fillStyle = '#efe2c8';
  lines.forEach((t, i) => ctx.fillText(t, 28, 112 + i * 52));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.4, c.height / 200, 0.08), [
    woodMat, woodMat, woodMat, woodMat, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), woodMat,
  ]);
  board.position.y = 2.5; board.castShadow = true; g.add(board);
  return g;
}

const M = (opts) => new THREE.MeshStandardMaterial(opts);

// --- 중세 가옥 ---
function buildHouse({ w = 6, d = 5, wallH = 3, roof = 'thatch', wallColor = '#e8dcc2', emblem = null, stone = false }) {
  const g = new THREE.Group();
  const stoneT = stoneTexture();
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 1.0, d + 0.8), M({ map: stoneT, roughness: 0.95 }));
  base.position.y = 0.5; base.castShadow = true; base.receiveShadow = true; g.add(base);

  const wallMat = stone
    ? M({ map: stoneT, roughness: 0.95 })
    : M({ map: timberWallTexture(), color: new THREE.Color(wallColor), roughness: 0.85 });
  const walls = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
  walls.position.y = 1.0 + wallH / 2; walls.castShadow = true; walls.receiveShadow = true; g.add(walls);

  // 박공(삼각형 지붕 끝판)
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-w / 2, 0); gableShape.lineTo(w / 2, 0); gableShape.lineTo(0, 1.8); gableShape.closePath();
  const gableGeo = new THREE.ShapeGeometry(gableShape);
  const gableMat = M({ color: stone ? 0x9a9a94 : 0xe8dcc2, roughness: 0.9 });
  const g1 = new THREE.Mesh(gableGeo, gableMat); g1.position.set(0, 1.0 + wallH, -d / 2 + 0.02); g.add(g1);
  const g2 = new THREE.Mesh(gableGeo, gableMat); g2.position.set(0, 1.0 + wallH, d / 2 - 0.02); g2.rotation.y = Math.PI; g.add(g2);

  // 지붕 (경사 판 2장)
  const roofLen = Math.hypot(w / 2 + 0.5, 1.8) + 0.3;
  const roofMat = M({ map: roof === 'tile' ? tileTexture() : thatchTexture(), roughness: 0.95 });
  for (const side of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.14, d + 0.9), roofMat);
    slab.position.set(side * (w / 4 + 0.12), 1.0 + wallH + 0.9, 0);
    slab.rotation.z = -side * Math.atan2(1.8, w / 2 + 0.5);
    slab.castShadow = true; g.add(slab);
  }
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, d + 0.9, 6), M({ color: 0x4e342e }));
  ridge.rotation.x = Math.PI / 2; ridge.position.set(0, 1.0 + wallH + 1.82, 0); g.add(ridge);

  // 굴뚝
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.6, 0.7), M({ map: stoneT }));
  chimney.position.set(w / 4, 1.0 + wallH + 1.7, -d / 4); chimney.castShadow = true; g.add(chimney);

  // 문 (앞면 중앙)
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.1), M({ map: woodTexture(), roughness: 0.9 }));
  door.position.set(0, 2.0, d / 2 + 0.06); g.add(door);
  const doorArch = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 12, 1, false, 0, Math.PI), M({ color: 0x4e342e }));
  doorArch.rotation.x = Math.PI / 2; doorArch.rotation.y = Math.PI / 2;
  doorArch.position.set(0, 3.0, d / 2 + 0.06); g.add(doorArch);

  // 창문 2개
  const winMat = M({ color: 0x263238, emissive: 0xffb74d, emissiveIntensity: 0.25, roughness: 0.3 });
  for (const sx of [-w / 3, w / 3]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.1), winMat);
    win.position.set(sx, 2.6, d / 2 + 0.06); g.add(win);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.08), M({ map: woodTexture() }));
    frame.position.set(sx, 2.6, d / 2 + 0.03); g.add(frame);
  }

  // 간판 (교회 제외)
  if (emblem) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), M({ map: woodTexture() }));
    pole.position.set(w / 2 + 0.7, 2.6, d / 2 + 0.5); g.add(pole);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.06), M({ map: signTexture(emblem) }));
    sign.position.set(w / 2 + 0.7, 3.3, d / 2 + 0.5); g.add(sign);
  }
  return g;
}

// --- 교회 (석재 + 탑) ---
function buildChurch() {
  const g = new THREE.Group();
  const stoneT = stoneTexture();
  const nave = new THREE.Mesh(new THREE.BoxGeometry(5, 4.5, 7), M({ map: stoneT }));
  nave.position.y = 1 + 2.25; nave.castShadow = true; g.add(nave);
  // 지붕
  const roofLen = Math.hypot(5 / 2 + 0.3, 2.2);
  for (const side of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.15, 7.8), M({ map: tileTexture() }));
    slab.position.set(side * 1.25, 1 + 4.5 + 1.1, 0);
    slab.rotation.z = -side * Math.atan2(2.2, 2.5);
    slab.castShadow = true; g.add(slab);
  }
  // 탑 + 첨탑 + 십자가
  const tower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7, 2.2), M({ map: stoneT }));
  tower.position.set(0, 1 + 3.5, -3.2); tower.castShadow = true; g.add(tower);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.6, 4), M({ map: tileTexture() }));
  spire.position.set(0, 1 + 7 + 1.3, -3.2); spire.rotation.y = Math.PI / 4; spire.castShadow = true; g.add(spire);
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), M({ color: 0xFFD54F, metalness: 0.6 }));
  crossV.position.set(0, 1 + 7 + 3.0, -3.2); g.add(crossV);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.14), M({ color: 0xFFD54F, metalness: 0.6 }));
  crossH.position.set(0, 1 + 7 + 3.1, -3.2); g.add(crossH);
  // 스테인드글라스 창
  const glassMat = M({ color: 0x5c6bc0, emissive: 0x7986cb, emissiveIntensity: 0.5, roughness: 0.2 });
  const rose = new THREE.Mesh(new THREE.CircleGeometry(0.8, 16), glassMat);
  rose.position.set(0, 3.6, 3.53); g.add(rose);
  for (const sx of [-1.6, 1.6]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.6, 0.1), glassMat);
    win.position.set(sx, 2.6, 3.53); g.add(win);
  }
  return g;
}

// --- 마을 우물 ---
function buildWell() {
  const g = new THREE.Group();
  const stoneT = stoneTexture();
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.3, 1.0, 12, 1, true), M({ map: stoneT, side: THREE.DoubleSide }));
  ring.position.y = 0.5; g.add(ring);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.1, 16), M({ color: 0x1E6FA8, roughness: 0.1, metalness: 0.3 }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.7; g.add(water);
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 6), M({ map: woodTexture() }));
    post.position.set(sx * 1.0, 1.7, 0); g.add(post);
  }
  const roofLen = Math.hypot(1.4, 0.7);
  for (const side of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.1, 2.4), M({ map: thatchTexture() }));
    slab.position.set(side * 0.7, 3.05, 0);
    slab.rotation.z = -side * Math.atan2(0.7, 1.4);
    g.add(slab);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.0, 6), M({ map: woodTexture() }));
  bar.rotation.x = Math.PI / 2; bar.position.y = 2.4; g.add(bar);
  return g;
}

// --- 횃불 (깜빡이는 등불) ---
const torchLights = [];
function buildTorch() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 2.6, 6), M({ map: woodTexture() }));
  pole.position.y = 1.3; pole.castShadow = true; g.add(pole);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xFFB300 }));
  flame.position.y = 2.75; g.add(flame);
  const light = new THREE.PointLight(0xFF9800, 8, 16);
  light.position.y = 2.9; g.add(light);
  torchLights.push({ light, flame, seed: Math.random() * 10 });
  return g;
}

// --- 깃발 ---
function buildBanner() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 5.2, 6), M({ map: woodTexture() }));
  pole.position.y = 2.6; pole.castShadow = true; g.add(pole);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), M({ color: 0xB71C1C, side: THREE.DoubleSide, roughness: 0.8 }));
  cloth.position.set(0.57, 4.1, 0); g.add(cloth);
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), M({ color: 0xFFD54F, side: THREE.DoubleSide }));
  emblem.position.set(0.58, 4.35, 0.01); g.add(emblem);
  g.userData.cloth = cloth;
  return g;
}

// --- 울타리 한 칸 ---
function buildFenceSegment() {
  const g = new THREE.Group();
  const woodMat = M({ map: woodTexture() });
  for (const sx of [-0.9, 0.9]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), woodMat);
    post.position.set(sx, 0.55, 0); post.castShadow = true; g.add(post);
  }
  for (const hy of [0.45, 0.85]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.08), woodMat);
    rail.position.set(0, hy, 0); rail.castShadow = true; g.add(rail);
  }
  return g;
}

// --- 나무 (참나무/소나무) ---
function buildTree(kind) {
  const g = new THREE.Group();
  const trunkMat = M({ color: 0x5D4037, roughness: 0.95 });
  const h = 2.2 + Math.random() * 1.2;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, h, 6), trunkMat);
  trunk.position.y = h / 2; trunk.castShadow = true; g.add(trunk);
  if (kind === 'pine') {
    const green = M({ color: 0x2E5D34, roughness: 0.9 });
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.7 - i * 0.42, 1.6, 8), green);
      cone.position.y = h + 0.4 + i * 1.0; cone.castShadow = true; g.add(cone);
    }
  } else {
    const green = M({ color: 0x2E7D32, roughness: 0.9 });
    for (let i = 0; i < 3; i++) {
      const blob = new THREE.Mesh(new THREE.SphereGeometry(1.1 + Math.random() * 0.6, 8, 6), green);
      blob.position.set((Math.random() - 0.5) * 1.4, h + 0.7 + (Math.random() - 0.3), (Math.random() - 0.5) * 1.4);
      blob.castShadow = true; g.add(blob);
    }
  }
  return g;
}

// --- 바위 ---
function buildRock() {
  const s = 0.5 + Math.random() * 1.2;
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), M({ color: 0x8d8d89, roughness: 1 }));
  rock.rotation.set(Math.random(), Math.random(), Math.random());
  rock.castShadow = true;
  return rock;
}

// --- NPC (중세 의상) ---
export function buildNpcMesh(def) {
  const g = new THREE.Group();
  const female = def.gender === 'f';
  const tunic = new THREE.Mesh(
    female ? new THREE.CylinderGeometry(0.4, 0.78, 1.9, 10) : new THREE.CylinderGeometry(0.42, 0.55, 1.7, 8),
    M({ color: def.color, roughness: 0.85 }));
  tunic.position.y = female ? 1.0 : 0.95; tunic.castShadow = true; g.add(tunic);
  // 팔 (스윙은 main 루프에서)
  const armGeoN = new THREE.CylinderGeometry(0.08, 0.1, 0.85, 6);
  const armL = new THREE.Mesh(armGeoN, M({ color: def.color, roughness: 0.85 }));
  armL.position.set(female ? -0.45 : -0.5, 1.25, 0); armL.rotation.z = 0.18; armL.castShadow = true; g.add(armL);
  const armR = new THREE.Mesh(armGeoN, M({ color: def.color, roughness: 0.85 }));
  armR.position.set(female ? 0.45 : 0.5, 1.25, 0); armR.rotation.z = -0.18; armR.castShadow = true; g.add(armR);
  g.userData.arms = [armL, armR];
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
  emblem.position.set(0, 1.3, female ? 0.62 : 0.53); g.add(emblem);
  return g;
}

// --- 팔라초 메디치 (은행/저택, 2층 석조 궁) ---
function buildPalazzo() {
  const g = new THREE.Group();
  const stoneT = stoneTexture();
  const body = new THREE.Mesh(new THREE.BoxGeometry(12, 5, 8), M({ map: stoneT }));
  body.position.y = 1 + 2.5; body.castShadow = true; g.add(body);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(11, 3, 7.2), M({ map: stoneT }));
  upper.position.y = 1 + 5 + 1.5; upper.castShadow = true; g.add(upper);
  // 현관 (아치 + 계단)
  const stair = new THREE.Mesh(new THREE.BoxGeometry(5, 0.5, 2.2), M({ map: stoneT }));
  stair.position.set(0, 0.5, 4.6); g.add(stair);
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.3, 16, 1, false, 0, Math.PI), M({ color: 0x3a2d22 }));
  arch.rotation.x = Math.PI / 2; arch.rotation.y = Math.PI / 2;
  arch.position.set(0, 2.2, 4.05); g.add(arch);
  const door = new THREE.Mesh(new THREE.BoxGeometry(2, 2.2, 0.15), M({ map: woodTexture() }));
  door.position.set(0, 1.9, 4.0); g.add(door);
  // 창 (윗층 3개, 이중창 스타일)
  const winMat = M({ color: 0x37474F, roughness: 0.3, metalness: 0.1 });
  for (const sx of [-3.2, 0, 3.2]) {
    const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.12), winMat);
    w1.position.set(sx - 0.25, 7.2, 3.65); g.add(w1);
    const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.12), winMat);
    w2.position.set(sx + 0.25, 7.2, 3.65); g.add(w2);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 0.25), M({ map: stoneT }));
    sill.position.set(sx, 6.5, 3.7); g.add(sill);
  }
  // 처마 밑 코니스
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.35, 8.6), M({ color: 0xbfa77a }));
  cornice.position.y = 1 + 5.05; g.add(cornice);
  const cornice2 = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.3, 7.8), M({ color: 0xbfa77a }));
  cornice2.position.y = 1 + 8.05; g.add(cornice2);
  // 지붕 테라스 난간
  for (let x = -5.2; x <= 5.2; x += 1.3) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.15), M({ color: 0xbfa77a }));
    post.position.set(x, 9.6, 3.4); g.add(post);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.12, 0.12), M({ color: 0xbfa77a }));
  rail.position.set(0, 9.95, 3.4); g.add(rail);
  // 메디치 방패 문장 (빨간 공 6개 + 금 방패)
  const shield = new THREE.Mesh(new THREE.CircleGeometry(0.6, 3), M({ color: 0xD4AF37, side: THREE.DoubleSide }));
  shield.rotation.y = 0; shield.position.set(0, 4.4, 4.06); g.add(shield);
  const balls = new THREE.MeshStandardMaterial({ color: 0xB71C1C });
  for (let i = 0; i < 5; i++) {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), balls);
    ball.position.set(-0.18 + (i % 3) * 0.18, 4.25 + Math.floor(i / 3) * 0.18, 4.1);
    g.add(ball);
  }
  return g;
}

// --- 산소 벨라 대성당 (공사 중, 벽돌 돔) ---
function buildDuomo() {
  const g = new THREE.Group();
  const stoneT = stoneTexture();
  const brick = M({ color: 0xa8705a, roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 14), M({ map: stoneT }));
  body.position.y = 1 + 3; body.castShadow = true; g.add(body);
  // 첨탑 2
  for (const sx of [-4.2, 4.2]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(1.6, 8, 1.6), M({ map: stoneT }));
    t.position.set(sx, 1 + 4, -6.4); t.castShadow = true; g.add(t);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.6, 4), M({ map: tileTexture() }));
    cap.position.set(sx, 1 + 8.8, -6.4); cap.rotation.y = Math.PI / 4; g.add(cap);
  }
  // 기단 위 팔각 드럼 + 벽돌 돔 (건설 중: 비계 포함)
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 2.4, 8), M({ map: stoneT }));
  drum.position.y = 1 + 6 + 1.2; drum.castShadow = true; g.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4.0, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), brick);
  dome.scale.y = 1.25; dome.position.y = 1 + 8.2; dome.castShadow = true; g.add(dome);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 1.4, 8), M({ color: 0xe8e2d4 }));
  lantern.position.y = 1 + 8.2 + 4.6; g.add(lantern);
  const goldenBall = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 10), M({ color: 0xD4AF37, metalness: 0.8, roughness: 0.25 }));
  goldenBall.position.y = 1 + 8.2 + 5.7; g.add(goldenBall);
  // 비계(공사 중 연출)
  const scafMat = M({ map: woodTexture() });
  for (const [sx, sz] of [[6.5, 2], [6.5, -2]]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 7, 0.18), scafMat);
    post.position.set(sx, 3.5, sz); g.add(post);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 4.6), scafMat);
    plank.position.set(sx, 5.2, 0); g.add(plank);
  }
  return g;
}

// --- 스킬의 신전 (대리석 신전, 스킬 배움터) ---
function buildTemple() {
  const g = new THREE.Group();
  const marble = M({ color: 0xEDEAE0, roughness: 0.55 });
  const podium = new THREE.Mesh(new THREE.BoxGeometry(14, 1.2, 10), marble);
  podium.position.y = 0.6; podium.receiveShadow = true; g.add(podium);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.4, 8), M({ color: 0xD9D4C5, roughness: 0.7 }));
  floor.position.y = 1.4; g.add(floor);
  // 열주 6
  for (let i = 0; i < 6; i++) {
    const x = -5 + (i % 3) * 5;
    const z = i < 3 ? -3 : 3;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 6, 12), marble);
    col.position.set(x, 1.6 + 3, z); col.castShadow = true; g.add(col);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, 1.2), marble);
    cap.position.set(x, 7.75, z); g.add(cap);
  }
  // 지붕
  const roof = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.6, 9.5), marble);
  roof.position.y = 8.2; roof.castShadow = true; g.add(roof);
  const pediment = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 6.9, 2.2, 3), marble);
  pediment.rotation.y = Math.PI / 2; pediment.rotation.z = -Math.PI / 2;
  pediment.position.set(0, 9.6, 0); pediment.scale.set(1, 1, 1.36); g.add(pediment);
  // 중앙 제단 + 부유하는 스킬 오브
  const altar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.6), marble);
  altar.position.y = 2.2; g.add(altar);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), new THREE.MeshStandardMaterial({ color: 0xB388FF, emissive: 0x7C4DFF, emissiveIntensity: 1.2, roughness: 0.2 }));
  orb.position.y = 3.4; g.add(orb);
  g.userData.orb = orb;
  return g;
}

// --- 동상 (도나텔로 작품 연출) ---
function buildStatue() {
  const g = new THREE.Group();
  const stone = M({ color: 0x9a9a92, roughness: 0.9 });
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 1.6), stone);
  pedestal.position.y = 0.5; g.add(pedestal);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.6, 8), stone);
  body.position.y = 1.8; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), stone);
  head.position.y = 2.85; g.add(head);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.1, 6), stone);
  arm.position.set(0.35, 2.1, 0.2); arm.rotation.z = -0.8; g.add(arm);
  return g;
}

// --- 시장 가판대 ---
function buildStall(awning = '#B71C1C') {
  const g = new THREE.Group();
  const woodMat = M({ map: woodTexture() });
  const table = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.4), woodMat);
  table.position.y = 1.0; table.castShadow = true; g.add(table);
  for (const [sx, sz] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), woodMat);
    leg.position.set(sx, 0.5, sz); g.add(leg);
  }
  // 줄무늬 천막
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const ctx = c.getContext('2d');
  for (let x = 0; x < 128; x += 16) {
    ctx.fillStyle = x % 32 ? '#f2e6d0' : awning;
    ctx.fillRect(x, 0, 16, 64);
  }
  const awnTex = new THREE.CanvasTexture(c); awnTex.colorSpace = THREE.SRGBColorSpace;
  const awningMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.8), M({ map: awnTex, side: THREE.DoubleSide, roughness: 0.9 }));
  awningMesh.position.set(0, 2.15, -0.2);
  awningMesh.rotation.x = -Math.PI / 2.6;
  g.add(awningMesh);
  for (const sx of [-1.35, 1.35]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 6), woodMat);
    pole.position.set(sx, 1.15, -0.7); g.add(pole);
  }
  // 상품 (물약 단지/과일)
  const goodsMat = M({ color: 0xCD7F32, roughness: 0.6 });
  for (let i = 0; i < 3; i++) {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.3, 8), goodsMat);
    jar.position.set(-0.6 + i * 0.55, 1.22, 0.2); g.add(jar);
  }
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), woodMat);
  crate.position.set(1.6, 0.35, 0.6); crate.castShadow = true; g.add(crate);
  return g;
}

// --- 꽃 화분 ---
function buildFlowerPot() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.4, 8), M({ map: tileTexture() }));
  pot.position.y = 0.2; g.add(pot);
  const bush = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), M({ color: 0x2E7D32, roughness: 0.9 }));
  bush.position.y = 0.55; g.add(bush);
  const colors = [0xE91E63, 0xFFC107, 0x9C27B0, 0xF44336];
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), M({ color: colors[i % 4] }));
    const a = Math.random() * Math.PI * 2;
    f.position.set(Math.cos(a) * 0.2, 0.68 + Math.random() * 0.12, Math.sin(a) * 0.2);
    g.add(f);
  }
  return g;
}

// --- 배회하는 시민 (배경 생동감) ---
export function buildVillager(color, gender = 'm') {
  const fake = { color, hat: 0x3E2723, gender };
  const g = buildNpcMesh(fake);
  return g;
}

// --- 전체 배치 ---
export function buildWorldDecor(scene, getTerrainHeight) {
  const house = (opts, x, z) => {
    const b = buildHouse(opts);
    b.position.set(x, getTerrainHeight(x, z), z);
    b.rotation.y = opts.rotY || 0;
    scene.add(b);
  };
  house({ w: 6.5, d: 5, emblem: '🔨', roof: 'thatch' }, -24, -20);           // 대장간
  house({ w: 5, d: 4.5, emblem: '🧪', roof: 'tile', wallColor: '#dde8d0' }, 8, -26);   // 물약상점
  const church = buildChurch();
  church.position.set(-8, getTerrainHeight(-8, -26), -26);
  scene.add(church);

  // 팔라초 메디치 (북쪽 광장 끝) + 대성당 (동쪽)
  const palazzo = buildPalazzo();
  palazzo.position.set(0, getTerrainHeight(0, -38), -38);
  scene.add(palazzo);
  const duomo = buildDuomo();
  duomo.position.set(30, getTerrainHeight(30, -24), -24);
  duomo.rotation.y = -0.5;
  scene.add(duomo);

  // 스킬의 신전 (서쪽) + 동상 (광장)
  const temple = buildTemple();
  temple.position.set(-30, getTerrainHeight(-30, 8), 8);
  temple.rotation.y = Math.PI / 2;
  scene.add(temple);
  const templeOrb = temple.userData.orb;
  const statue = buildStatue();
  statue.position.set(-5, getTerrainHeight(-5, 10), 10);
  scene.add(statue);
  // 민가 2 추가
  house({ w: 4.5, d: 4, roof: 'tile', wallColor: '#e5dcc8' }, -24, 2);
  house({ w: 4.5, d: 4, roof: 'thatch' }, 24, 0);

  // 시장 가판대 2 + 꽃 화분
  const stall1 = buildStall('#B71C1C');
  stall1.position.set(12, getTerrainHeight(12, 5), 5);
  stall1.rotation.y = -2.2; scene.add(stall1);
  const stall2 = buildStall('#1565C0');
  stall2.position.set(-13, getTerrainHeight(-13, 8), 8);
  stall2.rotation.y = 2.0; scene.add(stall2);
  for (const [px, pz] of [[3.5, 9], [-3.5, 9], [9, -3], [-9, -3], [0, 14], [6, 12]]) {
    const fp = buildFlowerPot();
    fp.position.set(px, getTerrainHeight(px, pz), pz);
    scene.add(fp);
  }

  // 이정표 4 (도로 출구, 출몰 몬스터 표기)
  const signs = [
    { x: 4.5, z: 50, rot: 0, title: '남쪽 밭길 →', lines: ['슬라임  Lv.1', '박쥐  Lv.5 (숲)'], accent: '#FFD54F' },
    { x: 50, z: 4.5, rot: -Math.PI / 2, title: '동쪽 상인길 →', lines: ['늑대  Lv.3'], accent: '#EF9A9A' },
    { x: -50, z: 4.5, rot: Math.PI / 2, title: '← 서쪽 철광산', lines: ['고블린  Lv.8'], accent: '#A5D6A7' },
    { x: 4.5, z: -50, rot: Math.PI, title: '북쪽 가을숲 →', lines: ['오크  Lv.15', '설산 골렘  Lv.30'], accent: '#90CAF9' },
  ];
  for (const s of signs) {
    const sp = buildSignpost(s.title, s.lines, s.accent);
    sp.position.set(s.x, getTerrainHeight(s.x, s.z), s.z);
    sp.rotation.y = s.rot;
    scene.add(sp);
  }

  const well = buildWell();
  well.position.set(0, getTerrainHeight(0, 0), 0);
  scene.add(well);

  // 횃불 4개 (마을 원형 도로 주변)
  for (const [tx, tz] of [[-13, -13], [13, -13], [-13, 13], [13, 13]]) {
    const t = buildTorch();
    t.position.set(tx, getTerrainHeight(tx, tz), tz);
    scene.add(t);
  }
  // 깃발 2개 (남북 도로 입구)
  for (const [bx, bz] of [[2.8, 22], [-2.8, -22]]) {
    const b = buildBanner();
    b.position.set(bx, getTerrainHeight(bx, bz), bz);
    scene.add(b);
  }
  // 광장 석재 포장 (허브 중앙, 평지 반경 16)
  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(32, 48),
    M({ map: stoneTexture(), roughness: 0.95 }));
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.07, 0);
  plaza.receiveShadow = true;
  scene.add(plaza);

  // 여관 + 빵집 + 민가 2 (마을 채우기)
  house({ w: 7.5, d: 6, emblem: '🍺', roof: 'thatch', wallColor: '#e0cda8' }, -16, 12);   // 여관 황금 플로린
  house({ w: 5.5, d: 4.5, emblem: '🍞', roof: 'tile', wallColor: '#e8e0c0' }, 16, 12);    // 빵집
  house({ w: 4.5, d: 4, roof: 'thatch' }, -20, 10);
  house({ w: 4.5, d: 4, roof: 'tile' }, 20, 14);
  house({ w: 5, d: 4, roof: 'thatch', wallColor: '#dcd4c2' }, -18, -8);

  // 울타리 (허브 외곽, 도로가 있는 남북은 건너뜀)
  const FENCE_R = 58;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 34) {
    const fx = Math.cos(a) * FENCE_R, fz = Math.sin(a) * FENCE_R;
    if (Math.abs(fx) < 5 || Math.abs(fz) < 5) continue;
    const seg = buildFenceSegment();
    seg.position.set(fx, getTerrainHeight(fx, fz), fz);
    seg.rotation.y = -a;
    scene.add(seg);
  }
  // 나무 (참나무/소나무 혼합)
  for (let i = 0; i < 70; i++) {
    const tx = (Math.random() - 0.5) * 640, tz = (Math.random() - 0.5) * 640;
    if (Math.hypot(tx, tz) < 34 || Math.abs(tx) < 7 || Math.abs(tz) < 7) continue;
    const tree = buildTree(Math.random() < 0.4 ? 'pine' : 'oak');
    tree.position.set(tx, getTerrainHeight(tx, tz), tz);
    scene.add(tree);
  }
  // 바위
  for (let i = 0; i < 26; i++) {
    const rx = (Math.random() - 0.5) * 700, rz = (Math.random() - 0.5) * 700;
    if (Math.hypot(rx, rz) < 46) continue;
    const rock = buildRock();
    rock.position.set(rx, getTerrainHeight(rx, rz) + 0.2, rz);
    scene.add(rock);
  }

  // 배회하는 시민 5명 (여성 2 · 남성 3)
  const villagerDefs = [
    { color: 0x7d5a8c, gender: 'f', x: -6, z: 6 },
    { color: 0x4a708c, gender: 'm', x: 7, z: 8 },
    { color: 0x8c7a4a, gender: 'f', x: 10, z: 2 },
    { color: 0x5a6a50, gender: 'm', x: -9, z: 3 },
    { color: 0x8c5a4a, gender: 'm', x: 2, z: 11 },
  ];
  const villagers = villagerDefs.map(v => {
    const g = buildVillager(v.color, v.gender);
    g.position.set(v.x, getTerrainHeight(v.x, v.z), v.z);
    scene.add(g);
    return { group: g, home: { x: v.x, z: v.z }, target: { x: v.x, z: v.z }, timer: 1 + Math.random() * 3, speed: 0.7 };
  });

  return { torchLights, villagers, templeOrb };
}
