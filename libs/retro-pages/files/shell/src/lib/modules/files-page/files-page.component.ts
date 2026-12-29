import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDialog, TxDialogFooter } from '@tectra-ng/ui/dialog';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxTable, TxTableCell } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { COLUMNS, FILES } from '../../data/files-page.data';
import { WarezFile } from '../../types/files-page.interface';

@Component({
  selector: 'retro-files-page',
  imports: [PixelSpriteComponent, TxButton, TxDialog, TxDialogFooter, TxProgressBar, TxTable, TxTableCell],
  templateUrl: './files-page.component.html',
  styleUrl: './files-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilesPageComponent {
  protected readonly files = FILES;
  protected readonly columns = COLUMNS;
  protected readonly current = signal<WarezFile | null>(null);
  protected readonly percent = signal(0);
  protected readonly failed = signal(false);
  protected readonly status = signal('');
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly toast = inject(TxToastService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected download(file: WarezFile): void {
    this.current.set(file);
    this.run(true);
  }

  protected retry(): void {
    this.player.modem();
    this.run(false);
  }

  protected cancel(): void {
    clearInterval(this.timer);
    this.current.set(null);
  }

  protected launch(): void {
    const name = this.current()?.name;
    this.cancel();
    if (name === 'NOT_VIRUS.EXE') {
      this.chaos.runVirus();
    } else {
      this.player.beep(180, 0.4);
      this.toast.warn(`${name}: KEVIN.DLL is missing. Ask Dave.`);
    }
  }

  private run(breaks: boolean): void {
    clearInterval(this.timer);
    this.failed.set(false);
    this.percent.set(0);
    this.timer = setInterval(() => {
      const next = Math.min(this.percent() + 3, breaks ? 99 : 100);
      this.percent.set(next);
      this.status.set(`Speed 2.4 KB/s. Time left: ${Math.ceil((100 - next) / 4)} hours...`);
      if (next < (breaks ? 99 : 100)) {
        return;
      }
      clearInterval(this.timer);
      this.player.beep(breaks ? 220 : 990, 0.4);
      this.failed.set(breaks);
      if (breaks) {
        this.status.set('NO CARRIER. Grandma picked up the phone at 99%!!!');
      } else {
        this.status.set('Done! But it does not fit on a floppy.');
        this.toast.success('The file is almost downloaded!');
      }
    }, 70);
  }
}
