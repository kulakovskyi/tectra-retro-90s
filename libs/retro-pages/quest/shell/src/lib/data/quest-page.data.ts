import { Progress, Scene } from '../types/quest-page.interface';

export const START: Progress = { scene: 'room', bag: [], steps: 0 };

export const SCENES: Record<string, Scene> = {
  room: {
    title: 'YOUR ROOM',
    text: 'Morning. The modem is warm, the cocoa is cold. Dave has paged you for the hundredth time about his floppy with the blue sticker. Time to find it.',
    sprite: 'computer',
    color: '#000080',
    choices: [
      { text: 'Look under the sofa', to: 'sofa' },
      { text: 'Go to the kitchen', to: 'kitchen' },
      { text: 'Go down to the basement', to: 'basement' },
      { text: 'Go outside', to: 'yard' },
    ],
  },
  sofa: {
    title: 'UNDER THE SOFA',
    text: 'It is dark. The dust bunnies are as big as Mittens. Mittens is here too. He is lying on something and hissing like a modem.',
    sprite: 'cat',
    color: '#331a00',
    choices: [
      { text: 'Politely ask him to move', to: 'hiss' },
      { text: 'Offer him a meatball', to: 'cat', needs: 'Meatball', takes: 'Meatball' },
      { text: 'Thank Mittens once more', to: 'thanks', needs: 'Fixed floppy' },
      { text: 'Crawl back out', to: 'room' },
    ],
  },
  thanks: {
    title: 'MITTENS IS PLEASED',
    text: 'Mittens purrs at 28800 hertz. Somewhere in Florida somebody just got connected to the internet.',
    sprite: 'cat',
    color: '#006633',
    choices: [{ text: 'Off to Dave!', to: 'yard' }],
  },
  hiss: {
    title: 'MITTENS OBJECTS',
    text: 'Mittens looks at you like a principal at a kid with gum. No bribe, no deal. The air smells of meatball expectations.',
    sprite: 'cat',
    color: '#660000',
    choices: [{ text: 'Retreat with dignity', to: 'room' }],
  },
  kitchen: {
    title: 'THE KITCHEN',
    text: 'Grandma is frying meatballs and watching “The Bold and the Fluffy”. One meatball on the edge seems to be winking at you.',
    sprite: 'house',
    color: '#884400',
    choices: [
      { text: 'Take the meatball', to: 'fried', without: 'Meatball', gives: 'Meatball' },
      { text: 'Ask grandma for duct tape', to: 'tape', without: 'Duct tape', gives: 'Duct tape' },
      { text: 'Back to your room', to: 'room' },
    ],
  },
  fried: {
    title: 'OPERATION MEATBALL',
    text: 'You have the meatball! Grandma saw everything, but only said: “Take a napkin”. You did not take a napkin.',
    sprite: 'smile',
    color: '#006600',
    choices: [
      { text: 'Look around the kitchen', to: 'kitchen' },
      { text: 'Run to the sofa', to: 'sofa' },
    ],
  },
  tape: {
    title: 'THE DUCT TAPE',
    text: 'Grandma takes it out of a jewelry box like a family treasure. “Grandpa fixed the TV with it. And the tractor. And himself.”',
    sprite: 'tv',
    color: '#003399',
    choices: [
      { text: 'Look around the kitchen', to: 'kitchen' },
      { text: 'Back to your room', to: 'room' },
    ],
  },
  basement: {
    title: 'THE BASEMENT',
    text: 'A single light bulb swings. In the corner hums a refrigerator nobody ever bought. Something behind it glows green.',
    sprite: 'skull',
    color: '#112211',
    choices: [
      { text: 'Look behind the refrigerator', to: 'portal' },
      { text: 'Leave slowly without turning around', to: 'room' },
    ],
  },
  portal: {
    title: 'A PORTAL TO 2026',
    text: 'You see the future. Everybody carries a computer in a pocket and uses it to look at cats. Nobody has heard of floppies. They think it is a 3D printed save icon.',
    sprite: 'saucer',
    color: '#003322',
    choices: [
      {
        text: 'Close it. This future is not ready for you',
        to: 'basement',
        gives: 'Shiny black rectangle',
        without: 'Shiny black rectangle',
      },
      { text: 'Run', to: 'room' },
    ],
  },
  cat: {
    title: 'FLOPPY FOUND!',
    text: 'Mittens ate the meatball and moved over. There is THE FLOPPY! But a corner is chewed off and the sticker hangs on by pure hope.',
    sprite: 'disk',
    color: '#003366',
    choices: [
      { text: 'Take the floppy', to: 'broken', without: 'Chewed floppy', gives: 'Chewed floppy' },
      { text: 'Back to your room', to: 'room' },
    ],
  },
  broken: {
    title: 'HOMEWORK IN DANGER',
    text: 'The label says: “HOMEWORK. DO NOT FORMAT. DO NOT CHEW”. Too late. It has to be fixed with something strong and sticky.',
    sprite: 'skull',
    color: '#440044',
    choices: [
      {
        text: 'Wrap it in duct tape',
        to: 'fixed',
        needs: 'Duct tape',
        takes: 'Chewed floppy',
        gives: 'Fixed floppy',
      },
      { text: 'Look for duct tape', to: 'kitchen' },
      { text: 'Bring it as it is', to: 'yard' },
    ],
  },
  fixed: {
    title: 'FIXED FOREVER',
    text: 'The floppy is now 90% duct tape. It will outlive us all, a nuclear winter and possibly Dave.',
    sprite: 'disk',
    color: '#0000cc',
    choices: [{ text: 'Off to Dave!', to: 'yard' }],
  },
  yard: {
    title: 'DAVE’S PORCH',
    text: 'A plastic flamingo stares at you. Somebody wrote “Kevin + Internet = Love” on the mailbox. It is mom’s handwriting.',
    sprite: 'lock',
    color: '#445544',
    choices: [
      { text: 'Ring the bell with the fixed floppy', to: 'win', needs: 'Fixed floppy' },
      { text: 'Ring the bell with the chewed floppy', to: 'lose', needs: 'Chewed floppy' },
      { text: 'Ring the bell empty-handed', to: 'empty', without: 'Fixed floppy' },
      { text: 'Offer the shiny black rectangle', to: 'phone', needs: 'Shiny black rectangle' },
      { text: 'Go home', to: 'room' },
    ],
  },
  phone: {
    title: 'DAVE IS NOT IMPRESSED',
    text: '— What is it?\n— A computer from 2026.\n— Does it have a floppy drive?\n— No.\n— Then it is not a computer.',
    sprite: 'joker',
    color: '#663300',
    choices: [{ text: 'He has a point', to: 'yard' }],
  },
  empty: {
    title: 'DAVE IS UNHAPPY',
    text: '— Did you bring it?\n— No.\n— Then why are you here?\n— Just because.\nThe door closed. Then it opened again and a slipper flew out.',
    sprite: 'joker',
    color: '#990000',
    choices: [
      {
        text: 'Leave with the slipper',
        to: 'yard',
        gives: 'Dave’s slipper',
        without: 'Dave’s slipper',
      },
      { text: 'Leave proudly', to: 'yard' },
    ],
  },
  lose: {
    title: 'DAVE IS IN SHOCK',
    text: '— It is CHEWED!!!\n— That was Mittens.\n— Fix it before I call your mom!\nThere must be duct tape somewhere at home.',
    sprite: 'skull',
    color: '#990000',
    choices: [{ text: 'Rush home', to: 'broken' }],
  },
  win: {
    title: 'THE FLOPPY IS BACK!!!',
    text: 'Dave is crying. Mittens is crying. The neighbor is crying too, but that is because of the karaoke. The homework “The Hamster” is safe. A+ guaranteed!',
    sprite: 'cup',
    color: '#cc6600',
    choices: [],
  },
};
