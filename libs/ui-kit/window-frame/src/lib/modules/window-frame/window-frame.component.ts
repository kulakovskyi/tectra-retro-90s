import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'retro-window',
  templateUrl: './window-frame.component.html',
  styleUrl: './window-frame.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'dialog',
    '[attr.aria-label]': 'title()',
    '[style.left.px]': 'position().x',
    '[style.top.px]': 'position().y',
    '[style.width.px]': 'width()',
    '[style.z-index]': 'layer()',
    '(pointerdown)': 'raise()',
    '(keydown.escape)': 'closed.emit()',
  },
})
export class WindowFrameComponent {
  private static top = 6000;
  readonly title = input.required<string>();
  readonly width = input(300);
  readonly closed = output<void>();
  protected readonly layer = signal(++WindowFrameComponent.top);
  protected readonly position = signal({
    x: 90 + Math.random() * Math.max(0, innerWidth - 560),
    y: 60 + Math.random() * Math.max(0, innerHeight - 560),
  });
  protected held: { x: number; y: number } | null = null;

  protected raise(): void {
    this.layer.set(++WindowFrameComponent.top);
  }

  protected grab(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.held = { x: event.clientX - this.position().x, y: event.clientY - this.position().y };
  }

  protected drag(event: PointerEvent): void {
    if (this.held) {
      this.position.set({
        x: Math.max(-120, Math.min(innerWidth - 80, event.clientX - this.held.x)),
        y: Math.max(0, Math.min(innerHeight - 80, event.clientY - this.held.y)),
      });
    }
  }
}
