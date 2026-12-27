import { describe, it, expect } from "vitest";
import { Physics, type Body } from "./index.js";
import { Vector2 } from "@novajs-engine/math";

describe("Physics", () => {
  it("applies gravity", () => {
    const p = new Physics();
    const body: Body = { position: new Vector2(0, 0), velocity: new Vector2(0, 0), width: 10, height: 10 };
    p.update(body, 1);
    expect(body.velocity.y).toBeGreaterThan(0);
    expect(body.position.y).toBeGreaterThan(0);
  });
  it("detects aabb overlap", () => {
    const p = new Physics();
    const a: Body = { position: new Vector2(0, 0), velocity: new Vector2(0, 0), width: 10, height: 10 };
    const b: Body = { position: new Vector2(5, 5), velocity: new Vector2(0, 0), width: 10, height: 10 };
    expect(p.resolveCollision(a, b)).toBe(true);
  });
});
