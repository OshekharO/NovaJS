import { describe, it, expect } from "vitest";
import { Vector2, Rect } from "./index.js";

describe("Vector2", () => {
  it("adds", () => {
    const a = new Vector2(1, 2);
    const b = new Vector2(3, 4);
    expect(a.add(b)).toEqual(new Vector2(4, 6));
  });
  it("normalizes", () => {
    const v = new Vector2(3, 4).normalize();
    expect(v.length()).toBeCloseTo(1);
  });
});

describe("Rect", () => {
  it("intersects", () => {
    const a = new Rect(0, 0, 10, 10);
    const b = new Rect(5, 5, 10, 10);
    expect(a.intersects(b)).toBe(true);
  });
  it("contains", () => {
    const r = new Rect(0, 0, 10, 10);
    expect(r.contains(5, 5)).toBe(true);
    expect(r.contains(20, 20)).toBe(false);
  });
});
