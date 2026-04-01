// AssetLoader.js — Chargement et cache des assets (sprites, sons)
// TODO: implémenter quand les assets visuels seront disponibles

export class AssetLoader {
  #cache = new Map();

  async loadImage(path) {
    if (this.#cache.has(path)) return this.#cache.get(path);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload  = () => { this.#cache.set(path, img); resolve(img); };
      img.onerror = reject;
      img.src     = path;
    });
  }

  get(path) { return this.#cache.get(path) ?? null; }
}
