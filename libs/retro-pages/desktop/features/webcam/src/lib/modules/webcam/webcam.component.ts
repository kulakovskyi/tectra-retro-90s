import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { drawSprite } from '@ui-kit/pixel-sprite';
import { SCENES } from '../../data/webcam.data';

@Component({
  selector: 'retro-webcam',
  templateUrl: './webcam.component.html',
  styleUrl: './webcam.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebcamComponent {
  protected readonly scenes = SCENES;
  protected readonly scene = signal(0);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.shoot();
      const timer = setInterval(() => {
        this.scene.update((scene) => (scene + 1) % SCENES.length);
        this.shoot();
      }, 5000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  private shoot(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    const fill = (color: string, x: number, y: number, width: number, height: number) => {
      context.fillStyle = color;
      context.fillRect(x, y, width, height);
    };
    const scene = this.scene();
    fill('#667755', 0, 0, 80, 42);
    fill('#553322', 0, 42, 80, 18);
    fill('#aa3355', 14, 36, 50, 12);
    fill('#223366', 52, 6, 20, 16);
    if (scene < 2 || scene === 3) {
      drawSprite(context, 'cat', 28 + scene, 24, 1, scene === 3 ? 0 : 1);
    } else if (scene === 4) {
      drawSprite(context, 'cat', -2, -4, 7);
    } else if (scene === 5) {
      drawSprite(context, 'cat', 24, 16, 2);
      drawSprite(context, 'iron', 58, 40, 1);
    } else if (scene === 6) {
      drawSprite(context, 'saucer', 6, 6, 2);
      drawSprite(context, 'cat', 14, 26, 1);
    }
    for (let dot = 0; dot < 160; dot++) {
      fill(
        Math.random() < 0.5 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.3)',
        Math.random() * 80,
        Math.random() * 60,
        1,
        1,
      );
    }
    context.font = '7px monospace';
    fill('#000000', 0, 52, 46, 8);
    context.fillStyle = '#ffffff';
    context.fillText(new Date().toTimeString().slice(0, 8), 2, 58);
  }
}
