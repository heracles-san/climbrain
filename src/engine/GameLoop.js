// GameLoop.js — Boucle principale : requestAnimationFrame + calcul du delta time

export class GameLoop {
  #lastTime = 0;
  #running  = false;
  #onTick;

  constructor(onTick) {
    this.#onTick = onTick;
  }

  start() {
    this.#running  = true;
    this.#lastTime = performance.now();
    requestAnimationFrame((t) => this.#tick(t));
  }

  stop() {
    this.#running = false;
  }

  #tick(timestamp) {
    if (!this.#running) return;

    // Delta en secondes, capé à 100ms pour éviter le spiral of death
    const delta = Math.min((timestamp - this.#lastTime) / 1000, 0.1);
    this.#lastTime = timestamp;

    this.#onTick(delta);

    requestAnimationFrame((t) => this.#tick(t));
  }
}
