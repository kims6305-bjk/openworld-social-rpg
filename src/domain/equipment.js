// 아이템 5등급 체계 + 상점 (TRD §5-3, §5-5) — v0.5
// 등급: 일반 → 매직 → 레어 → 유니크 → 레전드 (레전드 최상위)

export const RARITIES = [
  { key: 'common', name: '일반',   color: 0xBFBFBF, css: '#BFBFBF', mult: 1.0, maxDur: 40,  value: 40 },
  { key: 'magic',  name: '매직',   color: 0x4C9BE8, css: '#4C9BE8', mult: 1.3, maxDur: 60,  value: 100 },
  { key: 'rare',   name: '레어',   color: 0xFFE14C, css: '#FFE14C', mult: 1.6, maxDur: 90,  value: 220 },
  { key: 'unique', name: '유니크', color: 0xC85CFF, css: '#C85CFF', mult: 2.0, maxDur: 130, value: 460 },
  { key: 'legend', name: '레전드', color: 0xFF8C1A, css: '#FF8C1A', mult: 2.5, maxDur: 180, value: 900 },
];

export const SLOT_LABELS = { head: '머리', chest: '가슴', arms: '팔', legs: '다리', belt: '허리띠', accessory: '악세사리' };

// 부위별 기본 정체성 (보너스는 등급 배율 적용, 올림·최소 1)
const BASE_ITEMS = {
  head:       { name: '투구',   bonus: { str: 2 } },
  chest:      { name: '갑옷',   bonus: { str: 1, hp: 12 } },
  arms:       { name: '장갑',   bonus: { dex: 2 } },
  legs:       { name: '각반',   bonus: { dex: 1, hp: 4 } },
  belt:       { name: '허리띠', bonus: { hp: 6 } },
  accessory:  { name: '인장',   bonus: { int: 2 } },
};

const scaleBonus = (bonus, mult) => {
  const out = {};
  for (const [k, v] of Object.entries(bonus)) out[k] = Math.max(1, Math.round(v * mult));
  return out;
};

export function generateItem(slot, rarityIndex) {
  const r = RARITIES[Math.max(0, Math.min(4, rarityIndex))];
  const base = BASE_ITEMS[slot];
  return {
    id: `${slot}_r${rarityIndex + 1}`,
    name: `${r.name} ${base.name}`,
    slot,
    rarity: rarityIndex + 1,          // 1(일반) ~ 5(레전드)
    rarityName: r.name,
    css: r.css,
    color: r.color,
    bonus: scaleBonus(base.bonus, r.mult),
    maxDur: r.maxDur,
    dur: r.maxDur,
    value: r.value,
    sell: Math.round(r.value / 2),
  };
}

// 전체 등급×부위 아이디 맵 (퀘스트 보상 등 고정 지급용)
const ALL = {};
for (let r = 0; r < 5; r++) for (const slot of Object.keys(BASE_ITEMS)) {
  const it = generateItem(slot, r);
  ALL[it.id] = it;
}
export const ITEM_BY_ID = ALL;
export const ITEMS_DB = Object.values(ALL);
export function itemByRarity(slot, rarityIndex) { return generateItem(slot, rarityIndex); }

// 소모품/잡화
export const POTIONS = {
  hp: { id: 'potion_hp', name: 'HP 물약', price: 40, sell: 15, usable: 'hp', desc: 'HP 50% 즉시 회복' },
  mp: { id: 'potion_mp', name: 'MP 물약', price: 40, sell: 15, usable: 'mp', desc: 'MP 50% 즉시 회복' },
};
export const MISC = {
  jelly: { id: 'jelly', name: '슬라임 젤', sell: 20, misc: true },
};

export function itemBonusText(item) {
  if (!item.bonus) return '';
  const label = { str: '힘', dex: '민', int: '지', hp: 'HP', mp: 'MP', speedPct: '이속%', atk: '공격' };
  return Object.entries(item.bonus).map(([k, v]) => `${label[k] || k}+${v}`).join(' ');
}

// 등급 가중치 뽑기: [[등급인덱스, 가중치], ...]
export function rollRarity(weights) {
  const total = weights.reduce((a, [, w]) => a + w, 0);
  let roll = Math.random() * total;
  for (const [idx, w] of weights) {
    roll -= w;
    if (roll <= 0) return idx;
  }
  return 0;
}

// 상점 재고 (TRD §5-5)
export const SHOPS = {
  thorvald: {
    name: '토르발드의 대장간',
    stock: () => [generateItem('head', 0), generateItem('arms', 0), generateItem('legs', 1), generateItem('chest', 1)],
    repair: true,
  },
  marta: {
    name: "마르타의 물약상점",
    stock: () => [{ ...POTIONS.hp }, { ...POTIONS.mp }],
    repair: false,
  },
};

// 구 버전 호환용 (퀘스트 보상 등은 itemByRarity/ITEM_BY_ID 사용 권장)
export const EQUIP_SLOTS = Object.keys(BASE_ITEMS);
