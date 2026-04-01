// Camera.js — Scroll vertical, gestion du viewport
// TODO: implémenter à l'étape 3 (ClimbScene basique)

export class Camera {
  #x = 0;
  #y = 0;

  get x() { return this.#x; }
  get y() { return this.#y; }

  // Déplace la caméra vers une position cible
  moveTo(x, y) {
    this.#x = x;
    this.#y = y;
  }

  // Applique la transformation de caméra au contexte canvas
  apply(ctx) {
    ctx.save();
    ctx.translate(-this.#x, -this.#y);
  }

  restore(ctx) {
    ctx.restore();
  }
}
