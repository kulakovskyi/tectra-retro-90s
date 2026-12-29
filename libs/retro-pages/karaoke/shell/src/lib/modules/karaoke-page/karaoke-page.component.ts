import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { BEAT, BEATS, SONG } from '../../data/karaoke-page.data';

@Component({
  selector: 'retro-karaoke-page',
  imports: [PixelSpriteComponent, TxButton, TxProgressBar],
  templateUrl: './karaoke-page.component.html',
  styleUrl: './karaoke-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KaraokePageComponent {
  protected readonly playing = signal(false);
  protected readonly verdict = signal('Get on stage and scream along with the bouncing ball!');
  private readonly beat = signal(-1);
  protected readonly line = computed(() => Math.max(0, Math.floor(this.beat() / 8)));
  protected readonly syllable = computed(() => (this.beat() < 0 ? -1 : this.beat() % 8));
  protected readonly current = computed(() => SONG[Math.min(this.line(), SONG.length - 1)]);
  protected readonly following = computed(() =>
    (SONG[this.line() + 1]?.words ?? ['(wild', 'applause)']).join(' ').replaceAll('- ', ''),
  );
  protected readonly progress = computed(() => Math.max(0, Math.round((this.beat() / BEATS) * 100)));
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setTimeout> | undefined;
  private started = 0;
  private readonly shouted = new Set<number>();
  private missed = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected sing(): void {
    this.player.stop();
    this.shouted.clear();
    this.missed = 0;
    this.beat.set(-1);
    this.playing.set(true);
    this.verdict.set('HERE WE GO!!!');
    this.started = performance.now() + 600;
    this.next();
  }

  protected stop(): void {
    clearTimeout(this.timer);
    this.playing.set(false);
    this.verdict.set('Hey, come back! The crowd is throwing slippers!');
  }

  protected shout(): void {
    const position = (performance.now() - this.started) / BEAT;
    const nearest = Math.round(position);
    this.player.hit('meow');
    if (Math.abs(position - nearest) < 0.33 && nearest >= 0 && nearest % 8 < 7 && !this.shouted.has(nearest)) {
      this.shouted.add(nearest);
      this.verdict.set(`HIT!!! ${this.shouted.size}`);
    } else {
      this.missed++;
      this.verdict.set('MISS! Mittens covered his ears.');
    }
  }

  private next(): void {
    const index = this.beat() + 1;
    this.timer = setTimeout(
      () => {
        if (index >= BEATS) {
          this.finish();
          return;
        }
        this.beat.set(index);
        const note = SONG[Math.floor(index / 8)].notes[index % 8];
        if (note) {
          this.player.sing(note, 0.42);
        }
        this.player.hit(index % 2 ? 'snare' : 'kick');
        this.player.hit('hat');
        this.next();
      },
      Math.max(0, this.started + index * BEAT - performance.now()),
    );
  }

  private finish(): void {
    this.playing.set(false);
    this.beat.set(-1);
    const score = Math.max(0, Math.round((this.shouted.size / (SONG.length * 7)) * 100) - this.missed * 2);
    this.player.notes([60, 64, 67, 72, 76, 79, 84], 0.1);
    if (score >= 25) {
      this.stickers.award('star');
    }
    this.verdict.set(
      score > 70
        ? `${score} points! STAR OF THE GARAGE!!!`
        : score > 25
          ? `${score} points. Good enough for Dave’s birthday.`
          : `${score} points. The modem sings better.`,
    );
  }
}
