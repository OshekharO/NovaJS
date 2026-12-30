# Roadmap

NovaJS follows small, verifiable releases. Each milestone has a clear release condition.

## v0.1 - Core foundation
- Game lifecycle, canvas renderer, scene manager.
- Entity and component architecture.
- Basic drawing primitives.
- Release condition: a developer can create and run a basic game.

## v0.2 - Game essentials
- Keyboard and pointer input, sprite rendering.
- Asset loading, camera and viewport.
- Vector math, entity transforms.
- Release condition: a developer can create a basic arcade game.

## v0.3 - Gameplay systems
- Collision detection, physics integration.
- Sprite animation, audio, particle system.
- Release condition: a developer can create a basic platformer.

## v0.4 - Extensibility
- Plugin API, custom renderer interfaces.
- Custom components, middleware and events.
- Custom asset loaders.
- Release condition: third-party developers can extend the engine.

## v0.5 - Developer experience
- Complete documentation, templates, example games.
- Debug utilities, performance improvements.
- Release condition: new developers can get started without personal assistance.

## v1.1 - Developer experience
- Developer APIs: shared error hierarchy, typed EventEmitter, System interface, Plugin lifecycle hooks.
- Debug overlay with entity/system/camera counts.
- Input: action mapping, rebinding, gamepad.
- New packages: object-pool, tween.
- Release condition: complete: shipped.

## v1.2 - Stability & performance
- Scene sort caching, setScene leak fix, Input init-order fix.
- Renderer transform/transparent-color caching.
- Audio/Assets fetch validation.
- Animator playing flag + transition cleanup.
- Tween delay precision + complete().
- Release condition: complete: shipped.

## v1.3 - Polish
- Expanded documentation (getting-started, your-first-game, README, LLM guide).
- LLM contribution guide.
- Release condition: in progress.
