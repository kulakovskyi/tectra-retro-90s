export const SMILES = [':-)', ':-(', ';-)', ':-P', '8-)', '=)', '@}->--', '(_|_)'];

export const PEOPLE = [
  { name: 'DaVe_666', color: '#ff0000' },
  { name: 'SnOwFlAkE', color: '#ff00ff' },
  { name: 'MoDeRaToR', color: '#00ff00' },
  { name: 'KevinsMom', color: '#ffff00' },
  { name: 'LAMER_01', color: '#00ffff' },
];

export const SMALL_TALK: [number, string][] = [
  [0, 'HELLOOO!! who took my floppy???'],
  [1, 'a/s/l anyone? :) im from Florida? :)'],
  [2, 'CAPS LOCK TURN OFF CAPS LOCK or BAN!!!'],
  [3, 'Kevin, your soup is getting cold.'],
  [4, 'how do i exit the internet???'],
  [0, 'i set a new ringtone on my modem'],
  [1, '@}->-- a rose for everybody'],
  [4, 'it says press any key but i cant find it'],
  [2, 'LAMER_01, LAMER_01, you are here twice from two windows again'],
  [3, 'Who called Australia for 40 minutes?!'],
  [1, 'my pager is beeping, brb'],
  [0, 'anybody got homework? any homework'],
];

export const ANSWERS: [RegExp, number, string][] = [
  [/\b(hi|hey|hello|yo)\b/i, 1, 'omg a newbie! hiiii :)))'],
  [/floppy|disk/i, 0, 'THE FLOPPY WITH THE BLUE STICKER!!! give it back!!!'],
  [/cat|mittens/i, 3, 'Mittens is sleeping on the modem again. It is warm.'],
  [/how are|\bsup\b/i, 1, 'gr8, u?'],
  [/lame|stupid|noob/i, 2, 'Warning!!! One more time and I am telling your mom.'],
  [/bye|cya/i, 0, 'cya! do not forget to hang up'],
  [/secret|password|hack/i, 4, 'the password for TOP SECRET is in the fridge joke'],
  [/\?/, 4, 'i wanted to ask the same thing'],
];
