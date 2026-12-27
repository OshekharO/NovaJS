# Tutorial: Build a Platformer

This tutorial walks you through building a small platformer from scratch.

## Step 1: Create a project

```bash
npx @novajs-engine/create-novajs my-platformer --template=platformer
cd my-platformer
npm install
npm run dev
```

## Step 2: Add a player

Open `src/main.ts`. The template already has a player entity. Try changing its color and size.

## Step 3: Add platforms

Platforms are just rectangles. Add more to the `platforms` array:

```ts
const platforms = [
  { x: 0, y: 560, w: 800, h: 40, color: "#334155" },
  { x: 200, y: 470, w: 120, h: 16, color: "#475569" },
];
```

## Step 4: Add collectibles

Create a coin entity and check distance to the player:

```ts
const coins = [{ x: 250, y: 440, taken: false }];
// in update:
for (const c of coins) {
  if (c.taken) continue;
  if (Math.hypot(player.x - c.x, player.y - c.y) < 20) {
    c.taken = true;
    score += 10;
  }
}
```

## Step 5: Add a goal

Place a goal flag. When the player reaches it, transition to a win scene:

```ts
import { Game, Scene } from "@novajs-engine/core";
game.setScene(new WinScene());
```

## Step 6: Polish

- Add particles on coin collect.
- Add a camera that follows the player.
- Add sound effects with the audio package.

See the [complete platformer example](https://github.com/OshekharO/NovaJS/tree/main/examples/platformer-complete) for a full reference.