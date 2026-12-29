import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxConfetti } from '@tectra-ng/blocks/confetti';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialog, TxDialogFooter } from '@tectra-ng/ui/dialog';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';

@Component({
  selector: 'retro-popup-ads',
  imports: [PixelSpriteComponent, TxButton, TxConfetti, TxDialog, TxDialogFooter],
  templateUrl: './popup-ads.component.html',
  styleUrl: './popup-ads.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PopupAdsComponent {
  protected readonly winner = signal(false);
  protected readonly second = signal(false);
  protected readonly third = signal(false);
  protected readonly run = signal({ x: 0, y: 0, times: 0 });
  protected readonly party = signal(0);
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private prizeTaken = false;

  constructor() {
    const timer = setTimeout(() => this.winner.set(true), 9000);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }

  protected escape(): void {
    this.run.update((run) =>
      run.times < 6
        ? { x: Math.random() * 180 - 90, y: Math.random() * 46, times: run.times + 1 }
        : { x: 0, y: 0, times: run.times },
    );
    this.player.beep(900 + this.run().times * 80, 0.05);
  }

  protected claim(): void {
    this.prizeTaken = true;
    this.winner.set(false);
    this.party.update((run) => run + 1);
    this.player.beep(1320, 0.4);
    this.toast.success('Your prize: a virtual cookie! Print it on a dot matrix printer.');
  }

  protected onWinner(visible: boolean): void {
    if (!visible && !this.prizeTaken) {
      this.second.set(true);
    }
  }

  protected onSecond(visible: boolean): void {
    if (!visible) {
      this.third.set(true);
    }
  }
}
