// Zone.js — Segment de niveau : 'climb' (normal) ou 'minigame' (épreuve)
// TODO: implémenter à l'étape 5

export class Zone {
  constructor(type, startY, endY, data = {}) {
    this.type   = type;   // 'climb' | 'minigame'
    this.startY = startY;
    this.endY   = endY;
    this.data   = data;
  }
}
