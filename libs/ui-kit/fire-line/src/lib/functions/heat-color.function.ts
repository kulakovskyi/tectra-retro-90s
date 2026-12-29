import { HEAT } from '../data/fire-line.data';

export function heatColor(heat: number): [number, number, number, number] {
  const level = heat / HEAT;
  return [
    Math.min(255, level * 3 * 255),
    Math.min(255, Math.max(0, level * 3 - 1) * 200),
    Math.min(255, Math.max(0, level * 3 - 2.3) * 300),
    heat < 3 ? 0 : 255,
  ];
}
