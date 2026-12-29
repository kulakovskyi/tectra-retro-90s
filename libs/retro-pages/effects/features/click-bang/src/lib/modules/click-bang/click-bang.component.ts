import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { COLORS, STAR, WORDS } from '../../data/click-bang.data';

@Component({
  selector: 'retro-click-bang',
  templateUrl: './click-bang.component.html',
  styleUrl: './click-bang.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '(document:pointerdown)': 'bang($event)' },
})
export class ClickBangComponent {
  private readonly layer: HTMLElement = inject(ElementRef).nativeElement;
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private count = 0;

  protected bang(event: PointerEvent): void {
    if (this.still || this.layer.childElementCount > 8) {
      return;
    }
    const [background, color] = COLORS[this.count % COLORS.length];
    const burst = document.createElement('div');
    burst.textContent = WORDS[Math.floor(Math.random() * WORDS.length)];
    burst.style.cssText = `position:absolute;left:${event.clientX - 60}px;top:${event.clientY - 45}px;display:grid;place-items:center;width:120px;height:90px;background:${background};clip-path:polygon(${STAR});color:${color};font:24px Impact,sans-serif`;
    this.count++;
    this.layer.appendChild(burst);
    const tilt = Math.random() * 40 - 20;
    const remove = () => burst.remove();
    burst
      .animate(
        [
          { transform: `scale(0) rotate(${tilt - 60}deg)`, offset: 0 },
          { transform: `scale(1.2) rotate(${tilt}deg)`, offset: 0.25 },
          { transform: `scale(1) rotate(${tilt}deg)`, offset: 0.75 },
          { transform: `scale(0) rotate(${tilt + 40}deg)`, offset: 1 },
        ],
        { duration: 700 },
      )
      .finished.then(remove, remove);
  }
}
