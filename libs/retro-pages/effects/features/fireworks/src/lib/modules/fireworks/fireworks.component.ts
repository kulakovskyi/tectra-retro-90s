import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { startFrameLoop } from '@core-utils/frame-loop';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { COLORS, LENGTH } from '../../data/fireworks.data';
import { Spark } from '../../types/fireworks.interface';

@Component({
  selector: 'retro-fireworks',
  templateUrl: './fireworks.component.html',
  styleUrl: './fireworks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class FireworksComponent {
  readonly finished = output<void>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private sparks: Spark[] = [];

  constructor() {
    const destroyRef = inject(DestroyRef);
    const timer = setTimeout(() => this.finished.emit(), LENGTH);
    destroyRef.onDestroy(() => clearTimeout(timer));
    afterNextRender(() => {
      const canvas = this.canvas().nativeElement;
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      const context = canvas.getContext('2d');
      if (context) {
        startFrameLoop(destroyRef, 30, (frame) => this.draw(context, frame));
      }
    });
  }

  private draw(context: CanvasRenderingContext2D, frame: number): void {
    const { width, height } = context.canvas;
    context.clearRect(0, 0, width, height);
    if (frame % 16 === 0 && frame < 230) {
      this.burst(width * (0.1 + Math.random() * 0.8), height * (0.1 + Math.random() * 0.45));
    }
    this.sparks = this.sparks.filter((spark) => spark.life > 0);
    for (const spark of this.sparks) {
      spark.x += spark.dx;
      spark.y += spark.dy;
      spark.dy += 0.16;
      spark.life--;
      context.fillStyle = spark.color;
      const size = spark.life > 14 ? 8 : 4;
      context.fillRect(Math.round(spark.x / 4) * 4, Math.round(spark.y / 4) * 4, size, size);
    }
  }

  private burst(x: number, y: number): void {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.player.hit('snare');
    for (let index = 0; index < 48; index++) {
      const angle = (index / 48) * Math.PI * 2;
      const speed = index % 2 ? 7 : 4;
      this.sparks.push({
        x,
        y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        life: 32 + Math.random() * 16,
        color: index % 3 ? color : '#ffffff',
      });
    }
  }
}
