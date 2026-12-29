import { computed, inject, Injectable } from '@angular/core';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { STICKERS } from '../data/stickers.data';

@Injectable()
export class StickerBookService {
  readonly earned = storedSignal<string[]>('stickers', []);
  readonly count = computed(() => this.earned().length);
  private readonly visited = storedSignal<string[]>('visited', []);
  private readonly disasters = storedSignal<string[]>('disasters', []);
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);

  award(id: string): void {
    const sticker = STICKERS.find((item) => item.id === id);
    if (!sticker || this.earned().includes(id)) {
      return;
    }
    this.earned.update((earned) => [...earned, id]);
    this.player.notes([72, 76, 79, 84], 0.07);
    this.toast.success(`NEW STICKER: “${sticker.title}” (${this.count()} of ${STICKERS.length})`);
  }

  visit(page: string, total: number): void {
    if (this.visited().includes(page)) {
      return;
    }
    this.visited.update((visited) => [...visited, page]);
    if (this.visited().length >= 5) {
      this.award('tourist');
    }
    if (this.visited().length >= total) {
      this.award('explorer');
    }
  }

  disaster(name: string): void {
    if (!this.disasters().includes(name)) {
      this.disasters.update((disasters) => [...disasters, name]);
    }
    if (this.disasters().length >= 4) {
      this.award('disaster');
    }
  }

  clear(): void {
    this.earned.set([]);
    this.visited.set([]);
    this.disasters.set([]);
  }
}
