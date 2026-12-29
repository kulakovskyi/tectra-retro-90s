import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { FILES, THREATS } from '../../data/antivirus.data';

@Component({
  selector: 'retro-antivirus',
  imports: [TxButton, TxProgressBar, WindowFrameComponent],
  templateUrl: './antivirus.component.html',
  styleUrl: './antivirus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AntivirusComponent {
  readonly closed = output<void>();
  protected readonly percent = signal(0);
  protected readonly file = signal('');
  protected readonly threats = signal<string[]>([]);
  protected readonly done = signal(false);
  protected readonly note = signal('Your free trial expired in 1994.');
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    this.scan();
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected scan(): void {
    clearInterval(this.timer);
    let index = 0;
    this.percent.set(0);
    this.threats.set([]);
    this.done.set(false);
    this.timer = setInterval(() => {
      this.file.set(FILES[index]);
      const threat = THREATS[index];
      if (threat) {
        this.threats.update((threats) => [...threats, threat]);
        this.player.beep(180, 0.3);
      } else {
        this.player.beep(1200, 0.02);
      }
      index++;
      this.percent.set(index * 10);
      if (index === FILES.length) {
        clearInterval(this.timer);
        this.done.set(true);
        this.player.notes([72, 68, 72, 68], 0.14);
      }
    }, 420);
  }

  protected clean(): void {
    this.chaos.cat.set(false);
    this.player.hit('meow');
    this.note.set('The cat is in quarantine. It opened the door in 4 seconds.');
    setTimeout(() => this.chaos.cat.set(true), 4000);
  }
}
