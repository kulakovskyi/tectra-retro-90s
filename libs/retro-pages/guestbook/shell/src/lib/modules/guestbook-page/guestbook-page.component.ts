import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxRating } from '@tectra-ng/ui/rating';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { ENTRIES, MESSAGES } from '../../data/guestbook-page.data';

@Component({
  selector: 'retro-guestbook-page',
  imports: [PixelSpriteComponent, ReactiveFormsModule, TxButton, TxField, TxInput, TxRating, TxSelect, TxTextarea],
  templateUrl: './guestbook-page.component.html',
  styleUrl: './guestbook-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuestbookPageComponent {
  protected readonly entries = storedSignal('guestbook', ENTRIES);
  protected readonly messages = MESSAGES;
  protected readonly moods = ['cool', 'angry', 'sleepy', 'in love', 'hacking'].map((mood) => ({
    label: mood,
    value: mood,
  }));
  protected readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    mood: new FormControl('cool', { nonNullable: true }),
    text: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    stars: new FormControl(5, { nonNullable: true }),
  });
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);

  protected sign(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.player.beep(180, 0.3);
      return;
    }
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');
    const date = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.97 ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    this.entries.update((entries) => [{ id: now.getTime(), date, ...this.form.getRawValue() }, ...entries]);
    this.form.reset();
    this.player.beep(1200, 0.3);
    this.toast.success('Thank you! Your entry will go down in history!');
  }
}
