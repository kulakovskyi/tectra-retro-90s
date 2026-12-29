import { Clue } from '../types/ufo-page.interface';

export const STRINGS = ['14,6 49,4 83,8', '14,6 19,54 53,58', '49,4 85,52 53,58', '83,8 19,54', '49,4 53,58'];

export const CLUES: Clue[] = [
  {
    sprite: 'saucer',
    title: 'EXHIBIT A',
    text: 'Seen over my yard. Neighbors call it “a frisbee”. That is what THEY want.',
    x: 3,
    y: 4,
    tilt: -6,
  },
  {
    sprite: 'cat',
    title: 'THE WITNESS',
    text: 'Saw everything. Refuses to talk. Accepts tuna.',
    x: 38,
    y: 2,
    tilt: 4,
  },
  {
    sprite: 'iron',
    title: 'THE IRON',
    text: 'It flies. Irons did not use to fly. Coincidence?',
    x: 72,
    y: 6,
    tilt: -3,
  },
  {
    sprite: 'disk',
    title: 'THE FLOPPY',
    text: 'Contains 1.44 MB of truth and one report about a hamster.',
    x: 8,
    y: 52,
    tilt: 5,
  },
  {
    sprite: 'pigeon',
    title: 'THE PIGEON',
    text: 'Delivers packages. For WHOM? Follow the bread crumbs.',
    x: 42,
    y: 56,
    tilt: -5,
  },
  {
    sprite: 'clip',
    title: 'THE HELPER',
    text: '“It looks like you are investigating.” How did it know?!',
    x: 74,
    y: 50,
    tilt: 7,
  },
];

export const WHO = [
  'The pigeons',
  'The grandmas',
  'The flying irons',
  'Both Daves',
  'The microwave people',
  'All the Clipsters',
];

export const DO = [
  'secretly control',
  'are hiding',
  'invented',
  'traded a cow for',
  'are allergic to',
  'have been training',
];

export const WHAT = ['the moon', 'Wednesdays', 'all left socks', 'the dial tone', 'Mittens', 'the letter Q'];

export const WHY = [
  'to win a bet.',
  'since 1974.',
  'and the proof is in my freezer.',
  'because nobody asked them not to.',
  'for the insurance.',
  'and I was not invited.',
];
