export class Camera {
  x = 0;
  y = 0;
  zoom = 1;
  rotation = 0;

  // Viewport size in screen pixels (used for follow/bounds)
  viewportWidth = 800;
  viewportHeight = 600;

  // World-space bounds the camera cannot leave
  private bounds: { x: number; y: number; w: number; h: number } | null = null;

  constructor(x = 0, y = 0, zoom = 1) {
    this.x = x; this.y = y; this.zoom = zoom;
  }

  setBounds(x: number, y: number, w: number, h: number): void {
    this.bounds = { x, y, w, h };
  }

  clearBounds(): void {
    this.bounds = null;
  }

  follow(targetX: number, targetY: number, smoothing = 0.1): void {
    const desiredX = targetX - this.viewportWidth / (2 * this.zoom);
    const desiredY = targetY - this.viewportHeight / (2 * this.zoom);
    this.x += (desiredX - this.x) * smoothing;
    this.y += (desiredY - this.y) * smoothing;
    this.clampToBounds();
  }

  private clampToBounds(): void {
    if (!this.bounds) return;
    const { x, y, w, h } = this.bounds;
    const maxX = x + w - this.viewportWidth / this.zoom;
    const maxY = y + h - this.viewportHeight / this.zoom;
    this.x = Math.max(x, Math.min(this.x, maxX));
    this.y = Math.max(y, Math.min(this.y, maxY));
  }

  worldToScreen(x: number, y: number): { x: number; y: number } {
    const cos = Math.cos(this.rotation);
    const sin = Math.sin(this.rotation);
    const dx = (x - this.x) * this.zoom;
    const dy = (y - this.y) * this.zoom;
    return {
      x: dx * cos - dy * sin,
      y: dx * sin + dy * cos,
    };
  }
}
