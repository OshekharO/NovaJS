export interface TilemapLayer {
  data: number[];
  solid?: boolean[];
}

export interface TilemapOptions {
  tileWidth: number;
  tileHeight: number;
  columns: number;
  rows: number;
  layers: TilemapLayer[];
  tilesetImage?: any;
  tileSize?: number;
}

export class Tilemap {
  tileWidth: number;
  tileHeight: number;
  columns: number;
  rows: number;
  layers: TilemapLayer[];
  tilesetImage: any;
  tilesPerRow: number;

  constructor(options: TilemapOptions) {
    this.tileWidth = options.tileWidth;
    this.tileHeight = options.tileHeight;
    this.columns = options.columns;
    this.rows = options.rows;
    this.layers = options.layers;
    this.tilesetImage = options.tilesetImage ?? null;
    const tw = options.tileSize ?? options.tileWidth;
    this.tilesPerRow = this.tilesetImage ? Math.max(1, Math.floor(this.tilesetImage.width / tw)) : 1;
  }

  tileAt(layerIndex: number, col: number, row: number): number {
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) return -1;
    const layer = this.layers[layerIndex];
    if (!layer) return -1;
    return layer.data[row * this.columns + col] ?? -1;
  }

  isSolid(col: number, row: number): boolean {
    for (const layer of this.layers) {
      if (!layer.solid) continue;
      const idx = row * this.columns + col;
      if (layer.solid[idx]) return true;
    }
    return false;
  }

  setTile(layerIndex: number, col: number, row: number, value: number): void {
    const layer = this.layers[layerIndex];
    if (!layer) return;
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) return;
    layer.data[row * this.columns + col] = value;
  }

  static fromJSON(data: {
    tileWidth: number;
    tileHeight: number;
    columns: number;
    rows: number;
    layers: TilemapLayer[];
    tilesetImage?: any;
    tileSize?: number;
  }): Tilemap {
    return new Tilemap(data);
  }

  static fromTiled(tiled: any, solidGids?: Set<number>): Tilemap {
    const tileWidth = tiled.tilewidth ?? tiled.tileWidth ?? 32;
    const tileHeight = tiled.tileheight ?? tiled.tileHeight ?? 32;
    const columns = tiled.width;
    const rows = tiled.height;

    const layers: TilemapLayer[] = (tiled.layers ?? []).map((l: any) => {
      const data: number[] = Array.isArray(l.data) ? [...l.data] : [];
      const solid = l.name?.toLowerCase().includes("collision") || l.name?.toLowerCase().includes("solid")
        ? data.map((v) => (v > 0 ? true : false))
        : solidGids
        ? data.map((v) => (v > 0 && solidGids.has(v) ? true : false))
        : undefined;
      return { data, solid };
    });

    return new Tilemap({ tileWidth, tileHeight, columns, rows, layers });
  }

  toJSON(): {
    tileWidth: number;
    tileHeight: number;
    columns: number;
    rows: number;
    layers: TilemapLayer[];
  } {
    return {
      tileWidth: this.tileWidth,
      tileHeight: this.tileHeight,
      columns: this.columns,
      rows: this.rows,
      layers: this.layers,
    };
  }

  render(renderer: any, cameraX = 0, cameraY = 0): void {
    for (const layer of this.layers) {
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.columns; c++) {
          const idx = layer.data[r * this.columns + c];
          if (idx == null || idx < 0) continue;
          const x = c * this.tileWidth - cameraX;
          const y = r * this.tileHeight - cameraY;
          if (this.tilesetImage) {
            const sx = (idx % this.tilesPerRow) * this.tileWidth;
            const sy = Math.floor(idx / this.tilesPerRow) * this.tileHeight;
            renderer.drawImage(this.tilesetImage, sx, sy, this.tileWidth, this.tileHeight, x, y, this.tileWidth, this.tileHeight);
          } else {
            renderer.fillRect(x, y, this.tileWidth, this.tileHeight, "#334155");
          }
        }
      }
    }
  }
}
