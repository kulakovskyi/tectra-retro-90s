import { DestroyRef, Injectable, inject } from '@angular/core';
import { ChaosService } from '@retro-pages/shared/chaos';
import { SURPRISE_INTERVAL } from '../data/shell.data';
import { SiteSessionService } from './site-session.service';

@Injectable()
export class SiteSurprisesService {
  private readonly session = inject(SiteSessionService);
  private readonly chaos = inject(ChaosService);
  private readonly surprises = [
    () => this.chaos.quake(),
    () => this.chaos.salute(),
    () => this.chaos.abduct(),
    () => this.chaos.startFlood(),
    () => this.chaos.startSlime(),
    () => this.chaos.takeover(),
    () => this.chaos.unleash(),
  ];

  constructor() {
    const timer = setInterval(() => this.strike(), SURPRISE_INTERVAL);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private strike(): void {
    if (this.session.entered() && this.chaos.surprises() && this.chaos.show() === 'none' && !document.hidden) {
      this.surprises[Math.floor(Math.random() * this.surprises.length)]();
    }
  }
}
