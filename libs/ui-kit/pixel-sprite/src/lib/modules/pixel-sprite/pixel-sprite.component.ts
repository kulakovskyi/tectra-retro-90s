import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { PALETTE, SPRITES } from '../../data/pixel-sprite.data';
import { SpriteTakeoverService } from '../../services/sprite-takeover.service';
import { PixelSpriteName } from '../../types/pixel-sprite.interface';

@Component({
  selector: 'retro-sprite',
  templateUrl: './pixel-sprite.component.html',
  styleUrl: './pixel-sprite.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class PixelSpriteComponent {
  readonly name = input.required<PixelSpriteName>();
  readonly scale = input(3);

  private readonly takeover = inject(SpriteTakeoverService);
  private readonly source = computed<string[][]>(() => SPRITES[this.takeover.name() ?? this.name()]);
  readonly columns = computed(() => this.source()[0][0].length);
  readonly rows = computed(() => this.source()[0].length);
  readonly frames = computed(() =>
    this.source().map((frame) =>
      frame.flatMap((row, y) =>
        [...row].flatMap((symbol, x) => (PALETTE[symbol] ? [{ x, y, fill: PALETTE[symbol] }] : [])),
      ),
    ),
  );
}
