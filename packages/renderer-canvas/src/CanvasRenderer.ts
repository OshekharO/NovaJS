import type { Renderer } from "@novajs-engine/core";

export class CanvasRenderer implements Renderer {
  private context: CanvasRenderingContext2D;

  width: number;
  height: number;

  private camera: { x: number; y: number; zoom: number } | null = null;
  private readonly onResize: () => void;

  constructor(
    private canvas: HTMLCanvasElement,
    options: { width?: number; height?: number; responsive?: boolean } = {}
  ) {
    this.width = options.width ?? 800;
    this.height = options.height ?? 600;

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

  private transform(x: number, y: number): { x: number; y: number; s: number } {
    const dpr = (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1;
    const zoom = this.camera?.zoom ?? 1;
    const cx = this.camera?.x ?? 0;
    const cy = this.camera?.y ?? 0;
    return { x: (x - cx) * zoom * dpr, y: (y - cy) * zoom * dpr, s: zoom * dpr };
  }

  clear(color: string): void {
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.fillStyle = color;
    this.context.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  fillRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string
  ): void {
    const t = this.transform(x, y);
    this.context.fillStyle = color;
    this.context.fillRect(t.x, t.y, width * t.s, height * t.s);
  }

  drawImage(
    image: CanvasImageSource,
    x: number,
    y: number,
    width?: number,
    height?: number
  ): void {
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
    const dpr = (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1;
    const zoom = this.camera?.zoom ?? 1;
    const t = this.transform(x, y);
    this.context.fillStyle = color;
    this.context.font = `${size * zoom * dpr}px sans-serif`;
    this.context.fillText(text, t.x, t.y);
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    const dpr = (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1;
    this.canvas.style.width = this.width + "px";
    this.canvas.style.height = this.height + "px";
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.context.setTransform(1, 0, 0, 1, 0, 0);
  }

  destroy(): void {
    window.removeEventListener("resize", this.onResize);
  }
}
