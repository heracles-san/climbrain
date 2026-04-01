// GridManager.js — Grille de cases au sol, fonctionne en parallèle de l'ascension
// Modes : 'reactive' (cases s'allument en temps réel) | 'memory' (pattern puis cache)
// Émet : grid:success / grid:miss via EventBus
// TODO: implémenter à l'étape 4

export class GridManager {
  #bus;
  #mode = 'reactive';

  constructor(bus) {
    this.#bus = bus;
  }

  setMode(mode) { this.#mode = mode; }

  update(_delta) {}
  render(_ctx)   {}
  destroy()      {}
}
