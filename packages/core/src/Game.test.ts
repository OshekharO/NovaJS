import { describe, it, expect, beforeAll } from "vitest";
import { Game, Scene, Entity, Component } from "./index.js";
import type { Renderer } from "./Renderer.js";

beforeAll(() => {
  (globalThis as any).requestAnimationFrame = (cb: any) => setTimeout(cb, 0) as any;
  (globalThis as any).cancelAnimationFrame = (id: any) => clearTimeout(id);
});

function fakeRenderer(): Renderer {
  return {
    width: 10,
    height: 10,
    clear() {},
    fillRect() {},
    drawImage() {},
    resize() {},
  };
}

describe("Game", () => {
  it("starts and stops", () => {
    const game = new Game({ renderer: fakeRenderer(), background: "#000" });
    class S extends Scene {}
    game.start(new S());
    expect(game.isRunning).toBe(true);
    game.stop();
    expect(game.isRunning).toBe(false);
  });
});

describe("Entity", () => {
  it("applies component updates", () => {
    const e = new Entity({ x: 0, y: 0 });
    let called = 0;
    class C extends Component { update() { called++; } }
    e.addComponent(new C());
    e.update(0.1);
    expect(called).toBe(1);
  });
});
