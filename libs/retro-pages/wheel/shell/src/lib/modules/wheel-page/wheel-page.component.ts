import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTagList } from '@tectra-ng/ui/tag';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { PRIZES, SECTOR } from '../../data/wheel-page.data';

@Component({
  selector: 'retro-wheel-page',
  imports: [PixelSpriteComponent, TxButton, TxTagList],
  templateUrl: './wheel-page.component.html',
  styleUrl: './wheel-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WheelPageComponent {
  protected readonly prizes = PRIZES;
  protected readonly sector = SECTOR;
  protected readonly background = `conic-gradient(${PRIZES.map(
    (prize, index) => `${prize.color} ${index * SECTOR}deg ${(index + 1) * SECTOR}deg`,
  ).join(', ')})`;
  protected readonly angle = signal(0);
  protected readonly spinning = signal(false);
  protected readonly message = signal('The wheel is greased with butter. Go on.');
  protected readonly won = storedSignal<{ value: string }[]>('prizes', []);
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly stickers = inject(StickerBookService);
  private readonly timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach((timer) => clearTimeout(timer)));
  }

  protected spin(): void {
    const winner = Math.floor(Math.random() * PRIZES.length);
    const target = 360 - (winner * SECTOR + SECTOR / 2) + (Math.random() - 0.5) * SECTOR * 0.7;
    const turns = Math.ceil(this.angle() / 360) + 5;
    this.angle.set(turns * 360 + target);
    this.spinning.set(true);
    this.message.set('Round and round...');
    let delay = 0;
    for (let tick = 0; tick < 26; tick++) {
      delay += 40 + tick * tick * 0.45;
      this.timers.push(setTimeout(() => this.player.hit('hat'), delay));
    }
    this.timers.push(setTimeout(() => this.finish(winner), 4100));
  }

  private finish(winner: number): void {
    const prize = PRIZES[winner];
    this.spinning.set(false);
    this.message.set(prize.text);
    this.won.update((won) => [{ value: prize.name }, ...won].slice(0, 20));
    this.stickers.award('wheel');
    this.player.notes([67, 72, 76, 79], 0.09);
    if (prize.name === 'QUAKE') {
      this.chaos.quake();
    } else if (prize.name === 'FIREWORKS') {
      this.chaos.salute();
    } else if (prize.name === 'UPSIDE') {
      this.chaos.flip();
    } else if (prize.name === 'MEOW') {
      this.player.hit('meow');
    }
  }
}
