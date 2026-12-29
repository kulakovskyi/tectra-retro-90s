import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxRating } from '@tectra-ng/ui/rating';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { BODY, CLOTHES, SLOTS, VERDICTS } from '../../data/dress-page.data';
import { Slot } from '../../types/dress-page.interface';

@Component({
  selector: 'retro-dress-page',
  imports: [FormsModule, TxButton, TxRating],
  templateUrl: './dress-page.component.html',
  styleUrl: './dress-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DressPageComponent {
  protected readonly slots = SLOTS;
  protected readonly verdicts = VERDICTS;
  protected readonly stars = signal(0);
  private readonly look = signal<Record<Slot, number>>({
    hat: 0,
    face: 0,
    shirt: 0,
    pants: 0,
    thing: 0,
  });
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  constructor() {
    afterRenderEffect(() => {
      const look = this.look();
      const context = this.canvas().nativeElement.getContext('2d');
      if (!context) {
        return;
      }
      context.clearRect(0, 0, 32, 44);
      const layers = [BODY, ...this.slots.map(({ id }) => CLOTHES[id][look[id]].boxes)];
      for (const [color, x, y, width, height] of layers.flat()) {
        context.fillStyle = color;
        context.fillRect(x, y, width, height);
      }
    });
  }

  protected wearing(slot: Slot): string {
    return CLOTHES[slot][this.look()[slot]].name;
  }

  protected describe(): string {
    return `Kevin wearing: ${this.slots.map(({ id }) => this.wearing(id)).join(', ')}`;
  }

  protected change(slot: Slot, step: number): void {
    const total = CLOTHES[slot].length;
    this.look.update((look) => ({ ...look, [slot]: (look[slot] + step + total) % total }));
    this.stars.set(0);
    this.player.beep(600, 0.05);
  }

  protected shuffle(): void {
    const pick = (slot: Slot) => Math.floor(Math.random() * CLOTHES[slot].length);
    this.look.set({
      hat: pick('hat'),
      face: pick('face'),
      shirt: pick('shirt'),
      pants: pick('pants'),
      thing: pick('thing'),
    });
    this.stars.set(0);
    this.player.notes([60, 63, 66, 69], 0.06);
  }

  protected judge(): void {
    const look = this.look();
    this.stars.set(1 + ((look.hat * 7 + look.face * 3 + look.shirt * 5 + look.pants * 11 + look.thing) % 5));
    this.player.hit('meow');
    this.stickers.award('fashion');
  }
}
