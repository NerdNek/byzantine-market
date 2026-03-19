/**
 * World — the environment grid containing sectors and resources.
 * @module simulation/World
 */

import type { GridPosition, ResourceBundle } from '@byzantine-market/shared/src/types';
import { GRID_WIDTH, GRID_HEIGHT } from '@byzantine-market/shared/src/constants';

/** A single sector cell in the world grid */
interface Sector {
  readonly position: GridPosition;
  resources: ResourceBundle;
}

/**
 * Game world grid managing sector resources and spatial distribution.
 */
export class World {
  private readonly width: number;
  private readonly height: number;
  private readonly sectors: Sector[][];

  constructor(width: number = GRID_WIDTH, height: number = GRID_HEIGHT) {
    this.width = width;
    this.height = height;
    this.sectors = this.initializeSectors();
  }

  /** Initialize the sector grid with random resource distributions */
  private initializeSectors(): Sector[][] {
    const grid: Sector[][] = [];
    for (let y = 0; y < this.height; y++) {
      const row: Sector[] = [];
      for (let x = 0; x < this.width; x++) {
        row.push({
          position: { x, y },
          resources: {
            wood: Math.floor(Math.random() * 100),
            iron: Math.floor(Math.random() * 50),
            data: Math.floor(Math.random() * 25),
          },
        });
      }
      grid.push(row);
    }
    return grid;
  }

  /** Get a sector at the given position */
  public getSector(position: GridPosition): Sector | null {
    if (position.x < 0 || position.x >= this.width) return null;
    if (position.y < 0 || position.y >= this.height) return null;
    return this.sectors[position.y]![position.x]!;
  }

  /** Get the dimensions of the world */
  public getDimensions(): { width: number; height: number } {
    return { width: this.width, height: this.height };
  }
}
