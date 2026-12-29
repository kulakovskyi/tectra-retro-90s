import { PALETTE, SPRITES } from '../data/pixel-sprite.data';
import { PixelSpriteName } from '../types/pixel-sprite.interface';

export function drawSprite(
  context: CanvasRenderingContext2D,
  name: PixelSpriteName,
  left: number,
  top: number,
  scale = 1,
  frame = 0,
): void {
  SPRITES[name][frame].forEach((row, y) =>
    [...row].forEach((symbol, x) => {
      if (PALETTE[symbol]) {
        context.fillStyle = PALETTE[symbol];
        context.fillRect(left + x * scale, top + y * scale, scale, scale);
      }
    }),
  );
}
