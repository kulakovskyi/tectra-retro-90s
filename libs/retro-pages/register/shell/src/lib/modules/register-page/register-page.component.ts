import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxInput } from '@tectra-ng/ui/input';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxSlider } from '@tectra-ng/ui/slider';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { PICTURES, RULES } from '../../data/register-page.data';

@Component({
  selector: 'retro-register-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxCheckbox, TxInput, TxProgressBar, TxSlider],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPageComponent {
  protected readonly target = 1997;
  protected readonly pictures = PICTURES;
  protected readonly step = signal(0);
  protected readonly number = signal(3);
  protected readonly word = signal('');
  protected readonly terms = signal({ a: false, b: true, c: false, d: false });
  protected readonly regret = signal<number[]>([]);
  protected readonly warm = computed(() => {
    const gap = Math.abs(this.number() - this.target);
    return gap === 0
      ? 'EXACTLY! Do not breathe.'
      : gap < 8
        ? 'SO CLOSE! (Arrow keys help. Shh.)'
        : gap < 200
          ? 'Warm!'
          : 'Cold!';
  });
  protected readonly shown = computed(() => {
    const checks = RULES.map((rule) => ({ text: rule.text, ok: rule.test(this.word()) }));
    const firstBad = checks.findIndex((check) => !check.ok);
    return firstBad < 0 ? checks : checks.slice(0, firstBad + 1).reverse();
  });
  protected readonly accepted = computed(() => RULES.every((rule) => rule.test(this.word())));
  protected readonly agreed = computed(() => {
    const { a, b, c, d } = this.terms();
    return a && !b && c !== d;
  });
  protected readonly legal = computed(() => {
    const { a, b, c, d } = this.terms();
    if (!a) {
      return 'Our lawyer (Dave) says you disagree.';
    }
    if (b) {
      return 'You are about to not avoid getting no letters. Are you not sure?';
    }
    return c === d ? 'You are either a pigeon or not a pigeon. Pick one.' : 'Legally perfect!';
  });
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  protected tick(box: 'a' | 'b' | 'c' | 'd', value: boolean): void {
    this.terms.update((terms) => ({ ...terms, [box]: value }));
  }

  protected regretIt(index: number): void {
    this.regret.update((regret) =>
      regret.includes(index) ? regret.filter((item) => item !== index) : [...regret, index],
    );
    this.player.beep(300, 0.05);
  }

  protected next(): void {
    this.step.update((step) => step + 1);
    this.player.notes([67, 72], 0.08);
  }

  protected finish(): void {
    this.next();
    this.player.notes([60, 64, 67, 72, 76, 79], 0.1);
    this.stickers.award('register');
  }

  protected again(): void {
    this.step.set(0);
    this.number.set(3);
    this.word.set('');
    this.terms.set({ a: false, b: true, c: false, d: false });
    this.regret.set([]);
  }
}
