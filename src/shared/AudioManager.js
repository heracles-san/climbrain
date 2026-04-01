// AudioManager.js — Gestion audio via Web Audio API
// TODO: implémenter à l'étape 9

export class AudioManager {
  #ctx = null;

  init() {
    this.#ctx = new AudioContext();
  }

  play(_soundId) {}
  playMusic(_trackId) {}
  stopMusic() {}
  setVolume(_value) {}
}
