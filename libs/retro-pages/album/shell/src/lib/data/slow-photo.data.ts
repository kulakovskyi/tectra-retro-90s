import { drawSprite } from '@ui-kit/pixel-sprite';
import { box } from '../functions/box.function';
import { PhotoScene } from '../types/slow-photo.interface';

export const WIDTH = 120;

export const HEIGHT = 80;

export const SCENES: Record<PhotoScene, (context: CanvasRenderingContext2D) => void> = {
  dacha: (context) => {
    box(context, '#66ccff', 0, 0, WIDTH, 50);
    box(context, '#33aa00', 0, 50, WIDTH, 30);
    box(context, '#ffff00', 98, 6, 12, 12);
    for (let post = 0; post < 15; post++) {
      box(context, '#885522', post * 8 + 1, 42, 5, 16);
    }
    drawSprite(context, 'house', 8, 6, 4);
    drawSprite(context, 'cat', 70, 46, 2);
  },
  carpet: (context) => {
    box(context, '#ddcc99', 0, 0, WIDTH, HEIGHT);
    box(context, '#880000', 10, 4, 100, 58);
    box(context, '#ffcc00', 14, 8, 92, 50);
    box(context, '#aa0000', 17, 11, 86, 44);
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 8; column++) {
        const x = 21 + column * 10;
        const y = 14 + row * 10;
        box(context, (row + column) % 2 ? '#ffcc00' : '#000066', x, y + 2, 8, 4);
        box(context, (row + column) % 2 ? '#ffcc00' : '#000066', x + 2, y, 4, 8);
      }
    }
    drawSprite(context, 'smile', 48, 30, 2);
    box(context, '#0000aa', 46, 54, 30, 26);
  },
  saucer: (context) => {
    box(context, '#000033', 0, 0, WIDTH, HEIGHT);
    for (let star = 0; star < 40; star++) {
      box(context, '#ffffff', (star * 37) % WIDTH, (star * 23) % 55, 1, 1);
    }
    box(context, 'rgba(255, 255, 0, 0.4)', 44, 32, 34, 34);
    drawSprite(context, 'saucer', 36, 14, 3);
    box(context, '#113300', 0, 64, WIDTH, 16);
    drawSprite(context, 'cat', 52, 42, 1);
    drawSprite(context, 'house', 6, 53, 1);
  },
  night: (context) => {
    box(context, '#1a0033', 0, 0, WIDTH, HEIGHT);
    box(context, '#003300', 30, 2, 70, 56);
    box(context, '#663300', 0, 58, WIDTH, 22);
    drawSprite(context, 'computer', 36, 6, 4);
    box(context, '#ffffff', 14, 46, 12, 14);
    box(context, '#884400', 15, 47, 10, 3);
    drawSprite(context, 'disk', 102, 48, 1);
  },
  sea: (context) => {
    box(context, '#ff9966', 0, 0, WIDTH, 34);
    box(context, '#ffff00', 50, 16, 20, 18);
    for (let wave = 0; wave < 6; wave++) {
      box(context, wave % 2 ? '#0066cc' : '#0099ff', 0, 34 + wave * 5, WIDTH, 5);
    }
    box(context, '#ffdd88', 0, 62, WIDTH, 18);
    box(context, '#884400', 96, 28, 4, 40);
    box(context, '#00aa00', 82, 24, 32, 5);
    box(context, '#00aa00', 90, 18, 16, 6);
    drawSprite(context, 'smile', 22, 50, 2);
    drawSprite(context, 'skull', 60, 40, 1);
  },
};
