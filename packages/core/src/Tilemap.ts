export interface TilemapOptions {
  tileWidth: number;
  tileHeight: number;
  columns: number;
  rows: number;
  data: number[];
  tilesetImage?: any;
}

export class Tilemap {
  tileWidth: number;
  tileHeight: number;
  columns: number;
  rows: number;
  data: number[];
  tilesetImage: any;
  tilesPerRow: number;

  constructor(options: TilemapOptions) {
    this.tileWidth = options.tileWidth;
    this.tileHeight = options.tileHeight;
    this.columns = options.columns;
    this.rows = options.rows;
    this.data = options.data;
    this.tilesetImage = options.tilesetImage ?? null;
    this.tilesPerRow = options.tilesetImage ? Math.floor(options.tilesetImage.width / options.tileWidth) : 1;
  }

  tileAt(col: number, row: number): number {
    if (col < 0 || row < 0 || col >= this.columns || row >= this.rows) return -1;
    return this.data[row * this.columns + col];
  }

  render(renderer: any, cameraX = 0, cameraY = 0): void {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.columns; c++) {
        const idx = this.tileAt(c, r);
        if (idx < 0) continue;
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
