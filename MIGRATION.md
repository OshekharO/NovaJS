# Migration Guide

## From 0.x to 1.0
No breaking changes from the 0.5 line. Package names and exports remain stable.

## General guidance
- Prefer composition via components over subclassing entities.
- Use the `Renderer` interface to swap backends.
- Keep game logic independent of rendering.
