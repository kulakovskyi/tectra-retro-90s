import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxRadioButton, TxRadioGroup } from '@tectra-ng/ui/radio-button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { QUESTIONS, RESULTS } from '../../data/quiz-page.data';

@Component({
  selector: 'retro-quiz-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxProgressBar, TxRadioButton, TxRadioGroup],
  templateUrl: './quiz-page.component.html',
  styleUrl: './quiz-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizPageComponent {
  protected readonly questions = QUESTIONS;
  protected readonly answers = signal<number[]>([]);
  protected readonly choice = signal<number | null>(null);
  protected readonly question = computed(() => QUESTIONS[Math.min(this.answers().length, QUESTIONS.length - 1)]);
  protected readonly result = computed(() => {
    const answers = this.answers();
    if (answers.length < QUESTIONS.length) {
      return null;
    }
    const votes = RESULTS.map((_, index) => answers.filter((answer) => answer === index).length);
    return RESULTS[votes.indexOf(Math.max(...votes))];
  });
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  protected next(): void {
    const choice = this.choice();
    if (choice === null) {
      return;
    }
    this.answers.update((answers) => [...answers, choice]);
    this.choice.set(null);
    if (this.result()) {
      this.player.notes([60, 64, 67, 72, 76], 0.12);
      this.stickers.award('quiz');
    } else {
      this.player.beep(620, 0.07);
    }
  }

  protected again(): void {
    this.answers.set([]);
  }
}
