import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxKnob } from '@tectra-ng/ui/knob';
import { ChipPlayerService } from '@retro-pages/shared/audio';

@Component({
  selector: 'retro-love-meter',
  imports: [FormsModule, TxButton, TxInput, TxKnob],
  templateUrl: './love-meter.component.html',
  styleUrl: './love-meter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoveMeterComponent {
  protected readonly first = signal('');
  protected readonly second = signal('');
  protected readonly percent = signal<number | null>(null);
  protected readonly ready = computed(() => Boolean(this.first().trim() && this.second().trim()));
  protected readonly verdict = computed(() => {
    const percent = this.percent();
    if (percent === null) {
      return 'Enter two names. Science will do the rest.';
    }
    if (percent > 80) {
      return 'WOW! Start picking a font for the wedding invitations!';
    }
    if (percent > 45) {
      return 'Warm! Like a modem in July.';
    }
    return percent > 15 ? 'You could share a pizza. Not the last slice.' : 'Your floppies are not compatible.';
  });
  private readonly player = inject(ChipPlayerService);

  protected measure(): void {
    const pair = [this.first(), this.second()].map((name) => name.trim().toLowerCase()).sort();
    const mark = [...pair.join('♥')].reduce((sum, symbol) => (sum * 31 + symbol.charCodeAt(0)) % 9973, 7);
    this.percent.set(pair.includes('mittens') ? 100 : mark % 101);
    this.player.notes([60, 64, 67, 71, 72], 0.1, 'triangle');
  }
}
