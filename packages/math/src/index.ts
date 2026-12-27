export class Vector2 {
  constructor(public x = 0, public y = 0) {}

  static zero() { return new Vector2(0, 0); }

  add(v: Vector2) { return new Vector2(this.x + v.x, this.y + v.y); }
  sub(v: Vector2) { return new Vector2(this.x - v.x, this.y - v.y); }
  scale(s: number) { return new Vector2(this.x * s, this.y * s); }
  length() { return Math.hypot(this.x, this.y); }
  normalize() {
    const l = this.length() || 1;
    return new Vector2(this.x / l, this.y / l);
  }
  clone() { return new Vector2(this.x, this.y); }
  equals(v: Vector2) { return this.x === v.x && this.y === v.y; }
}

export class Rect {
  constructor(public x = 0, public y = 0, public width = 0, public height = 0) {}
  contains(px: number, py: number) {
    return px >= this.x && px <= this.x + this.width && py >= this.y && py <= this.y + this.height;
  }
  intersects(r: Rect) {
    return this.x < r.x + r.width && this.x + this.width > r.x && this.y < r.y + r.height && this.y + this.height > r.y;
  }
}
