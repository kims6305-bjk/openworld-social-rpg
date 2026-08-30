/**
 * [v2.3] scene_constants — 게임 상수
 */
export const WORLD_HALF_SIZE = 720;
export const HUB_RADIUS = 40;
export const BIOME_DIST = 360;
export const BIOME_RADIUS = 200;
export const GROUND_TERRAIN_SEGMENTS = 192;

export const BIOMES = {
  spring: { center: { x: -360, z: -360 } },
  summer: { center: { x: 360, z: -360 } },
  autumn: { center: { x: -360, z: 360 } },
  winter: { center: { x: 360, z: 360 } },
};

export const NON_SMALL_SAFE_ZONES = [{ center: { x: 0, z: 0 }, radius: 44 }];
export const IMPORTED_SAFE_ZONES = NON_SMALL_SAFE_ZONES;

export function _clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
