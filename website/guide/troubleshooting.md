# Troubleshooting

## Common Issues

### Blank canvas / nothing renders

- Ensure you call `game.start(scene)` after setting up.
- Check that the canvas element exists: `document.querySelector("canvas")`.
- Verify the renderer is created with valid dimensions.

### "Cannot find module @novajs-engine/*"

- Run `npm install` in your project.
- For monorepo development, ensure `pnpm install` was run at the root.

### Input not responding

- Call `input.endFrame()` at the end of your update loop.
- Ensure the canvas or window has focus.

### Physics objects fall through the floor

- Use `resolveTilemap` or manual collision with `onGround` flag.
- Check that platform Y positions are correct.

### TypeScript errors on Renderer

- The `Renderer` interface requires `destroy()`. Update custom renderers.
- Ensure you're using `@novajs-engine/core` v1.1.0+.

### Vite build fails with "workspace:*"

- `workspace:*` only works in the monorepo. For published packages, use `^1.0.0`.

### GitHub Pages 404

- Enable Pages in repo settings with Source set to "GitHub Actions".
- Ensure `base` in VitePress config matches your repo name.