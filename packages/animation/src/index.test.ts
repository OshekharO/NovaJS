import { describe, it, expect } from "vitest";
import { SpriteAnimation } from "./index.js";

describe("SpriteAnimation", () => {
  it("advances frames", () => {
    const anim = new SpriteAnimation([{x:0,y:0,width:1,height:1},{x:1,y:0,width:1,height:1}], 0.1, true);
    anim.update(0.15);
    expect(anim.currentFrame.x).toBe(1);
  });
  it("loops", () => {
    const anim = new SpriteAnimation([{x:0,y:0,width:1,height:1},{x:1,y:0,width:1,height:1}], 0.1, true);
    anim.update(0.25);
    expect(anim.currentFrame.x).toBe(0);
  });
});
