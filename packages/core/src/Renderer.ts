export interface Renderer {
  readonly width: number;
  readonly height: number;

  clear(color: string): void;

  fillRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string
  ): void;

  drawImage(
    image: CanvasImageSource,
    x: number,
    y: number,
    width?: number,
    height?: number
  ): void;

  drawText(
    text: string,
    x: number,
    y: number,
    color?: string,
    size?: number
  ): void;

  resize(width: number, height: number): void;

  destroy(): void;

  // Flush any batched draw commands to the canvas.
  flush(): void;
}
