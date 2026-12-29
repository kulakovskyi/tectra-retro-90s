import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { BACKGROUNDS, ENDINGS, HEROES, MIDDLES, OPENERS } from '../../data/comic-page.data';
import { pick } from '../../functions/pick.function';
import { Panel } from '../../types/comic-page.interface';

@Component({
  selector: 'retro-comic-page',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './comic-page.component.html',
  styleUrl: './comic-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComicPageComponent {
  protected readonly panels = signal<Panel[]>([]);
  protected readonly title = signal('');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private episode = 0;

  constructor() {
    this.write();
  }

  protected next(): void {
    this.write();
    this.player.notes([60, 72, 60, 67], 0.07);
    if (this.episode > 5) {
      this.stickers.award('comic');
    }
  }

  private write(): void {
    const left = pick(HEROES);
    const right = pick(HEROES.filter((hero) => hero !== left));
    this.episode++;
    this.title.set(
      `Episode ${this.episode}: ${pick(['The Mystery', 'Trouble', 'A Normal Day', 'The Return', 'Lunch'])}`,
    );
    this.panels.set(
      [OPENERS, MIDDLES, ENDINGS].map((lines) => {
        const [text, reply] = pick(lines);
        return { left, right, text, reply, background: pick(BACKGROUNDS) };
      }),
    );
  }
}
