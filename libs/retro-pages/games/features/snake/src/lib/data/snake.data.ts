import { Point } from '../types/snake.interface';

export const KEYS_LIST = [
  { name: 'ArrowLeft', symbol: '◄', label: 'Left' },
  { name: 'ArrowUp', symbol: '▲', label: 'Up' },
  { name: 'ArrowDown', symbol: '▼', label: 'Down' },
  { name: 'ArrowRight', symbol: '►', label: 'Right' },
];

export const COLUMNS = 24;

export const ROWS = 16;

export const CELL = 20;

export const KEYS: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};
