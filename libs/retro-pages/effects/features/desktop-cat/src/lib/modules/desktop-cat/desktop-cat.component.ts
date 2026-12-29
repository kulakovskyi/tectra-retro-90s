import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { WORDS } from '../../data/desktop-cat.data';

@Component({
  selector: 'retro-desktop-cat',
  imports: [PixelSpriteComponent],
  templateUrl: './desktop-cat.component.html',
  styleUrl: './desktop-cat.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesktopCatComponent {
  protected readonly x = signal(320);
  protected readonly pace = signal(0);
  protected readonly right = signal(true);
  protected readonly word = signal('');
  private readonly player = inject(ChipPlayerService);
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private walkTimer: ReturnType<typeof setTimeout> | undefined;
  private wordTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.walkTimer = setTimeout(() => this.walk(), 3000);
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.walkTimer);
      clearTimeout(this.wordTimer);
    });
  }

  protected pet(): void {
    this.player.hit('meow');
    this.say(WORDS[Math.floor(Math.random() * WORDS.length)]);
  }

  private walk(): void {
    if (this.still) {
      return;
    }
    const target = 20 + Math.random() * Math.max(100, innerWidth - 120);
    const seconds = Math.abs(target - this.x()) / 85;
    this.right.set(target > this.x());
    this.pace.set(seconds);
    this.x.set(target);
    this.walkTimer = setTimeout(
      () => {
        if (Math.random() < 0.4) {
          this.say(WORDS[Math.floor(Math.random() * WORDS.length)]);
        }
        this.walkTimer = setTimeout(() => this.walk(), 2500 + Math.random() * 6000);
      },
      seconds * 1000 + 100,
    );
  }

  private say(word: string): void {
    this.word.set(word);
    clearTimeout(this.wordTimer);
    this.wordTimer = setTimeout(() => this.word.set(''), 2600);
  }
}
