import { texture } from '../functions/texture.function';

export const KEYS = [
  { id: 'ArrowLeft', symbol: '↶', label: 'Turn left' },
  { id: 'ArrowUp', symbol: '▲', label: 'Walk forward' },
  { id: 'ArrowDown', symbol: '▼', label: 'Walk back' },
  { id: 'ArrowRight', symbol: '↷', label: 'Turn right' },
];

export const WIDTH = 240;

export const HEIGHT = 150;

export const FIELD = 0.66;

export const TEXTURE = 16;

export const PLAN = [
  '1111111111111111',
  '1..............1',
  '1.22.3333.11.1.1',
  '1.2..3..3..1.1.1',
  '1.2.....3.11.1.1',
  '1.2.33333....1.1',
  '1.......3.4444.1',
  '1.11.11.3.4..4.1',
  '1.1...1.....4..1',
  '1.1...1.22..4..1',
  '1.11111..2.....1',
  '1........2.33331',
  '1.4444.222.3...1',
  '1....4.......3.1',
  '1.44...11.33...1',
  '1111111111111111',
];

export const SPOTS = [
  { x: 6.5, y: 3.5 },
  { x: 4.5, y: 8.5 },
  { x: 11.5, y: 8.5 },
  { x: 14.5, y: 12.5 },
  { x: 2.5, y: 13.5 },
];

export const TEXTURES = [1, 2, 3, 4].map((kind) =>
  Array.from({ length: TEXTURE * TEXTURE }, (_, index) => texture(kind, index % TEXTURE, Math.floor(index / TEXTURE))),
);
