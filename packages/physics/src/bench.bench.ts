import { bench, describe } from "vitest";
import { Physics } from "./index.js";

describe("Physics benchmarks", () => {
  bench("aabbOverlap 1000 pairs", () => {
    const bodies = [];
    for (let i = 0; i < 1000; i++) {
      bodies.push({ position: { x: i, y: i }, velocity: { x: 0, y: 0 }, width: 10, height: 10 });
    }
    const p = new Physics();
    for (let i = 0; i < 999; i++) {
      p.resolveCollision(bodies[i] as any, bodies[i + 1] as any);
    }
  });
});
