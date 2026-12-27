import { describe, it, expect } from "vitest";
import { ParticleSystem } from "./index.js";

describe("ParticleSystem", () => {
  it("spawns particles on burst", () => {
    const ps = new ParticleSystem();
    ps.emit({ x: 0, y: 0, burst: 5 }, 0);
    expect(ps.count).toBe(5);
  });

  it("removes dead particles on update", () => {
    const ps = new ParticleSystem();
    ps.emit({ x: 0, y: 0, burst: 3, life: 0.1 }, 0);
    ps.update(0.2);
    expect(ps.count).toBe(0);
  });

  it("clears particles", () => {
    const ps = new ParticleSystem();
    ps.emit({ x: 0, y: 0, burst: 4 }, 0);
    ps.clear();
    expect(ps.count).toBe(0);
  });
});
