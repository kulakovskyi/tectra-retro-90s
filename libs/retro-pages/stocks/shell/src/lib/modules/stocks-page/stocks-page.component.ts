import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxChartSeries } from '@tectra-ng/charts/core';
import { TxLineChart } from '@tectra-ng/charts/line';
import { TxButton } from '@tectra-ng/ui/button';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { EVENTS, GOODS, HISTORY } from '../../data/stocks-page.data';

@Component({
  selector: 'retro-stocks-page',
  imports: [PixelSpriteComponent, TxButton, TxLineChart],
  templateUrl: './stocks-page.component.html',
  styleUrl: './stocks-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StocksPageComponent {
  protected readonly goods = GOODS;
  protected readonly buttons = storedSignal('buttons', 200);
  protected readonly owned = storedSignal<Record<string, number>>('stocks', {});
  protected readonly news = signal('The market is open. Somebody brought cookies.');
  private readonly prices = signal<Record<string, number[]>>(
    Object.fromEntries(GOODS.map((good) => [good.id, this.past(good.wild)])),
  );
  private readonly tick = signal(HISTORY);
  protected readonly categories = computed(() =>
    Array.from({ length: HISTORY }, (_, index) => `${this.tick() - HISTORY + index + 1}`),
  );
  protected readonly series = computed<TxChartSeries[]>(() =>
    GOODS.map((good) => ({ name: good.id, data: this.prices()[good.id] })),
  );
  protected readonly worth = computed(() =>
    GOODS.reduce((sum, good) => sum + (this.owned()[good.id] ?? 0) * this.price(good.id), this.buttons()),
  );
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  constructor() {
    const timer = setInterval(() => this.trade(), 1600);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected price(id: string): number {
    return this.prices()[id][HISTORY - 1];
  }

  protected change(id: string): number {
    const prices = this.prices()[id];
    return prices[HISTORY - 1] - prices[HISTORY - 2];
  }

  protected buy(id: string): void {
    this.buttons.update((buttons) => buttons - this.price(id));
    this.owned.update((owned) => ({ ...owned, [id]: (owned[id] ?? 0) + 1 }));
    this.player.notes([67, 72], 0.06);
  }

  protected sell(id: string): void {
    this.buttons.update((buttons) => buttons + this.price(id));
    this.owned.update((owned) => ({ ...owned, [id]: owned[id] - 1 }));
    this.player.notes([72, 67], 0.06);
    this.stickers.award('broker');
  }

  protected bankrupt(): void {
    this.buttons.update((buttons) => buttons + 50);
    this.news.set('Grandma opens the button jar. The economy is saved!');
    this.player.notes([60, 64, 67], 0.1);
  }

  private trade(): void {
    const event = Math.random() < 0.22 ? EVENTS[Math.floor(Math.random() * EVENTS.length)] : null;
    if (event) {
      this.news.set(event[0]);
    }
    this.tick.update((tick) => tick + 1);
    this.prices.update((prices) =>
      Object.fromEntries(
        GOODS.map((good) => {
          const last = prices[good.id][HISTORY - 1];
          const pull = (50 - last) * 0.04;
          const shock = event?.[1] === good.id ? event[2] : 0;
          const price = Math.max(2, Math.round(last + pull + shock + (Math.random() - 0.5) * good.wild * 2));
          return [good.id, [...prices[good.id].slice(1), price]];
        }),
      ),
    );
  }

  private past(wild: number): number[] {
    let price = 30 + Math.random() * 40;
    return Array.from({ length: HISTORY }, () => {
      price = Math.max(4, price + (Math.random() - 0.5) * wild * 2);
      return Math.round(price);
    });
  }
}
