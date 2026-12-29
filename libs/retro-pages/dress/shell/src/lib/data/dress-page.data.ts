import { Box, Slot } from '../types/dress-page.interface';

export const SLOTS: { id: Slot; label: string }[] = [
  { id: 'hat', label: 'HEAD' },
  { id: 'face', label: 'FACE' },
  { id: 'shirt', label: 'TOP' },
  { id: 'pants', label: 'BOTTOM' },
  { id: 'thing', label: 'ACCESSORY' },
];

export const BODY: Box[] = [
  ['#ffcc99', 11, 6, 10, 9],
  ['#ffcc99', 14, 15, 4, 2],
  ['#ffcc99', 7, 17, 3, 10],
  ['#ffcc99', 22, 17, 3, 10],
  ['#000000', 13, 9, 2, 2],
  ['#000000', 17, 9, 2, 2],
  ['#cc3300', 14, 13, 4, 1],
];

export const CLOTHES: Record<Slot, { name: string; boxes: Box[] }[]> = {
  hat: [
    {
      name: 'Bed hair',
      boxes: [
        ['#884400', 10, 4, 12, 3],
        ['#884400', 9, 2, 2, 4],
        ['#884400', 14, 1, 2, 4],
        ['#884400', 20, 2, 2, 4],
      ],
    },
    {
      name: 'Backwards cap',
      boxes: [
        ['#ff0000', 10, 3, 12, 4],
        ['#cc0000', 21, 5, 5, 2],
      ],
    },
    {
      name: 'Tinfoil hat',
      boxes: [
        ['#cccccc', 10, 4, 12, 3],
        ['#eeeeee', 12, 2, 8, 2],
        ['#ffffff', 15, 0, 2, 2],
      ],
    },
    {
      name: 'Traffic cone',
      boxes: [
        ['#ff6600', 9, 5, 14, 2],
        ['#ff6600', 12, 2, 8, 3],
        ['#ffffff', 13, 3, 6, 1],
        ['#ff6600', 14, 0, 4, 2],
      ],
    },
    {
      name: 'A whole pizza',
      boxes: [
        ['#ffcc33', 7, 3, 18, 4],
        ['#cc0000', 10, 4, 2, 2],
        ['#cc0000', 16, 3, 2, 2],
        ['#cc0000', 21, 4, 2, 2],
      ],
    },
  ],
  face: [
    { name: 'Nothing', boxes: [] },
    {
      name: '3D glasses',
      boxes: [
        ['#ffffff', 11, 8, 10, 4],
        ['#ff0000', 12, 9, 3, 2],
        ['#00ccff', 17, 9, 3, 2],
      ],
    },
    {
      name: 'Fake mustache',
      boxes: [
        ['#331100', 12, 12, 8, 1],
        ['#331100', 11, 11, 2, 1],
        ['#331100', 19, 11, 2, 1],
      ],
    },
    {
      name: 'Deal-with-it shades',
      boxes: [
        ['#000000', 10, 8, 12, 1],
        ['#000000', 12, 9, 4, 2],
        ['#000000', 17, 9, 4, 2],
        ['#ffffff', 13, 9, 1, 1],
      ],
    },
    { name: 'Clown nose', boxes: [['#ff0000', 15, 10, 3, 3]] },
  ],
  shirt: [
    {
      name: 'Neon windbreaker',
      boxes: [
        ['#ff00cc', 10, 17, 12, 6],
        ['#00ffcc', 10, 23, 12, 5],
        ['#ffff00', 7, 17, 3, 6],
        ['#ffff00', 22, 17, 3, 6],
        ['#000000', 15, 17, 1, 11],
      ],
    },
    {
      name: 'I ♥ MODEMS',
      boxes: [
        ['#ffffff', 10, 17, 12, 11],
        ['#ffffff', 7, 17, 3, 4],
        ['#ffffff', 22, 17, 3, 4],
        ['#ff0000', 14, 20, 2, 2],
        ['#ff0000', 17, 20, 2, 2],
        ['#ff0000', 15, 22, 3, 2],
      ],
    },
    {
      name: 'Grandma sweater',
      boxes: [
        ['#006633', 7, 17, 18, 11],
        ['#ff0000', 10, 19, 12, 1],
        ['#ffffff', 10, 21, 12, 1],
        ['#ff0000', 10, 23, 12, 1],
        ['#ffffff', 10, 25, 12, 1],
      ],
    },
    {
      name: 'Tie-dye',
      boxes: [
        ['#ff0000', 7, 17, 18, 11],
        ['#ffff00', 10, 18, 12, 9],
        ['#00cc00', 12, 19, 8, 7],
        ['#0066ff', 14, 21, 4, 3],
      ],
    },
    {
      name: 'Dave’s shirt',
      boxes: [
        ['#666666', 7, 17, 18, 11],
        ['#333333', 12, 20, 3, 3],
        ['#884400', 18, 24, 2, 2],
      ],
    },
  ],
  pants: [
    {
      name: 'Baggy jeans',
      boxes: [
        ['#3355aa', 8, 28, 16, 4],
        ['#3355aa', 7, 32, 8, 9],
        ['#3355aa', 17, 32, 8, 9],
        ['#ffffff', 7, 41, 8, 2],
        ['#ffffff', 17, 41, 8, 2],
      ],
    },
    {
      name: 'Zebra leggings',
      boxes: [
        ['#ffffff', 10, 28, 12, 13],
        ['#000000', 10, 29, 12, 1],
        ['#000000', 10, 32, 12, 1],
        ['#000000', 10, 35, 12, 1],
        ['#000000', 10, 38, 12, 1],
        ['#ff0099', 9, 41, 6, 2],
        ['#ff0099', 17, 41, 6, 2],
      ],
    },
    {
      name: 'Swim shorts',
      boxes: [
        ['#ff9900', 9, 28, 14, 6],
        ['#00ccff', 11, 30, 2, 2],
        ['#00ccff', 18, 30, 2, 2],
        ['#ffcc99', 11, 34, 3, 7],
        ['#ffcc99', 18, 34, 3, 7],
        ['#00aa00', 9, 41, 6, 2],
        ['#00aa00', 17, 41, 6, 2],
      ],
    },
    {
      name: 'Cardboard box',
      boxes: [
        ['#cc9955', 6, 27, 20, 11],
        ['#996633', 6, 31, 20, 1],
        ['#ffcc99', 11, 38, 3, 3],
        ['#ffcc99', 18, 38, 3, 3],
        ['#ffffff', 10, 41, 5, 2],
        ['#ffffff', 17, 41, 5, 2],
      ],
    },
  ],
  thing: [
    { name: 'Empty hands', boxes: [] },
    {
      name: 'Boombox',
      boxes: [
        ['#444444', 23, 25, 9, 7],
        ['#cccccc', 24, 27, 3, 3],
        ['#cccccc', 28, 27, 3, 3],
        ['#ff0000', 26, 25, 3, 1],
      ],
    },
    {
      name: 'Balloon',
      boxes: [
        ['#ff0000', 26, 3, 6, 7],
        ['#ffffff', 27, 4, 1, 2],
        ['#333333', 28, 10, 1, 17],
      ],
    },
    {
      name: 'Rubber duck',
      boxes: [
        ['#ffee00', 24, 24, 6, 4],
        ['#ffee00', 27, 21, 4, 4],
        ['#ff6600', 31, 23, 1, 1],
        ['#000000', 29, 22, 1, 1],
      ],
    },
  ],
};

export const VERDICTS = [
  'Mittens left the room.',
  'Mittens is embarrassed to know you.',
  'Mittens has seen worse. On Dave.',
  'Mittens would nap on this.',
  'MAGNIFICENT! Mittens will shed on it.',
];
