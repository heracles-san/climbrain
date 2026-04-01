// MinigameRunner.js — Chargeur, timer et gestion du résultat des mini-jeux
// Émet : minigame:complete { success: bool, score: int }
// Pour ajouter un mini-jeu : créer un fichier dans /minigames/, l'enregistrer ici
// TODO: implémenter à l'étape 6

import { ReflexGate  } from './ReflexGate.js';
import { GhostRun    } from './GhostRun.js';
import { CipherLock  } from './CipherLock.js';

// Registre des mini-jeux disponibles
const REGISTRY = {
  reflexgate:  ReflexGate,
  ghostrun:    GhostRun,
  cipherlock:  CipherLock,
};

export class MinigameRunner {
  #bus;
  #current = null;

  constructor(bus) {
    this.#bus = bus;
  }

  // Lance un mini-jeu par son identifiant
  launch(_id, _ctx, _input) {}

  update(_delta, _input) { this.#current?.update(_delta, _input); }
  render(_ctx)           { this.#current?.render(_ctx); }
  destroy()              { this.#current?.destroy(); this.#current = null; }
}
