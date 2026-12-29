import { rotate } from '../functions/rotate.function';

export const LEET: Record<string, string> = {
  a: '4',
  b: '8',
  e: '3',
  g: '9',
  i: '1',
  o: '0',
  s: '5',
  t: '7',
  z: '2',
};

export const PLAIN = 'abcdefghijklmnopqrstuvwxyz0123456789.,!?';

export const FLIPPED = [..."ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz0ƖᄅƐㄣϛ9ㄥ86˙'¡¿"];

export const ENCODERS: Record<string, (text: string) => string> = {
  leet: (text) => [...text].map((symbol) => LEET[symbol.toLowerCase()] ?? symbol).join(''),
  flip: (text) =>
    [...text.toLowerCase()]
      .map((symbol) => FLIPPED[PLAIN.indexOf(symbol)] ?? symbol)
      .reverse()
      .join(''),
  sponge: (text) =>
    [...text].map((symbol, index) => (index % 2 ? symbol.toUpperCase() : symbol.toLowerCase())).join(''),
  rot: (text) => text.replace(/[a-z]/gi, rotate),
  vowels: (text) => text.replace(/[aeiou]/gi, ''),
  mirror: (text) => [...text].reverse().join(''),
  caveman: (text) =>
    text.replace(/[a-z’]+/gi, (word) => {
      const grunt = ['ugh', 'oog', 'rock', 'fire', 'grr', 'big', 'mammoth'][word.length % 7];
      return word === word.toUpperCase() ? grunt.toUpperCase() : grunt;
    }),
  y2k: (text) => text.replace(/\d+/g, (digits) => (digits.length < 3 ? '00' : '1900')),
  cat: (text) =>
    text.replace(/[a-z’]+/gi, (word) => {
      const meow = word.length < 4 ? 'mew' : `m${'e'.repeat(Math.max(1, word.length - 3))}ow`;
      return word === word.toUpperCase() ? meow.toUpperCase() : meow;
    }),
};
