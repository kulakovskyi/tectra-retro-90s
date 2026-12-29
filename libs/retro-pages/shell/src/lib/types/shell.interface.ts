import { PixelSpriteName } from '@ui-kit/pixel-sprite';

export interface SiteOption<T = string> {
  label: string;
  value: T;
}

export interface SiteBadge {
  text: string;
  background: string;
  color: string;
}

export interface VacancySticker {
  text: string;
  sprite: PixelSpriteName;
  color: string;
  tilt: number;
}
