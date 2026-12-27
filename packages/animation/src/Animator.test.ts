import { describe, it, expect } from "vitest";
import { SpriteAnimation, Animator } from "./index.js";

describe("Animator", () => {
  const frames = [{ x: 0, y: 0, width: 16, height: 16 }];
  const idle = new SpriteAnimation(frames, 0.1, true);

  it("sets default state to first added", () => {
    const a = new Animator();
    a.addState("idle", idle);
    expect(a.state).toBe("idle");
    expect(a.currentAnimation).toBe(idle);
  });

  it("switches state and resets animation", () => {
    const a = new Animator();
    const run = new SpriteAnimation(frames, 0.1, true);
    a.addState("idle", idle);
    a.addState("run", run);
    a.setState("run");
    expect(a.state).toBe("run");
    expect(a.currentAnimation).toBe(run);
    expect(run.index).toBe(0);
  });

  it("throws on unknown state", () => {
    const a = new Animator();
    a.addState("idle", idle);
    expect(() => a.setState("nope")).toThrow("NovaJS: animation state \"nope\" not found.");
  });

  it("runs auto transitions", () => {
    const a = new Animator();
    const run = new SpriteAnimation(frames, 0.1, true);
    a.addState("idle", idle);
    a.addState("run", run);
    a.addTransition({ from: "idle", to: "run", condition: () => true });
    a.update(0.1);
    expect(a.state).toBe("run");
  });
});
