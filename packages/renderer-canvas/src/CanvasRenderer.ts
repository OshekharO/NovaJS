import type { Renderer } from "@novajs-engine/core";

export class CanvasRenderer implements Renderer {
  private context: CanvasRenderingContext2D;

  width: number;
  height: number;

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

  clear(color: string): void {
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
        this.context.fillStyle = color;
        this.context.fillRect(x, y, width, height);
      }

      drawImage(
        image: CanvasImageSource,
        x: number,
        y: number,
        width?: number,
        height?: number
      ): void {
        if (width !== undefined && height !== undefined) {
          this.context.drawImage(image, x, y, width, height);
        } else {
          this.context.drawImage(image, x, y);
        }
      }

      resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
  }
}
