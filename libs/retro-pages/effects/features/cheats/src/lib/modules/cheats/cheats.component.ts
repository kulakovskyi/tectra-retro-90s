import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent, PixelSpriteName } from '@ui-kit/pixel-sprite';
import { Drop } from '../../types/cheats.interface';

@Component({
  selector: 'retro-cheats',
  imports: [PixelSpriteComponent],
  templateUrl: './cheats.component.html',
  styleUrl: './cheats.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '(document:keydown)': 'listen($event)' },
})
export class CheatsComponent {
  protected readonly drops = signal<Drop[]>([]);
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly stickers = inject(StickerBookService);
  private typed = '';
  private serial = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly codes: Record<string, () => void> = {
    mittens: () => this.rain('cat', 'IT IS RAINING CATS!!! Save the curtains!'),
    iron: () => this.rain('iron', 'IRON SHOWER! Your shirts are saved!'),
    floppy: () => this.rain('disk', 'FLOPPY STORM! Dave is catching them with his mouth!'),
    dave: () => this.rain('joker', 'DAVES!!! They all want the floppy!'),
    ufo: () => this.chaos.abduct(),
    zero: () => this.chaos.blackHole(),
    zilla: () => this.chaos.unleash(),
    slime: () => this.chaos.startSlime(),
    disco: () => this.chaos.toggleDisco(),
    flip: () => this.chaos.flip(),
    iddqd: () => this.rain('skull', 'GOD MODE! You are immortal now, but homework is still due.'),
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected listen(event: KeyboardEvent): void {
    if (event.key.length !== 1 || (event.target as HTMLElement).closest?.('input, textarea')) {
      return;
    }
    this.typed = (this.typed + event.key.toLowerCase()).slice(-12);
    const code = Object.keys(this.codes).find((word) => this.typed.endsWith(word));
    if (code) {
      this.typed = '';
      this.stickers.award('cheater');
      this.codes[code]();
    }
  }

  private rain(sprite: PixelSpriteName, text: string): void {
    this.toast.success(text);
    this.player.notes([84, 81, 77, 72, 69, 65, 60], 0.09);
    this.drops.set(
      Array.from({ length: 36 }, () => ({
        id: ++this.serial,
        left: Math.random() * 96,
        delay: Math.random() * 2.5,
        scale: 3 + Math.floor(Math.random() * 5),
        sprite,
      })),
    );
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.drops.set([]), 6000);
  }
}
