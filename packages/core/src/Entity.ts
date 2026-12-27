import type { Component } from "./Component.js";

export interface EntityOptions {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  color?: string;
  z?: number;
  layer?: number;
}

interface RendererLike {
  fillRect(x: number, y: number, width: number, height: number, color: string): void;
}

export class Entity {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  z: number;
  layer: number;

  private components: Component[] = [];

  constructor(options: EntityOptions = {}) {
    this.x = options.x ?? 0;
    this.y = options.y ?? 0;
    this.width = options.width ?? 32;
    this.height = options.height ?? 32;
    this.color = options.color ?? "#ffffff";
    this.z = options.z ?? 0;
    this.layer = options.layer ?? 0;
  }

  addComponent<T extends Component>(component: T): T {
    component.entity = this as any;
    this.components.push(component);
    component.onAttach();
    return component;
  }

  getComponent<T extends Component>(
    type: new (...args: any[]) => T
  ): T | undefined {
    return this.components.find((c) => c instanceof type) as T | undefined;
  }

  removeComponent(component: Component): void {
    component.onDestroy();
    this.components = this.components.filter((c) => c !== component);
  }

  update(delta: number): void {
    for (const component of this.components) {
      if (component.enabled) component.update(delta);
    }
  }

  render(renderer: RendererLike): void {
    renderer.fillRect(this.x, this.y, this.width, this.height, this.color);
  }

  destroy(): void {
    for (const component of this.components) {
      component.onDestroy();
    }
    this.components = [];
  }

  toJSON(): { x: number; y: number; width: number; height: number; color: string; z: number; layer: number } {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
      color: this.color,
      z: this.z,
      layer: this.layer,
    };
  }

  static fromJSON(data: Partial<{ x: number; y: number; width: number; height: number; color: string; z: number; layer: number }>): Entity {
    return new Entity({
      x: data.x,
      y: data.y,
      width: data.width,
      height: data.height,
      color: data.color,
      z: data.z,
      layer: data.layer,
    });
  }
}
