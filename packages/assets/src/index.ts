export type Asset = HTMLImageElement | AudioBuffer | any;

export class Assets {
  private cache = new Map<string, any>();

  async loadImage(src: string): Promise<HTMLImageElement> {
    if (this.cache.has(src)) return this.cache.get(src);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { this.cache.set(src, img); resolve(img); };
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = src;
    });
  }

  async loadJson(src: string): Promise<any> {
    if (this.cache.has(src)) return this.cache.get(src);
    const res = await fetch(src);
    if (!res.ok) throw new Error(`Assets: failed to load JSON "${src}" (${res.status}).`);
    const data = await res.json();
    this.cache.set(src, data);
    return data;
  }

  get<T = any>(key: string): T | undefined { return this.cache.get(key); }
  has(key: string) { return this.cache.has(key); }
  clear() { this.cache.clear(); }
}

export { TextureAtlas } from "./TextureAtlas.js";
export type { AtlasFrame } from "./TextureAtlas.js";
