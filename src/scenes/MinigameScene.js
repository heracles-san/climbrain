// MinigameScene.js — Overlay mini-jeu pendant l'ascension
// TODO: implémenter à l'étape 6 (MinigameRunner + ReflexGate)

export class MinigameScene {
  #ctx; #bus; #sm;

  constructor(ctx, bus, sm) {
    this.#ctx = ctx;
    this.#bus = bus;
    this.#sm  = sm;
  }

  enter()          {}
  exit()           {}
  update(_delta)   {}

  render(ctx) {
    ctx.fillStyle = 'rgba(5, 5, 15, 0.92)';
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.font = '900 60px Orbitron, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#B400FF';
    ctx.fillText('MINI-JEU', 540, 960);
  }
}
