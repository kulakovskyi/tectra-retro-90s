import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Good {
  id: string;
  name: string;
  sprite: PixelSpriteName;
  wild: number;
}
