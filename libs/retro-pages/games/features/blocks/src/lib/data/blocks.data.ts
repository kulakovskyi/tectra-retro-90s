import { Piece } from '../types/blocks.interface';

export const COLUMNS = 10;

export const ROWS = 18;

export const CELL = 22;

export const PIECES: Piece[] = [
  { cells: [[1, 1, 1, 1]], color: '#00ffff', name: 'MATH' },
  {
    cells: [
      [1, 1],
      [1, 1],
    ],
    color: '#ffff00',
    name: 'HISTORY',
  },
  {
    cells: [
      [0, 1, 0],
      [1, 1, 1],
    ],
    color: '#ff00ff',
    name: 'BIOLOGY',
  },
  {
    cells: [
      [1, 0, 0],
      [1, 1, 1],
    ],
    color: '#3366ff',
    name: 'ESSAY',
  },
  {
    cells: [
      [0, 0, 1],
      [1, 1, 1],
    ],
    color: '#ff9900',
    name: 'SPELLING',
  },
  {
    cells: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: '#00ff00',
    name: 'HAMSTER REPORT',
  },
  {
    cells: [
      [1, 1, 0],
      [0, 1, 1],
    ],
    color: '#ff3333',
    name: 'GYM EXCUSE',
  },
];

export const PRAISE = ['', 'DONE!', 'DOUBLE A!', 'TRIPLE A!!', 'VALEDICTORIAN!!!'];
