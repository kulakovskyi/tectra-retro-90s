import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { PAWS } from '../../data/notepad.data';

@Component({
  selector: 'retro-notepad',
  imports: [FormsModule, TxButton, TxInput, TxTextarea, WindowFrameComponent],
  templateUrl: './notepad.component.html',
  styleUrl: './notepad.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotepadComponent {
  readonly closed = output<void>();
  protected readonly text = storedSignal(
    'notepad',
    'THE HAMSTER\nby Kevin, 7th grade\n\nThe hamster is a small animal. It is round. In conclusion, the hamster is a hamster.\n',
  );
  protected readonly status = signal('Saved. Probably.');
  private readonly player = inject(ChipPlayerService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected walk(): void {
    clearInterval(this.timer);
    let steps = 0;
    this.status.set('Mittens is typing...');
    this.timer = setInterval(() => {
      this.text.update((text) => (text + PAWS[Math.floor(Math.random() * PAWS.length)]).slice(0, 2000));
      this.player.beep(300 + Math.random() * 500, 0.04);
      if (++steps === 8) {
        clearInterval(this.timer);
        this.player.hit('meow');
        this.status.set('Mittens is proud of this chapter.');
      }
    }, 220);
  }
}
