// 퀘스트 시스템 v2 — 상태: offered(수락 대기) → active(진행) → completed(보고 가능) → done(보수 수령)
// 완료는 반드시 의뢰인 NPC에게 [퀘스트 완료] 보고로 마무리한다 (TRD §7)
import { QUESTS, STARTER_QUEST_IDS } from './quests.js';

export class QuestSystem {
  constructor(onUpdate) {
    this.quests = QUESTS.map(q => ({
      ...q,
      count: 0,
      state: STARTER_QUEST_IDS.includes(q.id) ? 'active' : 'offered',
    }));
    this.onUpdate = onUpdate || (() => {});
  }

  quest(id) { return this.quests.find(q => q.id === id); }

  // NPC 대화에서 수락 — 수락된 퀘스트 객체 반환
  accept(id) {
    const q = this.quest(id);
    if (q && q.state === 'offered') {
      q.state = 'active';
      this.onUpdate();
      return q;
    }
    return null;
  }

  // NPC 대화에서 보고(완료) — 보고된 퀘스트 반환 (보상 지급은 호출부가)
  turnIn(id) {
    const q = this.quest(id);
    if (q && q.state === 'completed') {
      q.state = 'done';
      this.onUpdate();
      return q;
    }
    return null;
  }

  // 목표 도달 시 done이 아니라 completed(보고 가능)로 전환
  _markReportable() {
    const completed = [];
    this.quests.forEach(q => {
      if (q.state === 'active' && q.count >= q.goal) { q.state = 'completed'; completed.push(q); }
    });
    if (completed.length) this.onUpdate();
    return completed;
  }

  addKill(monsterType) {
    this.quests.forEach(q => {
      if (q.state === 'active' && q.type === 'kill' && q.target === monsterType) {
        q.count = Math.min(q.goal, q.count + 1);
      }
    });
    return this._markReportable();
  }

  updateCollect(itemCounts) {
    this.quests.forEach(q => {
      if (q.state === 'active' && q.type === 'collect') {
        q.count = Math.min(q.goal, itemCounts[q.target] || 0);
      }
    });
    return this._markReportable();
  }

  checkLevel(level) {
    this.quests.forEach(q => {
      if (q.state === 'active' && q.type === 'level') q.count = Math.min(q.goal, level);
    });
    return this._markReportable();
  }

  getActiveText() {
    const active = this.quests.filter(q => q.state === 'active' || q.state === 'completed');
    if (!active.length) return '수락한 의뢰가 없습니다 — NPC에게 말을 걸어보세요';
    return active.map(q => `${q.title} (${q.count}/${q.goal})${q.state === 'completed' ? ' 보고!' : ''}`).join(' · ');
  }

  // 사이드바 렌더 (클릭 상세 팝업용 data-qid 포함)
  render() {
    // v0.5: done(보수 수령 완료) 퀘스트는 추적기에서 제거
    const rows = this.quests.filter(q => q.state !== 'offered' && q.state !== 'done').map(q => {
      let style = '', badge = '';
      if (q.state === 'completed') { style = ' style="border-color:#FFD54F;color:#FFE082;"'; badge = ' <span style="color:#FFD54F;">▶ 보고!</span>'; }
      return `<div class="slot clickable" data-qid="${q.id}"${style}>${q.title} (${q.count}/${q.goal})${badge}</div>`;
    });
    return rows.join('') || '<div class="slot" style="color:#666;">아직 수락한 의뢰 없음 — NPC에게 E키 대화</div>';
  }
}
