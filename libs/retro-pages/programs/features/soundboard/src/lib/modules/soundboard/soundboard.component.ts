import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { WindowFrameComponent } from '@ui-kit/window-frame';

@Component({
  selector: 'retro-soundboard',
  imports: [TxButton, WindowFrameComponent],
  templateUrl: './soundboard.component.html',
  styleUrl: './soundboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SoundboardComponent {
  readonly closed = output<void>();
  private readonly player = inject(ChipPlayerService);
  protected readonly pads: {
    name: string;
    severity: 'danger' | 'info' | 'success' | 'warn' | 'help';
    play: () => void;
  }[] = [
    { name: 'MEOW', severity: 'warn', play: () => this.player.hit('meow') },
    { name: 'MODEM', severity: 'info', play: () => this.player.modem() },
    { name: 'CRASH', severity: 'danger', play: () => this.player.crash() },
    {
      name: 'BOING',
      severity: 'success',
      play: () => this.player.notes([40, 52, 45, 57, 50, 62], 0.05, 'sine'),
    },
    { name: 'TA-DA!', severity: 'help', play: () => this.player.notes([67, 0, 67, 72], 0.12) },
    {
      name: 'SAD',
      severity: 'info',
      play: () => this.player.notes([62, 61, 60, 59, 59, 59], 0.28, 'sawtooth'),
    },
    {
      name: 'SIREN',
      severity: 'danger',
      play: () => this.player.notes([76, 71, 76, 71, 76, 71], 0.22),
    },
    {
      name: 'UFO',
      severity: 'help',
      play: () => this.player.notes([72, 74, 76, 78, 80, 78, 76, 74, 72, 74, 76], 0.07, 'sine'),
    },
    { name: 'DRUMS', severity: 'warn', play: () => this.roll() },
  ];

  private roll(): void {
    const start = this.player.now();
    for (let step = 0; step < 14; step++) {
      this.player.hit('snare', start + step * 0.055);
    }
    this.player.hit('kick', start + 0.85);
  }
}
