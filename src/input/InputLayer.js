// InputLayer.js — Abstraction capteur : keyboard fallback + MediaPipe Pose
// TODO: implémenter à l'étape 2 (fallback clavier) puis étape 10 (MediaPipe)
// RÈGLE : aucune référence directe à navigator.mediaDevices en dehors de ce fichier

export class InputLayer {
  // Interface unifiée exposée aux autres modules
  get state() {
    return {
      bodyLeft:  false,
      bodyRight: false,
      bodyUp:    false,
      jump:      false,
      poseData:  null,
    };
  }

  start() {}
  stop()  {}
}
