import type { Renderer } from "@novajs-engine/core";

export class CanvasRenderer implements Renderer {
  private context: CanvasRenderingContext2D;

  width: number;
  height: number;

  private camera: { x: number; y: number; zoom: number } | null = null;
  private readonly onResize: () => void;
  private resolutionScale = 1;

  // Render batching state
  private batchColor: string | null = null;
  private hasBatch = false;

  private transparentCache = new Map<string, boolean>();

  private isTransparent(color: string): boolean {
    const cached = this.transparentCache.get(color);
    if (cached !== undefined) return cached;
    const c = color.toLowerCase();
    let result = false;
    if (c.includes("rgba")) {
      const m = c.match(/rgba\([^)]*,\s*([\d.]+)\s*\)/);
      if (m && parseFloat(m[1]) < 1) result = true;
    }
    if (!result && /^#[0-9a-f]{8}$/i.test(color)) {
      const alpha = parseInt(color.slice(7, 9), 16);
      if (alpha < 255) result = true;
    }
    if (!result && c === "transparent") result = true;
    this.transparentCache.set(color, result);
    return result;
  }

  private flushBatch(): void {
    if (this.hasBatch) {
      this.context.fill();
      this.hasBatch = false;
      this.batchColor = null;
    }
  }

  constructor(
    private canvas: HTMLCanvasElement,
    options: { width?: number; height?: number; responsive?: boolean; resolutionScale?: number } = {}
  ) {
    this.width = options.width ?? 800;
    this.height = options.height ?? 600;
    this.resolutionScale = options.resolutionScale ?? 1;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to initialize Canvas 2D renderer.");
    }

    this.context = context;

    this.resize(this.width, this.height);

    if (options.responsive !== false) {
      this.onResize = () => this.resize(this.canvas.clientWidth || this.width, this.canvas.clientHeight || this.height);
      window.addEventListener("resize", this.onResize);
    } else {
      this.onResize = () => {};
    }
  }

  setCamera(camera: { x: number; y: number; zoom: number } | null): void {
    this.camera = camera;
  }

  private transformResult = { x: 0, y: 0, s: 1 };

  private transform(x: number, y: number): { x: number; y: number; s: number } {
    const dpr = ((typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1) * this.resolutionScale;
    const zoom = this.camera?.zoom ?? 1;
    const cx = this.camera?.x ?? 0;
    const cy = this.camera?.y ?? 0;
    const r = this.transformResult;
    r.x = (x - cx) * zoom * dpr;
    r.y = (y - cy) * zoom * dpr;
    r.s = zoom * dpr;
    return r;
  }

  clear(color: string): void {
    this.flushBatch();
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.fillStyle = color;
    this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.batchColor = null;
  }

  fillRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string
  ): void {
    const t = this.transform(x, y);

    // Transparent colors cannot be batched (order/alpha matters).
    if (this.isTransparent(color)) {
      this.flushBatch();
      this.context.fillStyle = color;
      this.context.fillRect(t.x, t.y, width * t.s, height * t.s);
      return;
    }

    if (this.batchColor !== color) {
      this.flushBatch();
      this.batchColor = color;
      this.context.fillStyle = color;
      this.context.beginPath();
    }
    this.context.rect(t.x, t.y, width * t.s, height * t.s);
    this.hasBatch = true;
  }

  drawImage(
    image: CanvasImageSource,
    x: number,
    y: number,
    width?: number,
    height?: number
  ): void {
    this.flushBatch();
    const t = this.transform(x, y);
    if (width !== undefined && height !== undefined) {
      this.context.drawImage(image, t.x, t.y, width * t.s, height * t.s);
    } else {
      this.context.drawImage(image, t.x, t.y);
    }
  }

  drawText(
    text: string,
    x: number,
    y: number,
    color: string = "#ffffff",
    size: number = 16
  ): void {
    this.flushBatch();
    const dpr = ((typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1) * this.resolutionScale;
    const zoom = this.camera?.zoom ?? 1;
    const t = this.transform(x, y);
    this.context.fillStyle = color;
    this.context.font = `${size * zoom * dpr}px sans-serif`;
    this.context.fillText(text, t.x, t.y);
  }

  resize(width: number, height: number): void {
    this.flushBatch();
    this.width = width;
    this.height = height;
    const dpr = ((typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1) * this.resolutionScale;
    this.canvas.style.width = this.width + "px";
    this.canvas.style.height = this.height + "px";
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.batchColor = null;
  }

  flush(): void {
    this.flushBatch();
  }

  destroy(): void {
    this.flushBatch();
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.onResize);
    }
  }
}
