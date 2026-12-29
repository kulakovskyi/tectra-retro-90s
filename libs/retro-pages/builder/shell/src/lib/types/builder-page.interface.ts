import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Site {
  id: number;
  title: string;
  text: string;
  background: string;
  font: string;
  mascot: PixelSpriteName;
  fire: boolean;
  blink: boolean;
  construction: boolean;
}
