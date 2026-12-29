import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export const QUESTIONS = [
  {
    text: 'It is 3 AM. What are you doing?',
    answers: ['Downloading one song', 'Sleeping on something warm', 'Flying over the curtains', 'Beeping'],
  },
  {
    text: 'Pick a snack:',
    answers: ['Cold pizza from the keyboard', 'Your sandwich, while you are away', 'Steam', 'Electricity'],
  },
  {
    text: 'Somebody picks up the phone. Your reaction?',
    answers: ['MOOOOM!!!', 'I knock the phone off the table', 'I iron it', 'SKREEEEE-kshhhh'],
  },
  {
    text: 'Your dream vacation:',
    answers: ['A chair in front of a screen', 'A sunny window sill', 'Anywhere with wrinkles', 'A quiet phone line'],
  },
  {
    text: 'Your life motto:',
    answers: ['Just five more minutes', 'If it fits, I sits', 'Press on', 'NO CARRIER'],
  },
];

export const RESULTS: { title: string; text: string; sprite: PixelSpriteName }[] = [
  {
    title: 'YOU ARE KEVIN',
    text: 'You have a home page, a dream and a slightly sticky keyboard. The future belongs to you. After homework.',
    sprite: 'computer',
  },
  {
    title: 'YOU ARE MITTENS',
    text: 'You run this place and everybody knows it. Keep pushing vases off tables. You are doing great.',
    sprite: 'cat',
  },
  {
    title: 'YOU ARE A FLYING IRON',
    text: 'Hot, heavy and unstoppable. People admire you from a safe distance.',
    sprite: 'iron',
  },
  {
    title: 'YOU ARE A 28.8K MODEM',
    text: 'Loud, slow and loved by few. But without you nobody would be here.',
    sprite: 'saucer',
  },
];
