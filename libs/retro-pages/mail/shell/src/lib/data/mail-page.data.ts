import { Letter } from '../types/mail-page.interface';

export const LETTERS: Letter[] = [
  {
    id: 'chain',
    from: 'Unknown Sender',
    subject: 'FW: FW: FW: DO NOT DELETE!!!',
    text: 'This letter has been around the world 9 times.\nForward it to 10 friends in 5 minutes or your modem will only connect at 300 baud FOREVER.\nA boy in Ohio deleted it. His cat learned French.',
    action: 'forward',
    label: 'FORWARD TO 10 FRIENDS',
  },
  {
    id: 'dave',
    from: 'DaVe_666',
    subject: 'floppy???',
    text: 'hey\nfloppy\nblue sticker\nyou know which one\n\nPS my mom says hi',
    action: 'reply',
    label: 'REPLY “WHAT FLOPPY?”',
  },
  {
    id: 'love',
    from: 'Secret Admirer',
    subject: 'I_LIKE_YOU.TXT.EXE',
    text: 'I have been watching your visitor counter for weeks.\nPlease open the attachment. It is a poem.\nIt is definitely a poem and not a program.\n\nAttachment: I_LIKE_YOU.TXT.EXE (13 KB)',
    action: 'open',
    label: 'OPEN ATTACHMENT',
  },
  {
    id: 'mom',
    from: 'KevinsMom',
    subject: 'How do I send this',
    text: 'Dear Kevin,\nI am in the next room.\nDid it work?\nDinner is ready.\nHow do I turn off the capital letters. NEVER MIND.\n\nLove, Mom',
    action: 'reply',
    label: 'REPLY “COMING”',
  },
  {
    id: 'mittens',
    from: 'Mittens',
    subject: 'jjjjjjjjjjjjjjjjjjkkkkk',
    text: 'fffffffff;;;;;;;;\n\n\n\n]]]]]]]]]]]]\nmmmmmmmm    m\n\n(Sent by walking)',
    action: 'reply',
    label: 'REPLY “GOOD BOY”',
  },
  {
    id: 'fan',
    from: 'webmaster@rugs.example',
    subject: 'Link exchange?',
    text: 'Dear Webmaster,\nYour rug wallpaper is the finest I have seen on the World Wide Web.\nMay I link to you from my page “World of Rugs”?\nWe have 3 visitors a month and 2 of them are rugs.',
    action: 'reply',
    label: 'REPLY “RUGS 4EVER”',
  },
];
