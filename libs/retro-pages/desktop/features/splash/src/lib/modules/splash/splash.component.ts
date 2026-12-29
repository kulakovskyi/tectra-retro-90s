import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, output, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { FireLineComponent } from '@ui-kit/fire-line';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { WordArtComponent } from '@ui-kit/word-art';
import { LOG } from '../../data/splash.data';

@Component({
  selector: 'retro-splash',
  imports: [FireLineComponent, PixelSpriteComponent, TxButton, TxProgressBar, WordArtComponent],
  templateUrl: './splash.component.html',
  styleUrl: './splash.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplashComponent {
  readonly entered = output<void>();
  protected readonly dialing = signal(false);
  private readonly shown = signal(0);
  protected readonly lines = computed(() => LOG.slice(0, this.shown()));
  protected readonly percent = computed(() => Math.round((this.shown() / LOG.length) * 100));
  private readonly player = inject(ChipPlayerService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected dial(): void {
    this.dialing.set(true);
    this.player.modem();
    this.timer = setInterval(() => {
      if (this.shown() === LOG.length) {
        this.enter();
        return;
      }
      this.shown.update((count) => count + 1);
    }, 540);
  }

  protected enter(): void {
    clearInterval(this.timer);
    this.player.stopModem();
    this.player.play(0);
    this.entered.emit();
  }
}
