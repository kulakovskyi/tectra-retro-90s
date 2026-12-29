import { GuestbookEntry } from '../types/guestbook-page.interface';

export const MESSAGES = {
  required: 'Empty field! Do not be shy!!!',
  pattern: 'Only spaces? Sneaky!!!',
};

export const ENTRIES: GuestbookEntry[] = [
  {
    id: 3,
    name: 'DaVe_666',
    mood: 'angry',
    stars: 5,
    text: 'Sweet site! Give my floppy back!!!',
    date: '24.12.97 23:58',
  },
  {
    id: 2,
    name: 'Kevin’s Mom',
    mood: 'sleepy',
    stars: 5,
    text: 'Kevin, get off the phone and come to dinner.',
    date: '20.12.97 19:02',
  },
  {
    id: 1,
    name: 'Anonymous',
    mood: 'cool',
    stars: 1,
    text: 'FIRST!!! Woohoo!!!',
    date: '01.09.97 00:01',
  },
];
