// 몬스터 정의 (TRD §6) — XP는 2의 거듭제곱 수열
// shape: slime|wolf|bat|goblin|orc|golem

export const MONSTERS = {
  slime: {
    key: 'slime', name: '슬라임', shape: 'slime', level: 1,
    hp: 2, xp: 1, contact: 1, speed: 1.2, aggroRange: 0,
    color: 0x00E676, scale: 1, sight: 0,
    gold: [5, 10], equipDrop: 0.15, rarityW: [[0, 80], [1, 20]], jelly: 0.5, mat: { name: '슬라임 젤', chance: 0.4 },
    zones: [{ x: -110, z: 110, r: 60 }, { x: 110, z: 160, r: 60 }, { x: 40, z: -140, r: 60 }],
    counts: [5, 4, 4],
  },
  wolf: {
    key: 'wolf', name: '늑대', shape: 'wolf', level: 3,
    hp: 3, xp: 2, contact: 2, speed: 3.5, aggroRange: 0,
    color: 0xBF360C, scale: 1, sight: 14,
    gold: [15, 25], equipDrop: 0.15, rarityW: [[0, 80], [1, 20]], mat: { name: '늑대 이빨', chance: 0.6 },
    zones: [{ x: 150, z: 30, r: 55 }, { x: 260, z: 90, r: 55 }],
    counts: [5, 4],
  },
  bat: {
    key: 'bat', name: '박쥐', shape: 'bat', level: 5,
    hp: 2, xp: 4, contact: 1, speed: 5.0, aggroRange: 0,
    color: 0x5D4037, scale: 1, sight: 12, flying: true,
    gold: [10, 20], equipDrop: 0.15, rarityW: [[0, 70], [1, 30]], mat: { name: '박쥐 날개', chance: 0.6 },
    zones: [{ x: -60, z: 210, r: 80 }, { x: 60, z: 230, r: 80 }],
    counts: [6, 5],
  },
  goblin: {
    key: 'goblin', name: '고블린', shape: 'goblin', level: 8,
    hp: 8, xp: 16, contact: 3, speed: 2.2, aggroRange: 0,
    color: 0x7CB342, scale: 1, sight: 12,
    gold: [30, 50], equipDrop: 0.35, rarityW: [[0, 40], [1, 40], [2, 20]], mat: { name: '고블린 귀', chance: 0.6 },
    zones: [{ x: -290, z: 0, r: 65 }, { x: -180, z: -120, r: 65 }],
    counts: [6, 5],
  },
  orc: {
    key: 'orc', name: '오크 전사', shape: 'orc', level: 15,
    hp: 16, xp: 64, contact: 5, speed: 1.6, aggroRange: 0,
    color: 0x33691E, scale: 1.4, sight: 10,
    gold: [60, 100], equipDrop: 0.35, rarityW: [[0, 40], [1, 40], [2, 20]], mat: { name: '오크 손톱', chance: 0.6 },
    zones: [{ x: 0, z: -290, r: 70 }, { x: -150, z: -260, r: 70 }],
    counts: [5, 4],
  },
  golem: {
    key: 'golem', name: '돌 골렘', shape: 'golem', level: 30,
    hp: 40, xp: 256, contact: 8, speed: 0.8, aggroRange: 0,
    color: 0x78909C, scale: 2.0, sight: 8,
    gold: [200, 400], equipDrop: 0.60, rarityW: [[1, 35], [2, 40], [3, 20], [4, 5]], mat: { name: '골렘 결정', chance: 0.5 },
    zones: [{ x: 290, z: 290, r: 55 }, { x: 180, z: 340, r: 55 }],
    counts: [3, 2],
  },
};

export const SPAWN_DEFS = [];
for (const m of Object.values(MONSTERS)) {
  m.zones.forEach((zone, zi) => {
    const count = m.counts[zi] || 3;
    for (let i = 0; i < count; i++) SPAWN_DEFS.push({ type: m.key, zone, index: i, count });
  });
}
