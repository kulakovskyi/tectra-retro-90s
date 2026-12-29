import { DestroyRef, Injectable, inject } from '@angular/core';

@Injectable()
export class TitleTickerService {
  private readonly headline = `${document.title}     `;
  private shift = 0;

  constructor() {
    const timer = setInterval(() => this.roll(), 450);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private roll(): void {
    const at = this.shift++ % this.headline.length;
    document.title = this.headline.slice(at) + this.headline.slice(0, at);
  }
}
