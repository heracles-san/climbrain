// Player.js — État, position, animations du joueur
// RÈGLE : tous les personnages partagent cette même logique
// TODO: implémenter à l'étape 3 (ClimbScene basique)

export class Player {
  #x; #y;
  #character;
  #velocityY = 0;

  constructor(character, startX, startY) {
    this.#character = character;
    this.#x = startX;
    this.#y = startY;
  }

  get x()         { return this.#x; }
  get y()         { return this.#y; }
  get character() { return this.#character; }

  update(_delta, _input) {}

  render(_ctx) {}
}
