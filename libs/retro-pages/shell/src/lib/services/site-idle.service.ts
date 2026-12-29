import { DestroyRef, Injectable, inject } from '@angular/core';
import { ChaosService } from '@retro-pages/shared/chaos';
import { IDLE_LIMIT } from '../data/shell.data';
import { SiteSessionService } from './site-session.service';

@Injectable()
export class SiteIdleService {
  private readonly session = inject(SiteSessionService);
  private readonly chaos = inject(ChaosService);
  private stirred = Date.now();

  constructor() {
    const timer = setInterval(() => this.check(), 3000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  stir(): void {
    this.stirred = Date.now();
  }

  private check(): void {
    if (this.session.entered() && this.chaos.show() === 'none' && Date.now() - this.stirred > IDLE_LIMIT) {
      this.chaos.show.set('screensaver');
    }
  }
}
