export interface AtlasFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  rotated?: boolean;
  trimmed?: boolean;
  sourceW?: number;
  sourceH?: number;
  spriteX?: number;
  spriteY?: number;
  pivotX?: number;
  pivotY?: number;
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
    const srcW = f.rotated ? f.h : f.w;
    const srcH = f.rotated ? f.w : f.h;
    const drawW = w ?? (f.sourceW ?? f.w);
    const drawH = h ?? (f.sourceH ?? f.h);
    const offX = (f.spriteX ?? 0) - (f.pivotX ?? 0.5) * drawW + (f.pivotX ?? 0.5) * f.w;
    const offY = (f.spriteY ?? 0) - (f.pivotY ?? 0.5) * drawH + (f.pivotY ?? 0.5) * f.h;
    renderer.drawImage(this.image, f.x, f.y, srcW, srcH, x + offX, y + offY, drawW, drawH);
  }

  static fromJson(image: any, json: any): TextureAtlas {
    const frames: Record<string, AtlasFrame> = {};
    const list = json.frames ?? {};
    if (Array.isArray(list)) {
      for (const f of list) {
        const fr = f.frame ?? f;
        const ss = f.spriteSourceSize ?? {};
        const src = f.sourceSize ?? {};
        frames[f.filename ?? f.name] = {
          x: fr.x, y: fr.y,
          w: fr.w, h: fr.h,
          rotated: !!f.rotated,
          trimmed: !!f.trimmed,
          sourceW: src.w, sourceH: src.h,
          spriteX: ss.x ?? 0, spriteY: ss.y ?? 0,
          pivotX: f.pivot?.x ?? 0.5,
          pivotY: f.pivot?.y ?? 0.5,
        };
      }
    } else {
      for (const key of Object.keys(list)) {
        const f = list[key];
        const fr = f.frame ?? f;
        const ss = f.spriteSourceSize ?? {};
        const src = f.sourceSize ?? {};
        frames[key] = {
          x: fr.x, y: fr.y,
          w: fr.w, h: fr.h,
          rotated: !!f.rotated,
          trimmed: !!f.trimmed,
          sourceW: src.w, sourceH: src.h,
          spriteX: ss.x ?? 0, spriteY: ss.y ?? 0,
          pivotX: f.pivot?.x ?? 0.5,
          pivotY: f.pivot?.y ?? 0.5,
        };
      }
    }
    return new TextureAtlas(image, frames);
  }
}
