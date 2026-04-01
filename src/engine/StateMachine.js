// StateMachine.js — Gestion des états du jeu
// Cycle : MENU → PLAYING → MINIGAME → RESULTS → MENU
// Chaque état est une Scene avec : enter(), update(delta), render(ctx), exit()

export class StateMachine {
  #states      = new Map();
  #current     = null;
  #currentName = null;

  // Enregistre un état nommé
  addState(name, scene) {
    this.#states.set(name, scene);
  }

  // Transition vers un nouvel état (appelle exit() sur l'ancien, enter() sur le nouveau)
  transition(name) {
    this.#current?.exit();

    const next = this.#states.get(name);
    if (!next) throw new Error(`StateMachine : état inconnu "${name}"`);

    this.#current     = next;
    this.#currentName = name;
    this.#current.enter();
  }

  update(delta) { this.#current?.update(delta); }
  render(ctx)   { this.#current?.render(ctx);   }

  get currentName() { return this.#currentName; }
}
