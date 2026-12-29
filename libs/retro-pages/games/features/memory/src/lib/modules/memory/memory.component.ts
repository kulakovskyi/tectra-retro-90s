import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { FACES } from '../../data/memory.data';
import { shuffle } from '../../functions/shuffle.function';
import { Card } from '../../types/memory.interface';

@Component({
  selector: 'retro-memory',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './memory.component.html',
  styleUrl: './memory.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MemoryComponent {
  protected readonly cards = signal(shuffle());
  protected readonly moves = signal(0);
  private readonly open = signal<number[]>([]);
  protected readonly message = computed(() => {
    if (this.cards().every((card) => card.found)) {
      return `ALL FOUND in ${this.moves()} moves! What was I saying?`;
    }
    return this.moves() ? `Moves: ${this.moves()}` : 'Find the pairs. Do not forget what you are doing.';
  });
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected shown(card: Card): boolean {
    return card.found || this.open().includes(card.id);
  }

  protected deal(): void {
    clearTimeout(this.timer);
    this.open.set([]);
    this.moves.set(0);
    this.cards.set(shuffle());
    this.player.hit('hat');
  }

  protected turn(card: Card): void {
    if (this.shown(card)) {
      return;
    }
    clearTimeout(this.timer);
    const open = this.open().length === 2 ? [] : this.open();
    this.open.set([...open, card.id]);
    this.player.beep(500 + FACES.indexOf(card.face) * 70, 0.08);
    if (this.open().length < 2) {
      return;
    }
    this.moves.update((moves) => moves + 1);
    const pair = this.cards().filter((item) => this.open().includes(item.id));
    if (pair[0].face !== pair[1].face) {
      this.timer = setTimeout(() => this.open.set([]), 900);
      return;
    }
    this.cards.update((cards) => cards.map((item) => (item.face === card.face ? { ...item, found: true } : item)));
    this.open.set([]);
    this.player.notes([72, 79], 0.08);
    if (this.cards().every((item) => item.found)) {
      this.stickers.award('memory');
    }
  }
}
