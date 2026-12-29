export const COLORS = ['#ff0000', '#0000ff', '#ff9900', '#008800', '#cc00cc', '#0099cc'];

export const TOPICS: [RegExp, string, string][] = [
  [/cat|mitten|pet/i, 'album', 'PHOTOS OF A CAT (5 whole photos)'],
  [/game|play|snake|mine|pong/i, 'games', 'FREE GAMES!!! No homework required'],
  [/floppy|disk|dave/i, 'quest', 'MISSING FLOPPY: the full investigation'],
  [/music|song|sing|midi/i, 'karaoke', 'SING LIKE NOBODY IS LISTENING (they are)'],
  [/buy|shop|iron/i, 'shop', 'CHEAP IRONS THAT FLY'],
  [/secret|hack|password/i, 'secret', 'Nothing to see here. Really'],
  [/joke|fun|laugh/i, 'jokes', 'SIX JOKES. One of them is good'],
  [/love|future|fortune|luck/i, 'fortune', 'MADAME KEVIN SEES YOU'],
];

export const DIRECTORY = [
  { name: 'Computers', items: 'Beige (99), Not beige (0)' },
  { name: 'Science', items: 'UFOs (412), Other (3)' },
  { name: 'Pets', items: 'Mittens (1), Wannabes (57)' },
  { name: 'Home', items: 'Rugs (88), Irons (airborne)' },
  { name: 'People', items: 'Kevin (1), Dave (1)' },
  { name: 'Health', items: 'Go outside (0 clicks)' },
];
