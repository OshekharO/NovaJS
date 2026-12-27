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

export interface TilemapLike {
  tileWidth: number;
  tileHeight: number;
  isSolid(col: number, row: number): boolean;
}

export class Physics {
  gravity = new Vector2(0, 980);

  update(body: Body, delta: number): void {
    body.velocity = body.velocity.add(this.gravity.scale(delta));
    body.position = body.position.add(body.velocity.scale(delta));
  }

  resolveCollision(a: Body, b: Body): boolean {
    if (!aabbOverlap(a, b)) return false;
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

  resolveTilemap(body: Body, tilemap: TilemapLike): void {
    // Horizontal pass
    let minCol = Math.floor(body.position.x / tilemap.tileWidth);
    let maxCol = Math.floor((body.position.x + body.width - 1e-6) / tilemap.tileWidth);
    let minRow = Math.floor(body.position.y / tilemap.tileHeight);
    let maxRow = Math.floor((body.position.y + body.height - 1e-6) / tilemap.tileHeight);
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        if (!tilemap.isSolid(c, r)) continue;
        const tileX = c * tilemap.tileWidth;
        const overlapX = Math.min(body.position.x + body.width, tileX + tilemap.tileWidth) - Math.max(body.position.x, tileX);
        if (overlapX > 0) {
          if (body.velocity.x > 0) body.position.x -= overlapX;
          else if (body.velocity.x < 0) body.position.x += overlapX;
          body.velocity.x = 0;
        }
      }
    }
    // Vertical pass
    minCol = Math.floor(body.position.x / tilemap.tileWidth);
    maxCol = Math.floor((body.position.x + body.width - 1e-6) / tilemap.tileWidth);
    minRow = Math.floor(body.position.y / tilemap.tileHeight);
    maxRow = Math.floor((body.position.y + body.height - 1e-6) / tilemap.tileHeight);
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        if (!tilemap.isSolid(c, r)) continue;
        const tileY = r * tilemap.tileHeight;
        const overlapY = Math.min(body.position.y + body.height, tileY + tilemap.tileHeight) - Math.max(body.position.y, tileY);
        if (overlapY > 0) {
          if (body.velocity.y > 0) { body.position.y -= overlapY; }
          else if (body.velocity.y < 0) { body.position.y += overlapY; }
          body.velocity.y = 0;
        }
      }
    }
  }
}
