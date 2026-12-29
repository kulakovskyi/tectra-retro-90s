import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxToastService } from '@tectra-ng/ui/toast';
import { WindowFrameComponent } from '@ui-kit/window-frame';

@Component({
  selector: 'retro-big-letters',
  imports: [FormsModule, TxButton, TxInput, WindowFrameComponent],
  templateUrl: './big-letters.component.html',
  styleUrl: './big-letters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigLettersComponent {
  readonly closed = output<void>();
  protected readonly text = signal('KEVIN');
  protected readonly brush = signal(0);
  protected readonly ink = computed(() => '#$@*MX'[this.brush() % 6]);
  private readonly canvas = document.createElement('canvas');
  protected readonly art = computed(() => this.draw(this.text().toUpperCase(), this.ink()));
  private readonly toast = inject(TxToastService);

  protected copy(): void {
    navigator.clipboard.writeText(this.art()).then(
      () => this.toast.success('Copied! Now paste it into every guestbook you know.'),
      () => this.toast.error('The clipboard is busy. Try a pencil.'),
    );
  }

  private draw(text: string, ink: string): string {
    const context = this.canvas.getContext('2d', { willReadFrequently: true });
    if (!context || !text.trim()) {
      return '';
    }
    this.canvas.width = 88;
    this.canvas.height = 15;
    context.font = 'bold 17px Arial, sans-serif';
    context.fillText(text, 0, 13.5, 88);
    const { data } = context.getImageData(0, 0, 88, 15);
    return Array.from({ length: 15 }, (_, y) =>
      Array.from({ length: 88 }, (__, x) => (data[(y * 88 + x) * 4 + 3] > 110 ? ink : ' '))
        .join('')
        .trimEnd(),
    ).join('\n');
  }
}
