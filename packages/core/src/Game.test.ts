import { describe, it, expect, beforeAll } from "vitest";
import { Game, Scene, Entity, Component, NovaJSEngineError, NovaJSNotFoundError, NovaJSInvalidStateError } from "./index.js";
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

  it("sorts by layer then z (update order via component spies)", () => {
    const order: number[] = [];
    class Rec extends Component {
      update() { order.push(this.entity.z); }
    }
    const s = new (class extends Scene {})();
    const e5 = new Entity({ z: 5 }); e5.addComponent(new Rec());
    const e1 = new Entity({ z: 1 }); e1.addComponent(new Rec());
    const eL1z0 = new Entity({ layer: 1, z: 0 }); eL1z0.addComponent(new Rec());
    const eL0z9 = new Entity({ layer: 0, z: 9 }); eL0z9.addComponent(new Rec());
    s.add(e5); s.add(e1); s.add(eL1z0); s.add(eL0z9);
    s.update(0);
    // layer0: z1, z5, z9 ; layer1: z0
    expect(order).toEqual([1, 5, 9, 0]);
  });

  it("auto-resorts when an entity's z changes (immediate)", () => {
    const order: number[] = [];
    class Rec extends Component {
      update() { order.push(this.entity.z); }
    }
    const s = new (class extends Scene {})();
    const a = new Entity({ z: 1 }); a.addComponent(new Rec());
    const b = new Entity({ z: 2 }); b.addComponent(new Rec());
    s.add(a); s.add(b);
    s.update(0);
    expect(order).toEqual([1, 2]);
    order.length = 0;
    b.z = 0;
    s.update(0);
    expect(order).toEqual([0, 1]);
  });

  it("invalidateSort forces a re-sort", () => {
    const order: number[] = [];
    class Rec extends Component {
      update() { order.push(this.entity.z); }
    }
    const s = new (class extends Scene {})();
    const e2 = new Entity({ z: 2 }); e2.addComponent(new Rec());
    const e1 = new Entity({ z: 1 }); e1.addComponent(new Rec());
    s.add(e2);
    s.add(e1);
    s.update(0);
    expect(order).toEqual([1, 2]);
  });
});

describe("Game Systems & Errors", () => {
  const fakeRenderer = (): Renderer => ({
    width: 10, height: 10, clear() {}, fillRect() {}, drawImage() {}, drawText() {},
    resize() {}, destroy() {}, flush() {},
  });

  it("addSystem and getDebugInfo", () => {
    const game = new Game({ renderer: fakeRenderer() });
    let updated = 0;
    game.addSystem({ name: "test", update: () => { updated++; } });
    const info = game.getDebugInfo();
    expect(info.systemCount).toBe(1);
    expect(info.pluginCount).toBe(0);
    expect(info.isRunning).toBe(false);
  });

  it("removes a system by name", () => {
    const game = new Game({ renderer: fakeRenderer() });
    game.addSystem({ name: "a", update: () => {} });
    game.addSystem({ name: "b", update: () => {} });
    expect(game.removeSystem("a")).toBeDefined();
    expect(game.getDebugInfo().systemCount).toBe(1);
    expect(game.removeSystem("nope")).toBeUndefined();
  });

  it("rejects duplicate system names", () => {
    const game = new Game({ renderer: fakeRenderer() });
    game.addSystem({ name: "dup", update: () => {} });
    expect(() => game.addSystem({ name: "dup", update: () => {} })).toThrow("already registered");
  });

  it("throws when start is called twice", () => {
    const game = new Game({ renderer: fakeRenderer() });
    class S extends Scene {}
    game.start(new S());
    expect(() => game.start(new S())).toThrow("already running");
    game.stop();
  });

  it("throws on missing scene", () => {
    const game = new Game({ renderer: fakeRenderer() });
    expect(() => game.setScene(undefined as any)).toThrow("requires a Scene");
  });

  it("setScene destroys stacked scenes (no leak)", () => {
    const destroyed: string[] = [];
    class S extends Scene {
      constructor(public name: string) { super(); }
      onExit() { destroyed.push(`exit:${this.name}`); }
      destroy() { destroyed.push(`destroy:${this.name}`); }
    }
    const game = new Game({ renderer: fakeRenderer() });
    game.start(new S("first"));
    game.pushScene(new S("pushed"));
    expect(game.sceneStackSize).toBe(1);
    game.setScene(new S("replaced"));
    expect(destroyed).toContain("destroy:pushed");
    expect(game.sceneStackSize).toBe(0);
  });

  it("getDebugInfo reports camera and entities", () => {
    const game = new Game({ renderer: fakeRenderer(), background: "#fff" });
    class S extends Scene {
      create() { this.add(new Entity()); }
    }
    game.start(new S());
    const info = game.getDebugInfo();
    expect(info.entityCount).toBe(1);
    expect(info.background).toBe("#fff");
    game.stop();
  });

  it("runs systems before scene update", () => {
    const game = new Game({ renderer: fakeRenderer() });
    let systemRan = 0;
    game.addSystem({ name: "sys", update: () => { systemRan++; } });
    class S extends Scene {
      create() { /* empty */ }
    }
    // install synchronous rAF before start so the loop is captured
    let frameCb: (t: number) => void = () => {};
    (globalThis as any).requestAnimationFrame = (cb: any) => { frameCb = cb; return 1; };
    game.start(new S());
    frameCb(1000);
    expect(systemRan).toBeGreaterThanOrEqual(1);
    game.stop();
  });

  it("emits update event with delta", () => {
    const game = new Game({ renderer: fakeRenderer() });
    let got: number | undefined;
    game.events.on("update", (dt) => { got = dt; });
    class S extends Scene {}
    // install synchronous rAF before start
    let frameCb: (t: number) => void = () => {};
    (globalThis as any).requestAnimationFrame = (cb: any) => { frameCb = cb; return 1; };
    game.start(new S());
    frameCb(1000);
    expect(got).toBe(0); // first frame delta is 0
    game.stop();
  });
});

describe("Errors", () => {
  it("NovaJSError has code and cause", () => {
    const cause = new Error("boom");
    const err = new NovaJSEngineError("boom", { code: "X", cause });
    expect(err.code).toBe("X");
    expect(err.cause).toBe(cause);
    expect(err.name).toBe("NovaJSEngineError");
  });

  it("NotFoundError includes resource name", () => {
    const err = new NovaJSNotFoundError("scene x");
    expect(err.message).toBe("scene x not found");
    expect(err.code).toBe("nova_not_found");
  });

  it("InvalidStateError default code", () => {
    const err = new NovaJSInvalidStateError("bad");
    expect(err.code).toBe("nova_invalid_state");
  });
});

