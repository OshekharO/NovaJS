export class Input {
  private keys = new Set<string>();
  private pressed = new Set<string>();
  private released = new Set<string>();

  private pointer = { x: 0, y: 0, down: false };

  constructor(target: Window = window) {
    target.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      if (!this.keys.has(k)) this.pressed.add(k);
      this.keys.add(k);
    });
    target.addEventListener("keyup", (e) => {
      const k = e.key.toLowerCase();
      this.keys.delete(k);
      this.released.add(k);
    });
    const canvas = document.querySelector("canvas");
    const el = canvas ?? target;
    el.addEventListener("pointermove", (e: any) => {
      this.pointer.x = e.offsetX ?? e.clientX;
      this.pointer.y = e.offsetY ?? e.clientY;
    });
    el.addEventListener("pointerdown", () => { this.pointer.down = true; });
    el.addEventListener("pointerup", () => { this.pointer.down = false; });
  }

  isDown(key: string) { return this.keys.has(key.toLowerCase()); }
  wasPressed(key: string) { return this.pressed.has(key.toLowerCase()); }
  wasReleased(key: string) { return this.released.has(key.toLowerCase()); }

  get pointerPosition() { return { ...this.pointer }; }
  get pointerDown() { return this.pointer.down; }

  endFrame() {
    this.pressed.clear();
    this.released.clear();
  }
}

export { GamepadInput } from "./Gamepad.js";
