import { TxTableColumn } from '@tectra-ng/ui/table';
import { Good } from '../types/shop-page.interface';

export const COLUMNS: TxTableColumn[] = [
  { field: 'name', header: 'Item' },
  { field: 'count', header: 'Qty', width: '90px' },
  { field: 'sum', header: 'Disks', width: '100px' },
  { field: 'actions', header: 'Oops', sortable: false, width: '80px' },
];

export const GOODS: Good[] = [
  {
    id: 'iron',
    name: 'Flying iron',
    about: 'Used, 40 flight hours',
    price: 12,
    sprite: 'iron',
    tag: 'HOT',
  },
  {
    id: 'air',
    name: 'Floppy full of air',
    about: 'Genuine Florida air, 1.44 MB',
    price: 1,
    sprite: 'disk',
    tag: 'NEW',
  },
  {
    id: 'skull',
    name: 'Closet skeleton',
    about: 'Quiet, well-read',
    price: 7,
    sprite: 'skull',
    tag: '2 3 FOR THE PRICE OF 4 3',
  },
  {
    id: 'meow',
    name: 'A Mittens meow',
    about: 'Licensed, on cassette',
    price: 3,
    sprite: 'cat',
    tag: 'EXCLUSIVE',
  },
  {
    id: 'ufo',
    name: 'UFO ticket',
    about: 'One way',
    price: 20,
    sprite: 'saucer',
    tag: 'LAST CALL',
  },
  {
    id: 'clip',
    name: 'Clipster to go',
    about: 'Take him. Please',
    price: 0,
    sprite: 'clip',
    tag: 'FREE',
  },
];
