import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, linkedSignal } from '@angular/core';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { BANNERS } from '../../data/banner-ad.data';

@Component({
  selector: 'retro-banner-ad',
  imports: [PixelSpriteComponent],
  templateUrl: './banner-ad.component.html',
  styleUrl: './banner-ad.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BannerAdComponent {
  readonly first = input(0);
  private readonly index = linkedSignal(() => this.first());
  protected readonly banner = computed(() => BANNERS[this.index() % BANNERS.length]);
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);

  constructor() {
    const timer = setInterval(() => this.index.update((index) => index + 1), 7000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected follow(): void {
    this.player.notes([72, 76, 72, 76], 0.07);
    this.toast.info(this.banner().reply);
  }
}
