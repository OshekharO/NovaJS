export interface AtlasFrame {
  x: number;
  y: number;
  w: number;
  h: number;
}

export class TextureAtlas {
  image: any;
  frames: Record<string, AtlasFrame>;

  constructor(image: any, frames: Record<string, AtlasFrame> = {}) {
    this.image = image;
    this.frames = frames;
  }

  getFrame(name: string): AtlasFrame | undefined {
    return this.frames[name];
  }

  draw(renderer: any, name: string, x: number, y: number, w?: number, h?: number): void {
    const f = this.frames[name];
    if (!f || !this.image) return;
    renderer.drawImage(this.image, f.x, f.y, f.w, f.h, x, y, w ?? f.w, h ?? f.h);
  }

  static fromJson(image: any, json: any): TextureAtlas {
    const frames: Record<string, AtlasFrame> = {};
    const list = json.frames ?? {};
    if (Array.isArray(list)) {
      for (const f of list) {
        frames[f.filename] = { x: f.frame.x, y: f.frame.y, w: f.frame.w, h: f.frame.h };
      }
    } else {
      for (const key of Object.keys(list)) {
        const f = list[key].frame ?? list[key];
        frames[key] = { x: f.x, y: f.y, w: f.w, h: f.h };
      }
    }
    return new TextureAtlas(image, frames);
  }
}
