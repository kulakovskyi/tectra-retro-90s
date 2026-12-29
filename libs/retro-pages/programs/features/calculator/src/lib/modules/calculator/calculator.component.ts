import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { EXCUSES, KEYS } from '../../data/calculator.data';

@Component({
  selector: 'retro-calculator',
  imports: [TxButton, WindowFrameComponent],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculatorComponent {
  readonly closed = output<void>();
  protected readonly keys = KEYS;
  protected readonly display = signal('0');
  protected readonly note = signal('');
  private readonly player = inject(ChipPlayerService);
  private left = 0;
  private sign = '';
  private fresh = true;
  private sums = 0;

  protected press(key: string): void {
    this.player.beep(300 + this.keys.indexOf(key) * 45, 0.05);
    if (/\d/.test(key)) {
      this.display.update((text) => (this.fresh || text === '0' ? key : (text + key).slice(0, 12)));
      this.fresh = false;
      this.note.set('');
      return;
    }
    if (key === 'C') {
      this.display.set('0');
      this.sign = '';
      this.fresh = true;
      this.note.set('');
      return;
    }
    const right = Number(this.display()) || 0;
    const result = this.sign && !this.fresh ? this.solve(this.left, this.sign, right) : right;
    if (key === '=') {
      this.sums++;
      const wrong = this.sign && this.sums % 3 === 0 && Number.isFinite(result);
      this.display.set(this.show(wrong ? result + 1 : result));
      this.note.set(
        Number.isFinite(result) ? (wrong ? EXCUSES[(this.sums / 3) % EXCUSES.length] : '') : 'you broke math',
      );
      this.sign = '';
    } else {
      this.left = Number.isFinite(result) ? result : 0;
      this.display.set(this.show(result));
      this.sign = key;
      this.note.set(key);
    }
    this.fresh = true;
  }

  private solve(left: number, sign: string, right: number): number {
    switch (sign) {
      case '+':
        return left + right;
      case '−':
        return left - right;
      case '×':
        return left * right;
      default:
        return left / right;
    }
  }

  private show(value: number): string {
    return Number.isFinite(value) ? String(Number(value.toPrecision(9))) : 'MEOW';
  }
}
