# Understanding Scenes

A `Scene` represents a screen or level. It manages a list of entities.

## Lifecycle

- `create()` — called when the scene becomes active. Add entities here.
- `update(delta)` — called each frame. Update game logic.
- `render(renderer)` — called each frame. Draw entities.
- `destroy()` — called when the scene is replaced. Clean up.

## Scene Methods

- `add(entity)` — add an entity to the scene.
- `remove(entity)` — remove an entity.
- `create()` — override to set up the scene.
- `update(delta)` — override to update logic.
- `render(renderer)` — override to draw. Call `super.render(renderer)` to draw entities.
- `destroy()` — override to clean up. Call `super.destroy()` to destroy entities.

## Scene Transitions

```ts
// Replace the current scene
game.setScene(new Level2Scene());

// Stop the game entirely
game.stop();
```