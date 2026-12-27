import type { Input } from "./Input.js";
import type { GamepadInput } from "./Gamepad.js";

/**
 * A single logical input binding (key, mouse button, gamepad button, or axis).
 */
export interface InputBinding {
  type: "key" | "mouse" | "gamepad-button" | "gamepad-axis";
  code: string;   // key name ("arrowleft"), mouse button ("mouse0"), or gamepad index string
  threshold?: number; // for gamepad axes (0..1)
}

/**
 * ActionMap maps logical actions (e.g. "jump", "move-left") to physical inputs.
 *
 * Works alongside Input (keyboard/pointer) and GamepadInput.
 */
export class ActionMap {
  private bindings = new Map<string, InputBinding[]>();
  private input: Input;
  private gamepad?: GamepadInput;

  constructor(input: Input, gamepad?: GamepadInput) {
    this.input = input;
    this.gamepad = gamepad;
  }

  /** Bind one or more physical inputs to an action. */
  bind(action: string, ...bindings: InputBinding[]): void {
    const existing = this.bindings.get(action) ?? [];
    this.bindings.set(action, [...existing, ...bindings]);
  }

  /** Replace all bindings for an action. */
  setBinding(action: string, ...bindings: InputBinding[]): void {
    this.bindings.set(action, [...bindings]);
  }

  /** Unbind a specific physical input from an action. */
  unbind(action: string, binding: InputBinding): void {
    const list = this.bindings.get(action);
    if (!list) return;
    this.bindings.set(action, list.filter((b) => b.type !== binding.type || b.code !== binding.code));
  }

  /** Remove all bindings for an action. */
  clear(action: string): void {
    this.bindings.delete(action);
  }

  /** Get all bindings for an action. */
  getBindings(action: string): InputBinding[] {
    return this.bindings.get(action) ?? [];
  }

  /** All registered action names. */
  get actions(): string[] {
    return Array.from(this.bindings.keys());
  }

  /** Is the action currently held down? */
  isDown(action: string): boolean {
    return this.getBindings(action).some((b) => this.bindingDown(b));
  }

  /** Was the action pressed this frame? */
  wasPressed(action: string): boolean {
    return this.getBindings(action).some((b) => this.bindingPressed(b));
  }

  /** Was the action released this frame? */
  wasReleased(action: string): boolean {
    return this.getBindings(action).some((b) => this.bindingReleased(b));
  }

  private bindingDown(b: InputBinding): boolean {
    switch (b.type) {
      case "key": return this.input.isDown(b.code);
      case "mouse": return this.input.pointerDown && b.code === "mouse0";
      case "gamepad-button": return this.gamepad?.isDown(Number(b.code)) ?? false;
      case "gamepad-axis": {
        const idx = Number(b.code.split(":")[0]);
        const dir = b.code.split(":")[1] ?? "pos";
        const val = this.gamepad?.axis(idx) ?? 0;
        const th = b.threshold ?? 0.5;
        return dir === "neg" ? val < -th : val > th;
      }
    }
    return false;
  }

  private bindingPressed(b: InputBinding): boolean {
    switch (b.type) {
      case "key": return this.input.wasPressed(b.code);
      case "mouse": return this.input.pointerDown && b.code === "mouse0"; // simplified
      case "gamepad-button": return this.gamepad?.isDown(Number(b.code)) ?? false;
      case "gamepad-axis": return false; // axes don't have press state
    }
    return false;
  }

  private bindingReleased(b: InputBinding): boolean {
    switch (b.type) {
      case "key": return this.input.wasReleased(b.code);
      default: return false;
    }
  }
}

/**
 * RebindHelper captures the next physical input (keyboard or gamepad button)
 * and binds it to an action. Used for configurable controls / rebinding UI.
 */
export class RebindHelper {
  private active = false;
  private pendingAction = "";
  private pendingBinding?: InputBinding;
  private onComplete?: (action: string, binding: InputBinding) => void;

  start(action: string, onComplete: (action: string, binding: InputBinding) => void): void {
    this.active = true;
    this.pendingAction = action;
    this.onComplete = onComplete;
  }

  cancel(): void {
    this.active = false;
    this.pendingAction = "";
    this.pendingBinding = undefined;
  }

  get isActive(): boolean {
    return this.active;
  }

  get action(): string {
    return this.pendingAction;
  }

  /** Call each frame while rebinding. Captures the first key/gamepad button pressed. */
  update(input: Input, gamepad?: GamepadInput): void {
    if (!this.active) return;
  }

  /** Call from your input handling when a key/gamepad button is pressed during rebind. */
  captureKey(key: string): void {
    if (!this.active) return;
    this.pendingBinding = { type: "key", code: key.toLowerCase() };
    this.active = false;
    this.onComplete?.(this.pendingAction, this.pendingBinding);
    this.pendingAction = "";
    this.pendingBinding = undefined;
    this.onComplete = undefined;
  }

  captureGamepadButton(button: number): void {
    if (!this.active) return;
    this.pendingBinding = { type: "gamepad-button", code: String(button) };
    this.active = false;
    this.onComplete?.(this.pendingAction, this.pendingBinding);
    this.pendingAction = "";
    this.pendingBinding = undefined;
    this.onComplete = undefined;
  }
}

/** Default action names for a typical platformer. */
export const DEFAULT_ACTIONS = {
  moveLeft: "move-left",
  moveRight: "move-right",
  jump: "jump",
  interact: "interact",
  pause: "pause",
} as const;

/** Default keyboard bindings. */
export const DEFAULT_KEYBINDINGS: Record<string, InputBinding[]> = {
  "move-left": [{ type: "key", code: "arrowleft" }, { type: "key", code: "a" }],
  "move-right": [{ type: "key", code: "arrowright" }, { type: "key", code: "d" }],
  "jump": [{ type: "key", code: "space" }, { type: "key", code: "arrowup" }, { type: "key", code: "w" }],
  "interact": [{ type: "key", code: "e" }, { type: "key", code: "enter" }],
  "pause": [{ type: "key", code: "escape" }],
};
