import { Color } from '../types/maze.interface';

export function texture(kind: number, u: number, v: number): Color {
  if (kind === 1) {
    const mortar = v % 5 === 0 || (u + (Math.floor(v / 5) % 2) * 4) % 8 === 0;
    return mortar ? [190, 190, 190] : [190, 50, 30];
  }
  if (kind === 2) {
    const ring = Math.max(Math.abs(u - 7.5), Math.abs(v - 7.5));
    return ring > 6 ? [255, 200, 0] : ring > 4 ? [120, 0, 0] : ring > 2 ? [0, 0, 130] : [255, 255, 200];
  }
  if (kind === 3) {
    return u % 8 === 0 ? [70, 35, 0] : [150 + ((u * v) % 5) * 8, 90 + ((u * v) % 5) * 6, 40];
  }
  return (Math.floor(u / 4) + Math.floor(v / 4)) % 2 ? [255, 0, 255] : [0, 255, 200];
}
