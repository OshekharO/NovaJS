import { Vector2 } from "@novajs-engine/math";

export interface Body {
  position: Vector2;
  velocity: Vector2;
  width: number;
  height: number;
}

export function aabbOverlap(a: Body, b: Body): boolean {
  return (
    a.position.x < b.position.x + b.width &&
    a.position.x + a.width > b.position.x &&
    a.position.y < b.position.y + b.height &&
    a.position.y + a.height > b.position.y
  );
}

export class Physics {
  gravity = new Vector2(0, 980);

  update(body: Body, delta: number): void {
    body.velocity = body.velocity.add(this.gravity.scale(delta));
    body.position = body.position.add(body.velocity.scale(delta));
  }

  resolveCollision(a: Body, b: Body): boolean {
    if (!aabbOverlap(a, b)) return false;
    // Simple push-out on smallest overlap axis
    const overlapX = Math.min(a.position.x + a.width, b.position.x + b.width) - Math.max(a.position.x, b.position.x);
    const overlapY = Math.min(a.position.y + a.height, b.position.y + b.height) - Math.max(a.position.y, b.position.y);
    if (overlapX < overlapY) {
      if (a.position.x < b.position.x) a.position.x -= overlapX;
      else a.position.x += overlapX;
      a.velocity.x = 0;
    } else {
      if (a.position.y < b.position.y) a.position.y -= overlapY;
      else a.position.y += overlapY;
      a.velocity.y = 0;
    }
    return true;
  }
}
