import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { startFrameLoop } from '@core-utils/frame-loop';
import { Flake } from '../../types/snow.interface';

@Component({
  selector: 'retro-snow',
  templateUrl: './snow.component.html',
  styleUrl: './snow.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SnowComponent {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly flakes: Flake[] = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 2 + Math.floor(Math.random() * 3) * 2,
    speed: 0.0015 + Math.random() * 0.003,
    phase: Math.random() * 6,
  }));

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvas().nativeElement;
      const context = canvas.getContext('2d');
      if (!context) {
        return;
      }
      startFrameLoop(this.destroyRef, 24, (frame) => {
        if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
          canvas.width = innerWidth;
          canvas.height = innerHeight;
        }
        context.clearRect(0, 0, canvas.width, canvas.height);
        for (const flake of this.flakes) {
          flake.y = flake.y > 1 ? -0.02 : flake.y + flake.speed;
          const left = flake.x * canvas.width + Math.sin(frame / 14 + flake.phase) * 18;
          const top = flake.y * canvas.height;
          context.fillStyle = '#0066ff';
          context.fillRect(left + 1, top + 1, flake.size * 3, flake.size);
          context.fillRect(left + flake.size + 1, top - flake.size + 1, flake.size, flake.size * 3);
          context.fillStyle = '#ffffff';
          context.fillRect(left, top, flake.size * 3, flake.size);
          context.fillRect(left + flake.size, top - flake.size, flake.size, flake.size * 3);
        }
      });
    });
  }
}
