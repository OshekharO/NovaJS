# Entities & Components

Entities are game objects. Components add reusable behavior.

```ts
class Movement extends Component {
  update(delta: number) { this.entity.x += 100 * delta; }
}
const player = new Entity({ x: 0, y: 0 });
player.addComponent(new Movement());
```
