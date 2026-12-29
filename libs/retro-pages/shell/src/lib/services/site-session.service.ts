import { Injectable, inject, signal } from '@angular/core';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService, EncodingService } from '@retro-pages/shared/chaos';
import { ENTERED_KEY } from '../data/shell.data';

@Injectable()
export class SiteSessionService {
  private readonly player = inject(ChipPlayerService);
  private readonly encoding = inject(EncodingService);
  private readonly chaos = inject(ChaosService);
  private readonly state = signal(sessionStorage.getItem(ENTERED_KEY) === '1');
  readonly entered = this.state.asReadonly();

  enter(): void {
    sessionStorage.setItem(ENTERED_KEY, '1');
    this.state.set(true);
  }

  leave(): void {
    this.player.stop();
    this.encoding.restore();
    this.chaos.reset();
    sessionStorage.removeItem(ENTERED_KEY);
    this.state.set(false);
  }
}
