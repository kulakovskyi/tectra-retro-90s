import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, model, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialog, TxDialogFooter } from '@tectra-ng/ui/dialog';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { CELLS, PHASES } from '../../data/defrag.data';

@Component({
  selector: 'retro-defrag',
  imports: [TxButton, TxDialog, TxDialogFooter, TxProgressBar],
  templateUrl: './defrag.component.html',
  styleUrl: './defrag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefragComponent {
  readonly visible = model(false);
  protected readonly colors = ['#ffffff', '#0000ff', '#00cccc', '#ff0000'];
  protected readonly cells = signal(
    Array.from({ length: CELLS }, () => (Math.random() < 0.35 ? 0 : 1 + Math.floor(Math.random() * 3))),
  );
  private readonly position = signal(0);
  protected readonly percent = computed(() => Math.round((this.position() / CELLS) * 100));
  protected readonly phase = computed(() =>
    this.percent() === 100
      ? 'Done! 0 bytes freed. It is actually worse now.'
      : PHASES[Math.min(PHASES.length - 1, Math.floor((this.percent() / 100) * PHASES.length))],
  );
  private readonly player = inject(ChipPlayerService);

  constructor() {
    const timer = setInterval(() => this.move(timer), 90);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private move(timer: ReturnType<typeof setInterval>): void {
    const cells = [...this.cells()];
    let position = this.position();
    for (let moved = 0; moved < 4 && position < CELLS; moved++) {
      if (cells[position] === 1) {
        position++;
        continue;
      }
      const source = cells.lastIndexOf(1);
      if (source > position) {
        [cells[position], cells[source]] = [cells[source], cells[position]];
      }
      position++;
    }
    this.cells.set(cells);
    this.position.set(position);
    if (position === CELLS) {
      clearInterval(timer);
      this.player.notes([72, 76, 79, 84]);
    }
  }
}
