import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";
import { Input, GamepadInput, ActionMap } from "./index.js";

// Minimal DOM mocking for Input which accesses window/document
beforeEach(() => {
  const listeners: Record<string, any[]> = {};
  (globalThis as any).window = {
    addEventListener: vi.fn((name: string, handler: any) => {
      (listeners[name] = listeners[name] || []).push(handler);
    }),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
    _listeners: listeners,
  };
  (globalThis as any).document = {
    querySelector: vi.fn(() => null),
  };
  Object.defineProperty(globalThis, "navigator", {
    value: { getGamepads: vi.fn(() => []) },
    configurable: true,
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

function simulateKeyDown(key: string) {
  const listeners: any = (globalThis as any).window._listeners;
  const handlers = listeners["keydown"] ?? [];
  for (const h of handlers) h({ key });
}

function simulateKeyUp(key: string) {
  const listeners: any = (globalThis as any).window._listeners;
  const handlers = listeners["keyup"] ?? [];
  for (const h of handlers) h({ key });
}

describe("ActionMap", () => {
  let input: Input;

  beforeEach(() => {
    input = new Input(window);
  });

  it("binds and triggers a keyboard action", () => {
    const am = new ActionMap(input);
    am.bind("jump", { type: "key", code: " " });

    simulateKeyDown(" ");
    expect(am.isDown("jump")).toBe(true);
    expect(am.wasPressed("jump")).toBe(true);
    input.endFrame();
    expect(am.wasPressed("jump")).toBe(false);
  });

  it("supports multiple bindings per action", () => {
    const am = new ActionMap(input);
    am.bind("move-left", { type: "key", code: "arrowleft" }, { type: "key", code: "a" });

    simulateKeyDown("ArrowLeft");
    expect(am.isDown("move-left")).toBe(true);

    input.endFrame();
    simulateKeyDown("a");
    expect(am.isDown("move-left")).toBe(true);
  });

  it("unbinds a specific input", () => {
    const am = new ActionMap(input);
    am.bind("jump", { type: "key", code: " " }, { type: "key", code: "arrowup" });

    am.unbind("jump", { type: "key", code: " " });
    expect(am.getBindings("jump")).toHaveLength(1);
    expect(am.getBindings("jump")[0]?.code).toBe("arrowup");
  });

  it("clears all bindings for an action", () => {
    const am = new ActionMap(input);
    am.bind("jump", { type: "key", code: " " });
    am.clear("jump");
    expect(am.getBindings("jump")).toHaveLength(0);
    expect(am.isDown("jump")).toBe(false);
  });

  it("replaces all bindings via setBinding", () => {
    const am = new ActionMap(input);
    am.bind("jump", { type: "key", code: " " });
    am.setBinding("jump", { type: "key", code: "arrowup" });

    expect(am.getBindings("jump")).toHaveLength(1);
    expect(am.getBindings("jump")[0]?.code).toBe("arrowup");
  });

  it("lists all registered actions", () => {
    const am = new ActionMap(input);
    am.bind("jump", { type: "key", code: " " });
    am.bind("pause", { type: "key", code: "escape" });

    expect(am.actions).toContain("jump");
    expect(am.actions).toContain("pause");
  });

  it("gamepad binding works when gamepad is connected", () => {
    const gamepad = new GamepadInput(0);
    const mockPad = {
      buttons: [{ pressed: true }, { pressed: false }],
      axes: [0.8, 0],
    } as unknown as Gamepad;
    vi.spyOn(navigator, "getGamepads").mockReturnValue([mockPad] as Gamepad[]);

    const am = new ActionMap(input, gamepad);
    am.bind("jump", { type: "gamepad-button", code: "0" });

    expect(gamepad.connected).toBe(true);
    expect(am.isDown("jump")).toBe(true);
  });

  it("gamepad axis binding with threshold", () => {
    const gamepad = new GamepadInput(0);
    const mockPad = {
      buttons: [],
      axes: [-0.8, 0],
    } as unknown as Gamepad;
    vi.spyOn(navigator, "getGamepads").mockReturnValue([mockPad] as Gamepad[]);

    const am = new ActionMap(input, gamepad);
    am.bind("move-left", { type: "gamepad-axis", code: "0:neg", threshold: 0.5 });

    expect(am.isDown("move-left")).toBe(true);
  });
});
