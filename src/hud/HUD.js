// HUD.js — Score, altitude, timer mini-jeu — affiché en permanence pendant l'ascension
// TODO: implémenter à l'étape 7

export class HUD {
  #bus;
  #score    = 0;
  #altitude = 0;

  constructor(bus) {
    this.#bus = bus;
    bus.on('grid:success',       ({ points }) => { this.#score += points; });
    bus.on('minigame:complete',  ({ score })  => { this.#score += score; });
  }

  setAltitude(pct) { this.#altitude = pct; }

  render(_ctx) {}
}
