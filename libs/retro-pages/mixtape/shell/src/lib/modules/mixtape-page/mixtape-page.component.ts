import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxSelect } from '@tectra-ng/ui/select';
import { storedSignal } from '@core-utils/stored-signal';
import { CHIP_TRACKS, ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SONG_MS } from '../../data/mixtape-page.data';

@Component({
  selector: 'retro-mixtape-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxInput, TxSelect],
  templateUrl: './mixtape-page.component.html',
  styleUrl: './mixtape-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MixtapePageComponent {
  protected readonly slots = [0, 1, 2, 3];
  protected readonly tracks = CHIP_TRACKS.map((track, index) => ({
    label: track.title,
    value: index,
  }));
  protected readonly title = storedSignal('tape-title', 'songs 4 u (not Dave)');
  protected readonly list = storedSignal<number[]>('tape-songs', [1, 3, 0, 4]);
  protected readonly side = signal<'A' | 'B'>('A');
  protected readonly playing = signal(false);
  protected readonly now = signal(0);
  protected readonly progress = signal(0);
  protected readonly message = signal('Four songs. Choose wisely. Track 1 says everything.');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;
  private started = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.playing()) {
        this.stop();
      }
    });
  }

  protected put(slot: number, track: number): void {
    this.list.update((list) => list.map((item, index) => (index === slot ? track : item)));
  }

  protected play(): void {
    clearInterval(this.timer);
    this.started = performance.now();
    this.playing.set(true);
    this.stickers.award('mixtape');
    this.start(0);
    this.timer = setInterval(() => {
      const passed = performance.now() - this.started;
      this.progress.set(Math.min(100, (passed / (SONG_MS * 4)) * 100));
      const slot = Math.floor(passed / SONG_MS);
      if (slot >= 4) {
        this.stop();
        this.message.set('KLUNK. End of the side. Flip it!');
      } else if (slot !== this.now()) {
        this.start(slot);
      }
    }, 250);
  }

  protected stop(): void {
    clearInterval(this.timer);
    this.playing.set(false);
    this.player.stop();
    this.player.tempo.set(100);
    this.message.set('Silence. Also a kind of music.');
  }

  protected flip(): void {
    this.stop();
    this.side.update((side) => (side === 'A' ? 'B' : 'A'));
    this.list.update((list) => [...list].reverse());
    this.progress.set(0);
    this.player.hit('snare');
    this.message.set(`Side ${this.side()}: the same songs, but backwards in feelings.`);
  }

  protected rewind(): void {
    this.stop();
    this.progress.set(0);
    this.player.notes([84, 82, 80, 79, 77, 75, 74, 72, 70, 68, 67, 65], 0.05, 'sawtooth');
    this.message.set('Whirrrrrrr. You need a hexagonal pencil. A round one just slips.');
  }

  private start(slot: number): void {
    this.now.set(slot);
    this.player.tempo.set(this.side() === 'A' ? 100 : 74);
    this.player.play(this.list()[slot]);
    this.message.set(
      ['Track 1: “Hi.”', 'Track 2: “I like your modem.”', 'Track 3: “This one is about us.”', 'Track 4: “OK bye.”'][
        slot
      ],
    );
  }
}
