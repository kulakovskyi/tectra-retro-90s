import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { TIPS } from '../../data/buddy.data';

@Component({
  selector: 'retro-buddy',
  imports: [PixelSpriteComponent, TxButton],
  templateUrl: './buddy.component.html',
  styleUrl: './buddy.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuddyComponent {
  protected readonly tips = [...TIPS, 'I AM BACK!!! Did you miss me? I missed me too!'];
  protected readonly visible = signal(false);
  protected readonly tip = signal(0);
  private readonly player = inject(ChipPlayerService);
  private timer = setTimeout(() => this.visible.set(true), 22000);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected nextTip(): void {
    this.tip.update((tip) => (tip + 1) % TIPS.length);
    this.player.notes([84, 88], 0.06, 'triangle');
  }

  protected hide(): void {
    this.visible.set(false);
    this.player.notes([64, 58], 0.12);
    this.timer = setTimeout(() => {
      this.tip.set(TIPS.length);
      this.visible.set(true);
    }, 45000);
  }
}
