import type { Game, Plugin } from "@novajs-engine/core";
import { Entity } from "@novajs-engine/core";

interface CameraFollowOptions {
  target?: Entity;
  smooth?: number; // 0 = instant, 1 = no movement
  offsetX?: number;
  offsetY?: number;
}

export class CameraFollowPlugin implements Plugin {
  name = "@novajs-engine/camera-follow";

  private target?: Entity;
  private smooth = 0.1;
  private offsetX = 0;
  private offsetY = 0;
  private game?: Game;

  constructor(options: CameraFollowOptions = {}) {
    this.target = options.target;
    this.smooth = options.smooth ?? 0.1;
    this.offsetX = options.offsetX ?? 0;
    this.offsetY = options.offsetY ?? 0;
  }

  setTarget(target: Entity) {
    this.target = target;
  }

  install(game: Game): void {
    this.game = game;

    game.events.on("update", (delta) => {
      if (!game.camera || !this.target) return;

      const targetX = this.target.x ?? 0;
      const targetY = this.target.y ?? 0;

      const desiredX = targetX - this.offsetX - game.camera.x;
      const desiredY = targetY - this.offsetY - game.camera.y;

      game.camera.x += desiredX * this.smooth;
      game.camera.y += desiredY * this.smooth;
    });
  }
}
