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

  resize(width: number, height: number): void;
}
