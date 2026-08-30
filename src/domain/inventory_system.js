export class InventorySystem {
  constructor(count = 6, onUpdate) {
    this.slots = Array.from({ length: count }, () => null);
    this.gold = 0;
    this.onUpdate = onUpdate || (() => {});
  }
  addItem(item) {
    const empty = this.slots.findIndex(s => s === null);
    if (empty >= 0) {
      this.slots[empty] = item;
      this.onUpdate();
      return true;
    }
    return false;
  }
  addGold(amount) {
    this.gold += amount;
    this.onUpdate();
  }
  isFull() {
    return this.slots.every(s => s !== null);
  }
}
