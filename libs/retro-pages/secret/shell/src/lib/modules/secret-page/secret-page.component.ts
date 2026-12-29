import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SCRIPT } from '../../data/secret-page.data';
import { DigitalRainComponent } from '../digital-rain/digital-rain.component';

@Component({
  selector: 'retro-secret-page',
  imports: [DigitalRainComponent, FormsModule, PixelSpriteComponent, TxButton, TxInput],
  templateUrl: './secret-page.component.html',
  styleUrl: './secret-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecretPageComponent {
  protected readonly open = signal(false);
  protected readonly word = signal('');
  protected readonly hint = signal('Hint: the word is hidden in the JOKES. A hacker, a fridge...');
  protected readonly typed = signal('');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected check(): void {
    if (this.word().trim().toLowerCase() === 'meatball') {
      this.open.set(true);
      this.stickers.award('hacker');
      this.player.notes([60, 64, 67, 72]);
      this.hack();
      return;
    }
    this.player.beep(140, 0.5);
    this.hint.set('WRONG!!! The police are on their way! (the hint is in the JOKES)');
  }

  protected hack(): void {
    clearInterval(this.timer);
    const text = SCRIPT.join('\n');
    let length = 0;
    this.timer = setInterval(() => {
      this.typed.set(text.slice(0, ++length));
      if (length % 6 === 0) {
        this.player.beep(1100, 0.02);
      }
      if (length >= text.length) {
        clearInterval(this.timer);
      }
    }, 38);
  }
}
