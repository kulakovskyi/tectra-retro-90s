import { ChangeDetectionStrategy, Component, DestroyRef, inject, output } from '@angular/core';

@Component({
  selector: 'retro-slime',
  templateUrl: './slime.component.html',
  styleUrl: './slime.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SlimeComponent {
  readonly finished = output<void>();
  protected readonly drips = Array.from({ length: 25 }, () => ({
    length: 28 + Math.random() * 62,
    speed: 7 + Math.random() * 2,
    delay: Math.random(),
  }));

  constructor() {
    const timer = setTimeout(() => this.finished.emit(), 10000);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
