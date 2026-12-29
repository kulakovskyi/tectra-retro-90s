import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { storedSignal } from '@core-utils/stored-signal';

@Component({
  selector: 'retro-visitor-counter',
  imports: [],
  templateUrl: './visitor-counter.component.html',
  styleUrl: './visitor-counter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitorCounterComponent {
  protected readonly visits = storedSignal('visits', 1336);
  protected readonly digits = computed(() => [...String(this.visits()).padStart(7, '0')]);

  constructor() {
    this.visits.update((count) => count + 1);
  }
}
