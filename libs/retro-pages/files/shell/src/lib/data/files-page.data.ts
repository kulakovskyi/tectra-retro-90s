import { TxTableColumn } from '@tectra-ng/ui/table';
import { WarezFile } from '../types/files-page.interface';

export const FILES: WarezFile[] = [
  { name: 'COOL_PIX.ZIP', about: '3 pictures of cars', size: 412 },
  { name: 'HOMEWORK.DOC', about: 'Biology, “The Hamster”, 7th grade', size: 38 },
  { name: 'NOT_VIRUS.EXE', about: 'Definitely not a virus!!!', size: 13 },
  { name: 'TETRIS_3D.ARJ', about: 'Like Tetris, but slower', size: 640 },
  { name: 'MITTENS.BMP', about: 'Cat in front of a rug', size: 921 },
  { name: 'INTERNET.TXT', about: 'The whole internet, abridged', size: 2 },
];

export const COLUMNS: TxTableColumn[] = [
  { field: 'name', header: 'File', width: '160px' },
  { field: 'about', header: 'What is it' },
  { field: 'size', header: 'Size', width: '84px' },
  { field: 'action', header: 'Click!', sortable: false, width: '96px' },
];
