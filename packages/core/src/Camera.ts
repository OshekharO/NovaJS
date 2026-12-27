export class Camera {
  x = 0;
  y = 0;
  zoom = 1;

  constructor(x = 0, y = 0, zoom = 1) {
    this.x = x; this.y = y; this.zoom = zoom;
  }

  worldToScreen(x: number, y: number): { x: number; y: number } {
    return { x: (x - this.x) * this.zoom, y: (y - this.y) * this.zoom };
  }
}
