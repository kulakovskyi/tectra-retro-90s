import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { COLORS, WORDS } from '../../data/cursor-trail.data';
import { TrailMode } from '../../types/cursor-trail.interface';

@Component({
  selector: 'retro-cursor-trail',
  templateUrl: './cursor-trail.component.html',
  styleUrl: './cursor-trail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '(document:pointermove)': 'follow($event)' },
})
export class CursorTrailComponent {
  readonly mode = input<TrailMode>('stars');
  private readonly layer: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private readonly pointer = { x: -100, y: -100 };
  private readonly letters = [...WORDS].map((text, index) => {
    const element = document.createElement('span');
    element.textContent = text;
    element.style.cssText = `position:absolute;left:0;top:0;color:${COLORS[index % COLORS.length]};font:bold 18px 'Comic Sans MS',cursive;text-shadow:2px 2px 0 #000;display:none`;
    return { element, x: -100, y: -100 };
  });
  private last = 0;
  private count = 0;

  constructor() {
    afterNextRender(() => {
      if (this.still) {
        return;
      }
      this.letters.forEach(({ element }) => this.layer.appendChild(element));
      let handle = 0;
      const tick = () => {
        this.crawl();
        handle = requestAnimationFrame(tick);
      };
      handle = requestAnimationFrame(tick);
      this.destroyRef.onDestroy(() => cancelAnimationFrame(handle));
    });
  }

  protected follow(event: PointerEvent): void {
    this.pointer.x = event.clientX;
    this.pointer.y = event.clientY;
    const mode = this.mode();
    if (this.still || mode === 'none' || mode === 'snake' || event.timeStamp - this.last < 45) {
      return;
    }
    this.last = event.timeStamp;
    const spark = document.createElement('span');
    spark.textContent = mode === 'hearts' ? '♥' : '★';
    spark.style.cssText = `position:absolute;left:${event.clientX + 6}px;top:${event.clientY + 8}px;font-size:${12 + (this.count % 4) * 6}px;color:${mode === 'hearts' ? '#ff0066' : COLORS[this.count % COLORS.length]};text-shadow:1px 1px 0 #000`;
    this.count++;
    this.layer.appendChild(spark);
    const remove = () => spark.remove();
    spark
      .animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: `translateY(${mode === 'hearts' ? -80 : 70}px) rotate(200deg)`, opacity: 0 },
        ],
        { duration: 800, easing: 'steps(10)' },
      )
      .finished.then(remove, remove);
  }

  private crawl(): void {
    const visible = this.mode() === 'snake';
    let targetX = this.pointer.x + 18;
    let targetY = this.pointer.y + 4;
    for (const letter of this.letters) {
      letter.element.style.display = visible ? 'block' : 'none';
      letter.x += (targetX - letter.x) * 0.35;
      letter.y += (targetY - letter.y) * 0.35;
      letter.element.style.transform = `translate(${letter.x}px, ${letter.y}px)`;
      targetX = letter.x + 15;
      targetY = letter.y;
    }
  }
}
