# Understanding Scenes

A `Scene` represents a screen or level. It manages a list of entities.

## Lifecycle

- `create()` — called when the scene becomes active. Add entities here.
- `onEnter()` — called when the scene becomes the active scene (after create).
- `update(delta)` — called each frame. Update game logic.
- `render(renderer)` — called each frame. Draw entities.
- `onExit()` — called when the scene is left (before destroy).
- `destroy()` — called when the scene is replaced. Clean up.

## Scene Methods

- `add(entity)` — add an entity to the scene.
- `remove(entity)` — remove an entity.
- `create()` — override to set up the scene.
- `onEnter()` — override for enter logic.
- `update(delta)` — override to update logic.
- `render(renderer)` — override to draw. Call `super.render(renderer)` to draw entities.
- `onExit()` — override for exit logic.
- `destroy()` — override to clean up. Call `super.destroy()` to destroy entities.
- `toJSON()` / `loadFromJSON(data)` — serialize/deserialize scene entities.

## Scene Transitions

```ts
// Replace the current scene
game.setScene(new Level2Scene());

// Stop the game entirely
game.stop();
```

## Scene Stacking

Push and pop scenes for overlays (e.g., pause menu, inventory):

```ts
// Push an overlay scene on top of the current one
game.pushScene(new PauseMenuScene());

// Return to the previous scene
game.popScene();

// Check stack depth
console.log(game.sceneStackSize);
```

The underlying scene is preserved on the stack and resumed when popped.

## Persistent Entities

Entities that survive scene changes (e.g., player, HUD):

```ts
const player = new Entity({ x: 100, y: 100 });
game.addPersistent(player);

// Remove later
game.removePersistent(player);
```

Persistent entities are updated and rendered on top of every scene.