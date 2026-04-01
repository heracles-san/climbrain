// ClimbScene.js — Scène principale d'ascension dans le Peak Portal
// TODO: implémenter à l'étape 3 (personnage qui monte, caméra qui suit, fond néon)

export class ClimbScene {
  #ctx;
  #bus;
  #sm;
  #canvas;
  #character = null;
  #onKeyDown;

  constructor(ctx, bus, sm, canvas) {
    this.#ctx    = ctx;
    this.#bus    = bus;
    this.#sm     = sm;
    this.#canvas = canvas;

    // Écoute la sélection du personnage depuis MenuScene
    bus.on('menu:characterSelected', (char) => { this.#character = char; });
  }

  enter() {
    this.#onKeyDown = (e) => {
      if (e.key === 'Escape') this.#sm.transition('MENU');
    };
    window.addEventListener('keydown', this.#onKeyDown);
  }

  exit() {
    window.removeEventListener('keydown', this.#onKeyDown);
  }

  update(_delta) {}

  render(ctx) {
    const W = 1080, H = 1920;

    // Fond
    ctx.fillStyle = '#05050F';
    ctx.fillRect(0, 0, W, H);

    // Grille de fond
    ctx.save();
    ctx.strokeStyle = 'rgba(0,240,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y <= H; y += 80) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.restore();

    // Message principal
    ctx.save();
    ctx.textAlign  = 'center';
    ctx.shadowColor = '#00F0FF';
    ctx.shadowBlur  = 20;
    ctx.font        = '900 72px Orbitron, monospace';
    ctx.fillStyle   = '#00F0FF';
    ctx.fillText('ASCENSION', W / 2, 780);
    ctx.fillText('EN COURS…', W / 2, 880);
    ctx.shadowBlur = 0;

    // Personnage sélectionné
    if (this.#character) {
      ctx.font      = '700 50px Orbitron, monospace';
      ctx.fillStyle = this.#character.palette.primary;
      ctx.shadowColor = this.#character.palette.primary;
      ctx.shadowBlur  = 15;
      ctx.fillText(this.#character.name.toUpperCase(), W / 2, 1000);
      ctx.shadowBlur = 0;
      ctx.font      = '400 28px Orbitron, monospace';
      ctx.fillStyle = '#DCE8FF';
      ctx.fillText(this.#character.role, W / 2, 1060);
    }

    ctx.font      = 'italic 22px Orbitron, monospace';
    ctx.fillStyle = 'rgba(220,232,255,0.35)';
    ctx.fillText('[Étape 3 — À implémenter]', W / 2, 1180);

    ctx.font      = '400 22px Orbitron, monospace';
    ctx.fillStyle = 'rgba(220,232,255,0.25)';
    ctx.fillText('ESC — retour au menu', W / 2, 1280);

    ctx.restore();
  }
}
