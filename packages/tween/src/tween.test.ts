import { describe, it, expect, vi } from "vitest";
import { Tween } from "./index.js";

describe("Tween", () => {
  it("linearly interpolates from -> to over multiple frames", () => {
    const updates: number[] = [];
    const t = new Tween({
      from: { x: 0 },
      to: { x: 100 },
      duration: 100,
      easing: (t) => t,
      onUpdate: (o) => updates.push(o.x),
    });
    t.update(30); // elapsed 30/100 -> x = 30
    t.update(30); // elapsed 60/100 -> x = 60
    expect(updates).toEqual([30, 60]);
    expect(t.isCompleted).toBe(false);
    t.update(40); // elapsed 100 -> x = 100, completed
    expect(t.isCompleted).toBe(true);
    expect(updates[updates.length - 1]).toBe(100);
  });

  it("only advances past the delay, not the overflow (regression)", () => {
    const updates: number[] = [];
    const t = new Tween({
      from: { x: 0 },
      to: { x: 100 },
      duration: 100,
      easing: (t) => t,
      delay: 50,
      onUpdate: (o) => updates.push(o.x),
    });
    // First frame fits entirely within the delay -> nothing advances
    t.update(40);
    expect(updates).toEqual([]);
    expect(t.isCompleted).toBe(false);

    // Second frame: 10 of delay remains, overflow 50 advances the tween
    // elapsed = 50/100 -> x = 50 (old bug advanced by full 60 -> x = 60)
    t.update(60);
    expect(updates).toEqual([50]);
    expect(t.isCompleted).toBe(false);
  });

  it("delays that exceed delta leave the tween untouched", () => {
    const updates: number[] = [];
    const t = new Tween({
      from: { x: 0 },
      to: { x: 100 },
      duration: 100,
      delay: 50,
      easing: (t) => t,
      onUpdate: (o) => updates.push(o.x),
    });
    t.update(20); // smaller than delay
    t.update(20); // still within delay (40 total < 50)
    expect(updates).toEqual([]);
    expect(t.isCompleted).toBe(false);
  });

  it("calls onComplete once when finished and stop() marks completed", () => {
    const onComplete = vi.fn();
    const t = new Tween({
      from: { x: 0 },
      to: { x: 10 },
      duration: 10,
      onComplete,
    });
    t.update(5);
    t.update(5);
    expect(onComplete).toHaveBeenCalledTimes(1);
    // further updates are a no-op and don't re-call onComplete
    t.update(100);
    expect(onComplete).toHaveBeenCalledTimes(1);

    const t2 = new Tween({ from: { x: 0 }, to: { x: 10 }, duration: 100 });
    t2.stop();
    expect(t2.isCompleted).toBe(true);
  });
});
