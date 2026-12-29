import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTable, TxTableCell } from '@tectra-ng/ui/table';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { COLUMNS, GOODS } from '../../data/shop-page.data';
import { Good } from '../../types/shop-page.interface';

@Component({
  selector: 'retro-shop-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxInput, TxProgressBar, TxTable, TxTableCell, TxTag],
  templateUrl: './shop-page.component.html',
  styleUrl: './shop-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopPageComponent {
  protected readonly goods = GOODS;
  protected readonly columns = COLUMNS;
  protected readonly code = signal('');
  protected readonly delivery = signal<number | null>(null);
  private readonly basket = storedSignal<Record<string, number>>('basket', {});
  protected readonly rows = computed(() =>
    GOODS.filter((good) => this.basket()[good.id] > 0).map((good) => ({
      id: good.id,
      name: good.name,
      count: this.basket()[good.id],
      sum: this.basket()[good.id] * good.price,
    })),
  );
  protected readonly discount = computed(() => this.code().trim().toLowerCase() === 'meatball');
  protected readonly total = computed(() => (this.discount() ? 0 : this.rows().reduce((sum, row) => sum + row.sum, 0)));
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected take(good: Good): void {
    this.basket.update((basket) => ({ ...basket, [good.id]: (basket[good.id] ?? 0) + 1 }));
    this.player.notes([72, 79], 0.07);
  }

  protected drop(id: string): void {
    this.basket.update((basket) => ({ ...basket, [id]: Math.max(0, (basket[id] ?? 0) - 1) }));
    this.player.beep(260, 0.1);
  }

  protected order(): void {
    this.stickers.award('shopper');
    clearInterval(this.timer);
    this.basket.set({});
    this.code.set('');
    this.delivery.set(0);
    this.player.notes([67, 72, 76], 0.1);
    this.toast.success('Order accepted! The pigeon has taken off.');
    this.timer = setInterval(() => {
      this.delivery.update((percent) => Math.min(100, (percent ?? 0) + 2));
      if (this.delivery() === 100) {
        clearInterval(this.timer);
        this.player.hit('meow');
      }
    }, 110);
  }
}
