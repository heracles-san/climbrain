// EventBus.js — Pub/sub interne, découplage total entre modules
// Aucun module ne doit importer directement un autre module métier — tout passe par ici

export class EventBus {
  #listeners = new Map();

  // Abonnement à un événement
  on(event, callback) {
    if (!this.#listeners.has(event)) {
      this.#listeners.set(event, new Set());
    }
    this.#listeners.get(event).add(callback);
  }

  // Désabonnement
  off(event, callback) {
    this.#listeners.get(event)?.delete(callback);
  }

  // Émission d'un événement avec données optionnelles
  emit(event, data) {
    this.#listeners.get(event)?.forEach((cb) => cb(data));
  }
}
