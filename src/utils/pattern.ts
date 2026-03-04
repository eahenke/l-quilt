// Classic pattern, grid with 4 inner triangles (number[][][])

import type { Coord } from '@/types/pattern';

export type ClassicPatternGrid = number[][][];

export const toCoord = (val: string): Coord => {
  const [x, y, z] = val.split(',').map(x => parseInt(x, 10));

  return [x, y, z];
};

export const serializeCoord = (coord: Coord): string => {
  return coord.join(',');
};

export const getCellValue = (pattern: ClassicPatternGrid, coord: Coord) => {
  const [row, col, cell] = coord;

  return pattern[row][col][cell];
};
