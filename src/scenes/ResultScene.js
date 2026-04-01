// ResultScene.js — Score final + rang Climbrainer
// TODO: implémenter à l'étape 11 (Leaderboard + ResultScene + rang)

export class ResultScene {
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
    ctx.fillStyle = '#05050F';
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.font = '900 60px Orbitron, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#00FF8C';
    ctx.fillText('RÉSULTATS', 540, 960);
  }
}
