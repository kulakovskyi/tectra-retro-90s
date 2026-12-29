import { DestroyRef } from '@angular/core';

export function startFrameLoop(destroyRef: DestroyRef, framesPerSecond: number, draw: (frame: number) => void): void {
  draw(0);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  let frame = 0;
  let last = 0;
  let handle = 0;
  const tick = (time: number) => {
    if (time - last >= 1000 / framesPerSecond) {
      last = time;
      draw(++frame);
    }
    handle = requestAnimationFrame(tick);
  };
  handle = requestAnimationFrame(tick);
  destroyRef.onDestroy(() => cancelAnimationFrame(handle));
}
