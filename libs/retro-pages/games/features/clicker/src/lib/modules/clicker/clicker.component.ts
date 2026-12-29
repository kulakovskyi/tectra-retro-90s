import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { HELPERS } from '../../data/clicker.data';
import { Helper } from '../../types/clicker.interface';

@Component({
  selector: 'retro-clicker',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './clicker.component.html',
  styleUrl: './clicker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClickerComponent {
  protected readonly helpers = HELPERS;
  protected readonly owned = storedSignal<Record<string, number>>('clicker-helpers', {});
  protected readonly speed = computed(() =>
    HELPERS.reduce((sum, helper) => sum + (this.owned()[helper.id] ?? 0) * helper.speed, 0),
  );
  private readonly bank = storedSignal('clicker-total', 0);
  protected readonly total = signal(this.bank());
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  constructor() {
    const timer = setInterval(() => this.add(this.speed() / 5), 200);
    const saver = setInterval(() => this.bank.set(this.total()), 2000);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      clearInterval(saver);
      localStorage.setItem('retro-90s-en:clicker-total', String(this.total()));
    });
  }

  protected click(): void {
    this.add(1 + Math.floor(this.speed() / 20));
    this.player.beep(400 + Math.random() * 500, 0.04);
  }

  protected price(helper: Helper): number {
    return Math.ceil(helper.price * 1.16 ** (this.owned()[helper.id] ?? 0));
  }

  protected hire(helper: Helper): void {
    const price = this.price(helper);
    if (this.total() < price) {
      return;
    }
    this.total.update((total) => total - price);
    this.owned.update((owned) => ({ ...owned, [helper.id]: (owned[helper.id] ?? 0) + 1 }));
    this.player.notes([67, 72], 0.07);
  }

  protected format(value: number): string {
    return Math.floor(value).toLocaleString('en-US');
  }

  private add(amount: number): void {
    if (!amount) {
      return;
    }
    this.total.update((total) => total + amount);
    if (this.total() >= 1000) {
      this.stickers.award('clicker');
    }
  }
}
