export const BEAT = 380;

export const VERSE_ONE = [69, 72, 71, 69, 76, 74, 72];

export const VERSE_TWO = [67, 71, 69, 67, 74, 72, 71];

export const VERSE_THREE = [65, 69, 72, 72, 71, 69, 72];

export const VERSE_FOUR = [64, 68, 71, 71, 74, 71, 69];

export const SONG: { words: string[]; notes: number[] }[] = [
  { words: ['My', 'mo-', 'dem', 'sings', 'through', 'the', 'night:'], notes: VERSE_ONE },
  { words: ['“Mom-', 'my,', 'please', 'hang', 'up', 'the', 'phone!'], notes: VERSE_TWO },
  { words: ['Three', 'per-', 'cent', 'un-', 'til', 'it’s', 'done,'], notes: VERSE_THREE },
  { words: ['let', 'me', 'surf', 'the', 'web', 'a-', 'lone!”'], notes: VERSE_FOUR },
  {
    words: ['Oh,', 'my', 'flop-', 'py,', 'lost', 'and', 'blue,'],
    notes: VERSE_ONE.map((note) => note + 3),
  },
  {
    words: ['Dave', 'is', 'cry-', 'ing', 'o-', 'ver', 'you!'],
    notes: VERSE_TWO.map((note) => note + 3),
  },
  { words: ['Stick-', 'er', 'blue', 'and', 'cor-', 'ner', 'white,'], notes: VERSE_THREE },
  { words: ['please', 'come', 'home', 'to', 'Dave', 'to-', 'night!'], notes: VERSE_FOUR },
];

export const BEATS = SONG.length * 8;
