// 성장/파생 스탯 계산 (TRD §2, §3)
import { CLASSES } from './classes.js';

export const MAX_LEVEL = 100;

// 필요 경험치 = 2^(현재레벨-1): 1→2는 1, 2→3은 2, 3→4는 4 ...
export function xpNeeded(level) {
  return Math.pow(2, level - 1);
}

// 현재 레벨까지 누적 성장 적용된 스탯 (장비 제외, 순수 캐릭터치)
export function baseStats(clsKey, level) {
  const c = CLASSES[clsKey];
  const n = level - 1;
  return {
    str: Math.round((c.base.str + c.growth.str * n) * 10) / 10,
    dex: Math.round((c.base.dex + c.growth.dex * n) * 10) / 10,
    int: Math.round((c.base.int + c.growth.int * n) * 10) / 10,
  };
}

// 장비 보너스 합산 { str, dex, int, hp, mp, speedPct }
export function equipBonus(equipped) {
  const sum = { str: 0, dex: 0, int: 0, hp: 0, mp: 0, speedPct: 0 };
  for (const key of Object.keys(equipped || {})) {
    const item = equipped[key];
    if (!item) continue;
    if (typeof item.dur === 'number' && item.dur <= 0) continue; // 파손: 보너스 소멸
    for (const [k, v] of Object.entries(item.bonus || {})) {
      if (k in sum) sum[k] += v;
      else sum[k] = v;
    }
  }
  return sum;
}

// 최종 파생 스탯
export function derive(clsKey, level, equipped) {
  const c = CLASSES[clsKey];
  const b = baseStats(clsKey, level);
  const e = equipBonus(equipped);
  const str = b.str + e.str, dex = b.dex + e.dex, int = b.int + e.int;
  return {
    ...b,
    str, dex, int,
    maxHp: Math.round(60 + str * 6 + e.hp),
    maxMp: Math.round(40 + int * 4 + e.mp),
    atk: 10 + str * 1.5 + (e.atk || 0),
    spellPower: 10 + int * 1.5 + (e.atk || 0),
    critPct: Math.min(40, dex * 0.4),
    cdMult: Math.max(0.6, 1 - dex * 0.006),
    speedMult: 1 + Math.min(0.4, dex * 0.003) + (e.speedPct || 0) / 100,
    mainAtk: c.spell ? (10 + int * 1.5) : (10 + str * 1.5),
  };
}
