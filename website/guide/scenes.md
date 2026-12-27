# Scenes

A scene is a screen or level. Extend `Scene` and override `create` and `update`.

```ts
class MainScene extends Scene {
  create() { this.add(new Entity({ x: 0, y: 0 })); }
  update(delta: number) { super.update(delta); }
}
```
