// BaseMinigame.js — Interface commune que chaque mini-jeu doit implémenter
// Pour ajouter un mini-jeu : étendre cette classe, l'enregistrer dans MinigameRunner
// Règle : doit émettre 'minigame:complete' avec { success: bool, score: int }

export class BaseMinigame {
  constructor(bus) {
    if (new.target === BaseMinigame) {
      throw new Error('BaseMinigame est une classe abstraite — ne pas instancier directement');
    }
    this.bus = bus;
  }

  // Appelé quand le mini-jeu démarre
  start() {
    throw new Error('start() doit être implémenté');
  }

  // Appelé à chaque frame
  update(_delta, _input) {
    throw new Error('update() doit être implémenté');
  }

  // Rendu sur le canvas
  render(_ctx) {
    throw new Error('render() doit être implémenté');
  }

  // Nettoyage des ressources
  destroy() {
    throw new Error('destroy() doit être implémenté');
  }

  // Utilitaire : émet le résultat et termine le mini-jeu
  complete(success, score) {
    this.bus.emit('minigame:complete', { success, score });
  }
}
