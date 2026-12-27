import type { Renderer } from "@novajs-engine/core";

export class CanvasRenderer implements Renderer {
  private context: CanvasRenderingContext2D;

  width: number;
  height: number;

  private camera: { x: number; y: number; zoom: number } | null = null;

  constructor(
    private canvas: HTMLCanvasElement,
    options: { width?: number; height?: number } = {}
  ) {
    this.width = options.width ?? 800;
    this.height = options.height ?? 600;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to initialize Canvas 2D renderer.");
    }

    this.context = context;

    this.resize(this.width, this.height);
  }

  setCamera(camera: { x: number; y: number; zoom: number } | null): void {
    this.camera = camera;
  }

  private transform(x: number, y: number): { x: number; y: number; s: number } {
    const zoom = this.camera?.zoom ?? 1;
    const cx = this.camera?.x ?? 0;
    const cy = this.camera?.y ?? 0;
    return { x: (x - cx) * zoom, y: (y - cy) * zoom, s: zoom };
  }

  clear(color: string): void {
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.fillStyle = color;
    this.context.fillRect(0, 0, this.width, this.height);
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

      resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
  }
}
