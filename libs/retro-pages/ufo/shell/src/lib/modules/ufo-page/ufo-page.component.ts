import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { CLUES, DO, STRINGS, WHAT, WHO, WHY } from '../../data/ufo-page.data';
import { Clue } from '../../types/ufo-page.interface';

@Component({
  selector: 'retro-ufo-page',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './ufo-page.component.html',
  styleUrl: './ufo-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UfoPageComponent {
  protected readonly chaos = inject(ChaosService);
  protected readonly clues = CLUES;
  protected readonly strings = STRINGS;
  protected readonly current = signal<Clue | null>(null);
  protected readonly theory = signal('Dave is two Daves in a coat.');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  protected inspect(clue: Clue): void {
    this.current.set(clue);
    this.player.notes([69, 72, 76, 74], 0.13, 'sine');
  }

  protected connect(): void {
    const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
    this.theory.set(`${pick(WHO)} ${pick(DO)} ${pick(WHAT)} ${pick(WHY)}`);
    this.player.notes([57, 60, 64, 63], 0.16, 'triangle');
    this.stickers.award('truth');
  }
}
