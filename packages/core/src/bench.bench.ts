import { bench, describe } from "vitest";
import { Game, Scene, Entity } from "./index.js";

describe("Game benchmarks", () => {
  bench("create 1000 entities", () => {
    const entities = [];
    for (let i = 0; i < 1000; i++) {
      entities.push(new Entity({ x: i, y: i }));
    }
  });

  bench("scene update 100 entities", () => {
    class S extends Scene {}
    const scene = new S();
    for (let i = 0; i < 100; i++) scene.add(new Entity({ x: i, y: i }));
    scene.update(0.016);
  });
});
