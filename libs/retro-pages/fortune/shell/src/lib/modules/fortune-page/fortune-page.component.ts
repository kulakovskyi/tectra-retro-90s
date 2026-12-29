import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTag } from '@tectra-ng/ui/tag';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { ADVICES, EVENTS, FRAMES, LATIN, SIGNS, STARTS } from '../../data/fortune-page.data';
import { LoveMeterComponent } from '../love-meter/love-meter.component';

@Component({
  selector: 'retro-fortune-page',
  imports: [LoveMeterComponent, FormsModule, PixelSpriteComponent, TxButton, TxInput, TxSelect, TxTag],
  templateUrl: './fortune-page.component.html',
  styleUrl: './fortune-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FortunePageComponent {
  protected readonly signs = SIGNS.map((sign) => ({ label: sign, value: sign }));
  protected readonly sign = signal('Scorpio');
  protected readonly answer = signal('The ball is polished. The ball is ready. The ball knows all.');
  protected readonly thinking = signal(false);
  protected readonly name = signal('');
  protected readonly style = signal(0);
  protected readonly nick = computed(() => {
    const name = this.name().trim();
    if (!name) {
      return '';
    }
    const [before, after] = FRAMES[this.style() % FRAMES.length];
    return before + [...name.toLowerCase()].map((symbol) => LATIN[symbol] ?? symbol).join('') + after;
  });
  private readonly player = inject(ChipPlayerService);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected predict(): void {
    this.thinking.set(true);
    this.answer.set('The ball is warming up... Do not touch the ball...');
    this.player.notes([57, 60, 63, 66, 69, 72], 0.2, 'sine');
    this.timer = setTimeout(() => {
      const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
      this.answer.set(`${this.sign()}! ${pick(STARTS)} ${pick(EVENTS)}. ${pick(ADVICES)}`);
      this.thinking.set(false);
    }, 1500);
  }
}
