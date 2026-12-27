export class GamepadInput {
  private index: number;

  constructor(index = 0) {
    this.index = index;
  }

  private get pad(): Gamepad | null {
    if (typeof navigator === "undefined" || !navigator.getGamepads) return null;
    const pads = navigator.getGamepads();
    return pads[this.index] ?? null;
  }

  get connected(): boolean {
    return !!this.pad;
  }

  isDown(button: number): boolean {
    const pad = this.pad;
    if (!pad) return false;
    return !!pad.buttons[button]?.pressed;
  }

  axis(index: number): number {
    const pad = this.pad;
    if (!pad) return 0;
    return pad.axes[index] ?? 0;
  }

  get buttonCount(): number {
    return this.pad?.buttons.length ?? 0;
  }

  get axisCount(): number {
    return this.pad?.axes.length ?? 0;
  }
}
