import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { HEIGHT, SCENES, WIDTH } from '../../data/slow-photo.data';
import { PhotoScene } from '../../types/slow-photo.interface';

@Component({
  selector: 'retro-slow-photo',
  templateUrl: './slow-photo.component.html',
  styleUrl: './slow-photo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlowPhotoComponent {
  readonly scene = input.required<PhotoScene>();
  readonly label = input.required<string>();
  readonly active = input(true);
  protected readonly rows = signal(0);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    effect(() => {
      const scene = this.scene();
      const canvas = this.canvas().nativeElement;
      if (this.active()) {
        this.load(canvas, scene);
      }
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected percent(): number {
    return Math.round((this.rows() / HEIGHT) * 100);
  }

  private load(canvas: HTMLCanvasElement, scene: PhotoScene): void {
    clearInterval(this.timer);
    const context = canvas.getContext('2d');
    const picture = document.createElement('canvas');
    picture.width = WIDTH;
    picture.height = HEIGHT;
    const source = picture.getContext('2d');
    if (!context || !source) {
      return;
    }
    SCENES[scene](source);
    context.clearRect(0, 0, WIDTH, HEIGHT);
    let row = 0;
    this.rows.set(0);
    this.timer = setInterval(() => {
      if (Math.random() < 0.25) {
        return;
      }
      context.drawImage(picture, 0, row, WIDTH, 2, 0, row, WIDTH, 2);
      row += 2;
      this.rows.set(row);
      if (row >= HEIGHT) {
        clearInterval(this.timer);
      }
    }, 70);
  }
}
