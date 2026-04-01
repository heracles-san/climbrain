// Leaderboard.js — Persistance des scores via LocalStorage
// TODO: implémenter à l'étape 11

const STORAGE_KEY = 'climbrain_leaderboard';

export class Leaderboard {
  #maxEntries;

  constructor(maxEntries = 10) {
    this.#maxEntries = maxEntries;
  }

  getAll() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  }

  add(_entry) {}
  clear()     { localStorage.removeItem(STORAGE_KEY); }
}
