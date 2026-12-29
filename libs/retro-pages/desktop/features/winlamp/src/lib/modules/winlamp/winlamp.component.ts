import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxKnob } from '@tectra-ng/ui/knob';
import { TxSlider } from '@tectra-ng/ui/slider';
import { startFrameLoop } from '@core-utils/frame-loop';
import { CHIP_TRACKS, ChipPlayerService } from '@retro-pages/shared/audio';

@Component({
  selector: 'retro-winlamp',
  imports: [FormsModule, TxButton, TxKnob, TxSlider],
  templateUrl: './winlamp.component.html',
  styleUrl: './winlamp.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WinlampComponent {
  protected readonly player = inject(ChipPlayerService);
  protected readonly track = computed(() => CHIP_TRACKS[this.player.trackIndex()]);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly levels = new Uint8Array(64);

  constructor() {
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (context) {
        startFrameLoop(this.destroyRef, 24, () => this.draw(context));
      }
    });
  }

  private draw(context: CanvasRenderingContext2D): void {
    context.clearRect(0, 0, 80, 24);
    this.player.analyser?.getByteFrequencyData(this.levels);
    for (let bar = 0; bar < 20; bar++) {
      const height = Math.max(1, Math.round((this.levels[bar * 2] / 255) * 24));
      for (let row = 0; row < height; row += 2) {
        context.fillStyle = row > 17 ? '#ff0000' : row > 10 ? '#ffff00' : '#00ff00';
        context.fillRect(bar * 4, 23 - row, 3, 1);
      }
    }
  }
}
