import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { PAPER } from '../../data/printer.data';

@Component({
  selector: 'retro-printer',
  imports: [TxButton, WindowFrameComponent],
  templateUrl: './printer.component.html',
  styleUrl: './printer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrinterComponent {
  readonly closed = output<void>();
  protected readonly printed = signal('');
  protected readonly status = signal('WARMING UP');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    this.print();
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected print(): void {
    clearInterval(this.timer);
    this.printed.set('');
    this.status.set('BZZZT-BZZZT');
    let line = 0;
    this.timer = setInterval(() => {
      if (line === PAPER.length) {
        clearInterval(this.timer);
        this.status.set('PC LOAD LETTER');
        this.player.beep(160, 0.6);
        this.stickers.award('printer');
        return;
      }
      this.printed.update((text) => `${text}${PAPER[line]}\n`);
      if (PAPER[line++]) {
        this.player.notes([95, 0, 97, 95, 0, 97], 0.03, 'sawtooth');
      }
    }, 230);
  }
}
