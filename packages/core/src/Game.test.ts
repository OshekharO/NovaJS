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
    drawText() {},
    resize() {},
    destroy() {},
    flush() {},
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

  it("setScene destroys previous scene entities", () => {
    const game = new Game({ renderer: fakeRenderer() });
    let destroyed = 0;
    class S extends Scene {
      create() {
        const e = new Entity();
        e.addComponent(new (class extends Component { onDestroy() { destroyed++; } })());
        this.add(e);
      }
    }
    game.start(new S());
    game.setScene(new S());
    expect(destroyed).toBe(1);
    game.stop();
  });

  it("stop destroys current scene entities", () => {
    const game = new Game({ renderer: fakeRenderer() });
    let destroyed = 0;
    class S extends Scene {
      create() {
        const e = new Entity();
        e.addComponent(new (class extends Component { onDestroy() { destroyed++; } })());
        this.add(e);
      }
    }
    game.start(new S());
    game.stop();
    expect(destroyed).toBe(1);
  });

  it("emits scene events", () => {
    const game = new Game({ renderer: fakeRenderer() });
    const events: string[] = [];
    game.events.on("scene:start", () => events.push("start"));
    game.events.on("scene:change", () => events.push("change"));
    game.events.on("scene:stop", () => events.push("stop"));
    class S extends Scene {}
    game.start(new S());
    game.setScene(new S());
    game.stop();
    expect(events).toEqual(["start", "change", "stop"]);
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

  it("skips disabled components", () => {
    const e = new Entity();
    let called = 0;
    const c = new (class extends Component { update() { called++; } })();
    e.addComponent(c);
    c.enabled = false;
    e.update(0.1);
    expect(called).toBe(0);
  });

  it("calls onDestroy on removeComponent", () => {
    const e = new Entity();
    let destroyed = 0;
    const c = new (class extends Component { onDestroy() { destroyed++; } })();
    e.addComponent(c);
    e.removeComponent(c);
    expect(destroyed).toBe(1);
  });

  it("calls onDestroy on entity destroy", () => {
    const e = new Entity();
    let destroyed = 0;
    e.addComponent(new (class extends Component { onDestroy() { destroyed++; } })());
    e.destroy();
    expect(destroyed).toBe(1);
  });
});

describe("Scene", () => {
  it("remove filters entity", () => {
    const s = new (class extends Scene {})();
    const e = new Entity();
    s.add(e);
    s.remove(e);
    expect((s as any).entities).toHaveLength(0);
  });

  it("destroy clears entities", () => {
    const s = new (class extends Scene {})();
    s.add(new Entity());
    s.destroy();
    expect((s as any).entities).toHaveLength(0);
  });
});

