import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService, STICKERS } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';

@Component({
  selector: 'retro-stickers-page',
  imports: [PixelSpriteComponent, TxButton, TxProgressBar],
  templateUrl: './stickers-page.component.html',
  styleUrl: './stickers-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StickersPageComponent {
  protected readonly book = inject(StickerBookService);
  protected readonly stickers = STICKERS;
  protected readonly percent = computed(() => Math.round((this.book.count() / STICKERS.length) * 100));
  protected readonly verdict = computed(() => {
    const count = this.book.count();
    if (count === STICKERS.length) {
      return 'EVERYTHING! Please go outside now.';
    }
    return count > 12 ? 'Dave is getting jealous.' : count > 4 ? 'Not bad!' : 'Click more things!';
  });
  private readonly player = inject(ChipPlayerService);

  protected peel(): void {
    this.book.clear();
    this.player.crash();
  }
}
