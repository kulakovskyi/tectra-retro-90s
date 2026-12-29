import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { COLORS, LINES, SPRITES } from '../../data/window-storm.data';
import { StormWindow } from '../../types/window-storm.interface';

@Component({
  selector: 'retro-window-storm',
  imports: [PixelSpriteComponent],
  templateUrl: './window-storm.component.html',
  styleUrl: './window-storm.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WindowStormComponent {
  protected readonly windows = signal<StormWindow[]>([]);
  private readonly player = inject(ChipPlayerService);
  private next = 1;

  constructor() {
    const timer = setInterval(() => {
      if (this.next > 18) {
        clearInterval(timer);
        return;
      }
      this.open();
    }, 300);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected close(id: number): void {
    this.windows.update((windows) => windows.filter((item) => item.id !== id));
    this.open();
  }

  private open(): void {
    const id = this.next++;
    this.player.beep(200 + (id % 8) * 70, 0.08);
    this.windows.update((windows) => [
      ...windows,
      {
        id,
        left: Math.random() * 74,
        top: Math.random() * 72,
        title: `NOT_VIRUS.EXE (${id})`,
        text: LINES[id % LINES.length],
        color: COLORS[id % COLORS.length],
        sprite: SPRITES[id % SPRITES.length],
      },
    ]);
  }
}
