import { describe, it, expect } from "vitest";
import { Vector2 } from "@novajs-engine/math";
import { Physics, aabbOverlap } from "./index.js";

describe("aabbOverlap", () => {
  it("detects overlap", () => {
    const a = { position: { x: 0, y: 0 }, velocity: { x: 0, y: 0 }, width: 10, height: 10 };
    const b = { position: { x: 5, y: 5 }, velocity: { x: 0, y: 0 }, width: 10, height: 10 };
    expect(aabbOverlap(a as any, b as any)).toBe(true);
  });
  it("returns false when separated", () => {
    const a = { position: { x: 0, y: 0 }, velocity: { x: 0, y: 0 }, width: 10, height: 10 };
    const b = { position: { x: 20, y: 20 }, velocity: { x: 0, y: 0 }, width: 10, height: 10 };
    expect(aabbOverlap(a as any, b as any)).toBe(false);
  });
});

describe("Physics", () => {
  it("applies gravity", () => {
    const p = new Physics();
    const body = { position: new Vector2(0, 0), velocity: new Vector2(0, 0), width: 10, height: 10 };
    p.update(body as any, 0.1);
    expect(body.velocity.y).toBeCloseTo(98, 5);
    expect(body.position.y).toBeCloseTo(9.8, 5);
  });
  it("resolveCollision pushes out", () => {
    const p = new Physics();
    const a = { position: { x: 0, y: 0 }, velocity: { x: 5, y: 0 }, width: 10, height: 10 };
    const b = { position: { x: 5, y: 0 }, velocity: { x: 0, y: 0 }, width: 10, height: 10 };
    const hit = p.resolveCollision(a as any, b as any);
    expect(hit).toBe(true);
    expect(a.velocity.x).toBe(0);
  });
});
