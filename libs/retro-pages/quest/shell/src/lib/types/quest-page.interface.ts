import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface Choice {
  text: string;
  to: string;
  needs?: string;
  without?: string;
  gives?: string;
  takes?: string;
}

export interface Scene {
  title: string;
  text: string;
  sprite: PixelSpriteName;
  color: string;
  choices: Choice[];
}

export interface Progress {
  scene: string;
  bag: string[];
  steps: number;
}
