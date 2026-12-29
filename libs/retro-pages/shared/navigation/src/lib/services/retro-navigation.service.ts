import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { filter, map } from 'rxjs';
import { HOME_PAGE_ID, RETRO_PAGES } from '../data/navigation.data';

@Injectable()
export class RetroNavigationService {
  private readonly router = inject(Router);
  private readonly player = inject(ChipPlayerService);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  readonly page = computed(() => this.url().split('/')[1] || HOME_PAGE_ID);

  go(id: string): void {
    this.player.beep(700, 0.06);
    void this.router.navigate(['/', id]);
  }

  surf(step: number): void {
    const total = RETRO_PAGES.length;
    const current = RETRO_PAGES.findIndex((page) => page.id === this.page());
    const offset = step || 1 + Math.floor(Math.random() * (total - 1));
    this.go(RETRO_PAGES[(current + offset + total) % total].id);
  }
}
