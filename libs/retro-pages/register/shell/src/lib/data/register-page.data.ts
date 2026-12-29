export const PICTURES = ['cat', 'computer', 'iron', 'skull', 'form', 'joker', 'disk', 'microwave', 'clip'] as const;

export const MONTHS = /january|february|march|april|may|june|july|august|september|october|november|december/i;

export const COLORS = /red|blue|green|pink|yellow|black|white|purple|orange|beige/i;

export const RULES: { text: string; test: (word: string) => boolean }[] = [
  { text: 'It must have at least 6 letters', test: (word) => word.length >= 6 },
  { text: 'It must contain a number', test: (word) => /\d/.test(word) },
  { text: 'It must contain a cat', test: (word) => /cat/i.test(word) },
  { text: 'It must contain a month', test: (word) => MONTHS.test(word) },
  { text: 'It must contain a color', test: (word) => COLORS.test(word) },
  {
    text: 'Its digits must add up to 19',
    test: (word) => [...word.replace(/\D/g, '')].reduce((sum, digit) => sum + Number(digit), 0) === 19,
  },
  { text: 'It must end with excitement', test: (word) => word.endsWith('!') },
];
