import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxKnob } from '@tectra-ng/ui/knob';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SNACKS } from '../../data/microwave-page.data';
import { Snack } from '../../types/microwave-page.interface';

@Component({
  selector: 'retro-microwave-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxKnob],
  templateUrl: './microwave-page.component.html',
  styleUrl: './microwave-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MicrowavePageComponent {
  protected readonly snacks = SNACKS;
  protected readonly snack = signal(SNACKS[0]);
  protected readonly seconds = signal(20);
  protected readonly left = signal(0);
  protected readonly state = signal<'idle' | 'cooking' | 'done' | 'boom'>('idle');
  protected readonly report = signal('Pick something. Set the time. Stand back.');
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected choose(snack: Snack): void {
    this.snack.set(snack);
    this.state.set('idle');
    this.report.set(
      snack.name === 'Mittens'
        ? 'He is just sitting there. In the microwave. Because it is a box.'
        : `${snack.name} is on the plate.`,
    );
    this.player.beep(500, 0.05);
  }

  protected cook(): void {
    const snack = this.snack();
    if (snack.name === 'Mittens') {
      this.report.set('NO. The microwave refuses. Mittens refuses. Grandma is on her way. Shame on you.');
      this.player.hit('meow');
      this.chaos.quake();
      return;
    }
    this.state.set('cooking');
    this.left.set(this.seconds());
    this.report.set('Mmmmmmmmmmmmmmmmmmmmmmm...');
    this.timer = setInterval(() => {
      this.left.update((left) => left - 1);
      this.player.beep(118, 0.09);
      if (this.left() <= 0) {
        clearInterval(this.timer);
        this.serve(snack);
      }
    }, 100);
  }

  private serve(snack: Snack): void {
    const [from, to] = snack.perfect;
    if (this.seconds() > to) {
      this.state.set('boom');
      this.report.set(`BOOM!!! ${snack.boom}`);
      this.chaos.quake();
      this.stickers.award('microwave');
      return;
    }
    this.state.set('done');
    this.report.set(`DING! ${this.seconds() < from ? snack.cold : snack.good}`);
    this.player.notes([84, 0, 84, 0, 84], 0.12, 'sine');
  }
}
