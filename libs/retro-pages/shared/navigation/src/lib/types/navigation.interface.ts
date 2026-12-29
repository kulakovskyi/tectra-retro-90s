import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface MenuPage {
  id: string;
  label: string;
  sprite: PixelSpriteName;
  group?: string;
}
