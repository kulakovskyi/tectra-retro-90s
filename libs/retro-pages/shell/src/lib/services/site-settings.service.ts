import { Injectable, effect, inject } from '@angular/core';
import { storedSignal } from '@core-utils/stored-signal';
import { TrailMode } from '@retro-pages/desktop/cursor-trail';
import { DEFAULT_WALLPAPER } from '../data/shell.data';
import { SiteSessionService } from './site-session.service';

@Injectable()
export class SiteSettingsService {
  private readonly session = inject(SiteSessionService);
  readonly wallpaper = storedSignal('wallpaper', DEFAULT_WALLPAPER);
  readonly paper = storedSignal('paper', '#ffff99');
  readonly trail = storedSignal<TrailMode>('trail', 'stars');

  constructor() {
    effect(() => {
      document.body.dataset['wallpaper'] = this.session.entered() ? this.wallpaper() : DEFAULT_WALLPAPER;
    });
  }
}
