// main.js — Bootstrap : initialisation du canvas, des scènes et de la boucle de jeu

import { GameLoop }    from './engine/GameLoop.js';
import { StateMachine } from './engine/StateMachine.js';
import { EventBus }    from './engine/EventBus.js';
import { MenuScene }   from './scenes/MenuScene.js';
import { ClimbScene }  from './scenes/ClimbScene.js';

const LOGICAL_W = 1080;
const LOGICAL_H = 1920;

// Initialisation du canvas (résolution logique portrait fixe)
const canvas  = document.getElementById('gameCanvas');
canvas.width  = LOGICAL_W;
canvas.height = LOGICAL_H;
const ctx = canvas.getContext('2d');

// Scale automatique vers la résolution physique en conservant le ratio portrait
function resize() {
  const scale = Math.min(
    window.innerWidth  / LOGICAL_W,
    window.innerHeight / LOGICAL_H
  );
  canvas.style.width  = `${Math.round(LOGICAL_W * scale)}px`;
  canvas.style.height = `${Math.round(LOGICAL_H * scale)}px`;
}
window.addEventListener('resize', resize);
resize();

// Attente du chargement des polices pour éviter le flash de fallback
await document.fonts.ready;

// ─── Instances partagées ────────────────────────────────────────
const bus = new EventBus();
const sm  = new StateMachine();

// ─── Enregistrement des scènes ──────────────────────────────────
sm.addState('MENU',    new MenuScene(ctx, bus, sm, canvas));
sm.addState('PLAYING', new ClimbScene(ctx, bus, sm, canvas));

// ─── Démarrage ──────────────────────────────────────────────────
sm.transition('MENU');

const loop = new GameLoop((delta) => {
  ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  sm.update(delta);
  sm.render(ctx);
});

loop.start();
