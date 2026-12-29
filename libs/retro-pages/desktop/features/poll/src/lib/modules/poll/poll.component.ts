import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { storedSignal } from '@core-utils/stored-signal';
import { OPTIONS } from '../../data/poll.data';

@Component({
  selector: 'retro-poll',
  imports: [FormsModule, TxButton, TxProgressBar, TxRadioButton, TxRadioGroup],
  templateUrl: './poll.component.html',
  styleUrl: './poll.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PollComponent {
  protected readonly options = OPTIONS;
  protected readonly choice = signal<number | null>(null);
  protected readonly voted = storedSignal<number | null>('voted', null);
  private readonly votes = storedSignal('votes', [12, 27, 58, 3]);
  protected readonly total = computed(() => this.votes().reduce((sum, count) => sum + count, 0));
  protected readonly results = computed(() =>
    this.votes().map((count, index) => ({
      label: OPTIONS[index],
      percent: Math.round((count / this.total()) * 100),
      color: ['#ff0000', '#0000ff', '#ff00ff', '#808080'][index],
    })),
  );

  vote(): void {
    const choice = this.choice();
    if (choice === null) {
      return;
    }
    this.votes.update((votes) => votes.map((count, index) => (index === choice ? count + 1 : count)));
    this.voted.set(choice);
    this.choice.set(null);
  }
}
