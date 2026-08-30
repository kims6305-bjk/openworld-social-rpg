/**
 * [v2.237] scene_terrain — 지형 높이, 바닥 메시, 바이옴 틴트, 물/하늘/파티클
 */
import * as THREE from 'three';
import { addToScene, removeFromScene } from './scene_core.js';
import { WORLD_HALF_SIZE, HUB_RADIUS, BIOME_RADIUS, BIOMES, _clamp } from './scene_constants.js';

export const SUMMER_WATER_CENTER = { x: BIOMES.summer.center.x, z: BIOMES.summer.center.z - BIOME_RADIUS * 0.62 };
export const SUMMER_WATER_RADIUS = BIOME_RADIUS * 0.55;

function _hashTerrain(ix, iz) {
  let h = (ix * 374761393 + iz * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}
function _terrainValueNoise2D(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const sx = fade(fx), sz = fade(fz);
  const v00 = _hashTerrain(ix, iz), v10 = _hashTerrain(ix + 1, iz);
  const v01 = _hashTerrain(ix, iz + 1), v11 = _hashTerrain(ix + 1, iz + 1);
  return (v00 + (v10 - v00) * sx) + ((v01 + (v11 - v01) * sx) - (v00 + (v10 - v00) * sx)) * sz;
}
function _terrainFbm(x, z) {
  let total = 0, amp = 0.5, freq = 1, maxAmp = 0;
  for (let i = 0; i < 2; i++) {
    total += _terrainValueNoise2D(x * freq, z * freq) * amp;
    maxAmp += amp; amp *= 0.5; freq *= 2;
  }
  return total / maxAmp;
}
function _smoothstep01(edge0, edge1, v) {
  const t = _clamp((v - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}
const TERRAIN_NOISE_SCALE = 0.008;
const HUB_TERRAIN_BLEND = 50;
function _computeTerrainHeightRaw(x, z) {
  const r = Math.hypot(x, z);
  const hubBlend = _smoothstep01(HUB_RADIUS, HUB_RADIUS + HUB_TERRAIN_BLEND, r);
  if (hubBlend <= 0) return 0;
  const wc = BIOMES.winter.center;
  const distToWinter = Math.hypot(x - wc.x, z - wc.z);
  const winterInfluence = 1 - _smoothstep01(0, BIOME_RADIUS * 1.4, distToWinter);
  const amp = 4 + winterInfluence * 18;
  const n = _terrainFbm(x * TERRAIN_NOISE_SCALE, z * TERRAIN_NOISE_SCALE);
  let h = (n - 0.5) * 2 * amp * hubBlend;
  const distToWater = Math.hypot(x - SUMMER_WATER_CENTER.x, z - SUMMER_WATER_CENTER.z);
  const waterFlatten = 1 - _smoothstep01(SUMMER_WATER_RADIUS, SUMMER_WATER_RADIUS + 20, distToWater);
  h *= (1 - waterFlatten);
  if (h < 0) h *= 0.35;
  return h;
}

const SEG = 192;
let _grid = new Float32Array((SEG + 1) * (SEG + 1));
const WORLD_SIZE = WORLD_HALF_SIZE * 2;

function _buildGrid() {
  for (let gz = 0; gz <= SEG; gz++) {
    const wz = (gz / SEG) * WORLD_SIZE - WORLD_HALF_SIZE;
    for (let gx = 0; gx <= SEG; gx++) {
      const wx = (gx / SEG) * WORLD_SIZE - WORLD_HALF_SIZE;
      _grid[gz * (SEG + 1) + gx] = _computeTerrainHeightRaw(wx, wz);
    }
  }
}
function _getH(x, z) {
  if (!_grid.length) return _computeTerrainHeightRaw(x, z);
  const gx = _clamp(((x + WORLD_HALF_SIZE) / WORLD_SIZE) * SEG, 0, SEG);
  const gz = _clamp(((z + WORLD_HALF_SIZE) / WORLD_SIZE) * SEG, 0, SEG);
  const ix = Math.min(Math.floor(gx), SEG - 1);
  const iz = Math.min(Math.floor(gz), SEG - 1);
  const fx = gx - ix, fz = gz - iz;
  const n = SEG + 1;
  const a = _grid[iz * n + ix] + (_grid[iz * n + ix + 1] - _grid[iz * n + ix]) * fx;
  const b = _grid[(iz + 1) * n + ix] + (_grid[(iz + 1) * n + ix + 1] - _grid[(iz + 1) * n + ix]) * fx;
  return a + (b - a) * fz;
}
export function getTerrainHeight(x, z) { return _getH(x, z); }

function _applyHeight(geo) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i), py = pos.getY(i);
    pos.setZ(i, _getH(px, -py));
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

let _ground = null;
export function getGroundMesh() { return _ground; }
function _buildGrass() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c9a4a'; ctx.fillRect(0, 0, size, size);
  const rand = () => (Math.random() * 4294967296 >>> 0) / 4294967296;
  for (let i = 0; i < 260; i++) {
    const x = rand() * size, y = rand() * size, r = 6 + rand() * 22;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(140,196,96,0.35)' : 'rgba(60,110,50,0.30)';
    ctx.beginPath(); ctx.ellipse(x, y, r, r * (0.5 + rand()), rand() * Math.PI, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  return tex;
}
function _buildToonGradient() {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 1;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3a5c30'; ctx.fillRect(0, 0, 1, 1);
  ctx.fillStyle = '#5c9a4a'; ctx.fillRect(1, 0, 1, 1);
  ctx.fillStyle = '#8fd66a'; ctx.fillRect(2, 0, 1, 1);
  ctx.fillStyle = '#b8e6a0'; ctx.fillRect(3, 0, 1, 1);
  const t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  return t;
}
// 바이옴 계절 버텍스 컬러 (봄=연분홍빛, 여름=진초록, 가을=황금, 겨울=설원)
function _biomeTint(x, z) {
  let r = 1, g = 1, b = 1;
  const tints = [
    { c: BIOMES.spring.center, col: [1.02, 0.94, 1.02] },
    { c: BIOMES.summer.center, col: [0.88, 1.05, 0.82] },
    { c: BIOMES.autumn.center, col: [1.18, 0.88, 0.58] },
    { c: BIOMES.winter.center, col: [1.25, 1.28, 1.38] },
  ];
  for (const { c, col } of tints) {
    const d = Math.hypot(x - c.x, z - c.z);
    const w = 1 - _smoothstep01(BIOME_RADIUS * 0.25, BIOME_RADIUS * 1.05, d);
    r += col[0] * w; g += col[1] * w; b += col[2] * w;
  }
  return [r, g, b];
}

function _buildGround() {
  _buildGrid();
  const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, SEG, SEG);
  _applyHeight(geo);
  // 계절 틴트 버텍스 컬러
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const [r, g, b] = _biomeTint(pos.getX(i), -pos.getY(i));
    colors[i * 3] = Math.min(1.6, r); colors[i * 3 + 1] = Math.min(1.6, g); colors[i * 3 + 2] = Math.min(1.6, b);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.MeshToonMaterial({ map: _buildGrass(), gradientMap: _buildToonGradient(), vertexColors: true });
  _ground = new THREE.Mesh(geo, mat);
  _ground.rotation.x = -Math.PI / 2;
  _ground.receiveShadow = true;
  _ground.name = '__ground__';
  addToScene(_ground);
}
export function buildGround() { _buildGround(); }
