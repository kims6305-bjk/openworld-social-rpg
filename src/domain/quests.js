// 사이드 퀘스트 정의 (NPC 수락제) — 메인 스토리는 MAIN_QUESTS 참조

export const QUESTS = [
  {
    id: 'village_slime', npc: 'marta', type: 'kill', target: 'slime',
    title: '마을 의뢰: 슬라임 퇴치', goal: 3,
    rewardGold: 100, rewardItem: null,
    intro: '남쪽에 슬라임이 넘쳐서 밭을 망치고 있어요. 3마리만 잡아주시면 젤은 제가 사겠습니다!',
    outro: '덕분에 밭이 살았어요. 이건 값진 보수예요!',
  },
  {
    id: 'west_wolf', npc: 'lorenzo', type: 'kill', target: 'wolf',
    title: '동쪽 늑대 소굴', goal: 3,
    rewardGold: 200, rewardItem: 'head_r3', // 레어 투구
    intro: '동쪽 상인길 늑대들이 장작 마차를 덮쳤어. 3마리만 정리하자! 좋은 투구가 하나 있어.',
    outro: '역시 형! 투구 받고 다음엔 같이 나가자.',
  },
  {
    id: 'bat_cave', npc: 'lorenzo', type: 'kill', target: 'bat',
    title: '박쥐 소굴 정리', goal: 4,
    rewardGold: 300, rewardItem: 'accessory_r2', // 매직 인장
    intro: '남쪽 숲 박쥐들이 여관 지붕을 갉아먹네. 4마리만 잡아줘. 견본 반지가 하나 있어.',
    outro: '고생했어! 이 반지, 은행 창고에서 나온 물건이야.',
  },
  {
    id: 'jelly_collect', npc: 'marta', type: 'collect', target: '슬라임 젤',
    title: '젤 수집 의뢰', goal: 3,
    rewardGold: 150, rewardItem: null,
    intro: '신선한 슬라임 젤 3개만 모아다 주세요! 회복 물약 재료라서요.',
    outro: '오, 젤이 반짝반짝하네요! 약속의 보수예요.',
  },
  {
    id: 'potion_lab', npc: 'marta', type: 'collect', target: '고블린 귀',
    title: '고급 물약 실험', goal: 3,
    rewardGold: 350, rewardItem: 'belt_r3', // 레어 허리띠
    intro: '새 물약 실험에 고블린 귀가 필요해요. 3개만... 미안해요, 이상한 재료죠? 대신 좋은 허리띠 드릴게요!',
    outro: '완성됐어요! 이 허리띠, 제 손으로 가죽 매듭까지 했어요.',
  },
  {
    id: 'ledger_wings', npc: 'ugo', type: 'collect', target: '박쥐 날개',
    title: '장부의 증거', goal: 3,
    rewardGold: 250, rewardItem: null,
    intro: '은행 지점 간 서신이 박쥐에게 털렸습니다. 날개 3개를 가져오면 손실 보고서를 덮을 수 있어요.',
    outro: '훌륭합니다. 장부는 기억하죠 — 당신에게 은혜 하나 짚어두겠습니다.',
  },
];

// STARTER 없음 — 메인 1장(조반니)에서 스토리로 시작
export const STARTER_QUEST_IDS = [];

// ============================================================
// 메인 스토리 체인 — "피렌체의 아침" (메디치 가문, TRD §7-1)
// 한 번에 한 챕터만: offered → active → done → 다음 챕터 offered
// ============================================================
export const MAIN_QUESTS = [
  {
    id: 'm1', chapter: 1, npc: 'giovanni', type: 'kill', target: 'slime', goal: 3,
    title: '1장. 은행가의 아들',
    intro: '코시모, 남쪽 밭길에 슬라임들이 쏟아져 상인들이 짐을 버리고 도망친다네. 메디치 은행의 이름을 걸고 길을 열어다오.',
    outro: '잘했다. 보았나? 사람들이 다시 길을 다닌다 — 이것이 은행의 힘이다.',
    rewardGold: 100, rewardItem: null,
    nextHint: '팔라초로 돌아가 아버지에게 보고하세요',
  },
  {
    id: 'm2', chapter: 2, npc: 'giovanni', type: 'kill', target: 'wolf', goal: 3,
    title: '2장. 알비치의 그림자',
    intro: '동쪽 상인길에 늑대가 갑자기 나타났는데... 우고의 첩보로는 리날도 데리 알비치가 밀어 넣은 놈들이라네. 근거를 없애다오.',
    outro: '알비치는 뒤를 묻을 것이다. 조심하라, 아들. 피렌체에는 우리 가문이 필요하다.',
    rewardGold: 200, rewardItem: 'head_t2',
    nextHint: '대성당 공사장의 브루넬레스키를 찾아가세요',
  },
  {
    id: 'm3', chapter: 3, npc: 'brunelleschi', type: 'kill', target: 'goblin', goal: 5,
    title: '3장. 대성당의 철',
    intro: '코시모여! 철이 없으면 돔도 없어. 서쪽 철광산이 고블린들에게 점령당했다네. 다섯 마리만 쳐내다오 — 그러면 피렌체의 하늘을 바꿔보이겠어.',
    outro: '이 철로 산소 벨라의 돔을 올리겠어. 후세는 당신의 이름을 기억할 거야, 코시모.',
    rewardGold: 300, rewardItem: 'chest_t2',
    nextHint: '브루넬레스키에게 돌아가세요 — 아직 돌이 부족합니다',
  },
  {
    id: 'm4', chapter: 4, npc: 'brunelleschi', type: 'kill', target: 'golem', goal: 1,
    title: '4장. 겨울의 돌',
    intro: '마지막이다. 대리석 채석장이 설산의 돌 골렘에게 잠겼어. 그놈 하나만 부수면 — 피렌체의 하늘은 우리 거야.',
    outro: '하하! 봤나, 그 돔의 반짝임을! 이 도시의 하늘을 바꾼 건 당신이오, 코시모.',
    rewardGold: 500, rewardItem: 'accessory_r4',
    nextHint: '광장의 루크레치아를 찾아가세요',
  },
  {
    id: 'm5', chapter: 5, npc: 'lucrezia', type: 'level', target: 10, goal: 10,
    title: '5장. 피렌체의 아침',
    intro: '당신은 이제 은행가의 아들이 아니라, 이 도시의 얼굴이에요. 스스로를 단련해서 10레벨에 이르러 보세요. 그 모습을 보여주신다면... 피렌체의 아침이 밝을 거예요.',
    outro: '피렌체의 아침이 밝았어요, 코시모. 당신이 이 도시의 주인입니다 — 그리고 저의 전부예요.',
    rewardGold: 1000, rewardItem: 'legs_r5',
    nextHint: null,
  },
];
