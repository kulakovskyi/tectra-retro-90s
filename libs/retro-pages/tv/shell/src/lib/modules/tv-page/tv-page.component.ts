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
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxKnob } from '@tectra-ng/ui/knob';
import { startFrameLoop } from '@core-utils/frame-loop';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { drawSprite, PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { BARS, CHANNELS, HEIGHT, NEWS, SOAP, WEATHER, WIDTH } from '../../data/tv-page.data';

@Component({
  selector: 'retro-tv-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxKnob],
  templateUrl: './tv-page.component.html',
  styleUrl: './tv-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TvPageComponent {
  protected readonly channels = CHANNELS;
  protected readonly channel = signal(3);
  protected readonly noise = signal(20);
  protected readonly kicked = signal(false);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private kickTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const context = this.canvas().nativeElement.getContext('2d');
      if (context) {
        startFrameLoop(destroyRef, 14, (frame) => this.draw(context, frame));
      }
    });
    const timer = setInterval(() => this.noise.update((noise) => Math.min(95, noise + 3)), 1500);
    destroyRef.onDestroy(() => {
      clearInterval(timer);
      clearTimeout(this.kickTimer);
    });
  }

  protected tune(channel: number): void {
    this.channel.set(Math.round(channel));
    this.noise.set(35);
    this.player.hit('snare');
  }

  protected kick(): void {
    this.player.hit('kick');
    this.player.hit('snare');
    this.noise.set(Math.random() < 0.2 ? 90 : 0);
    this.kicked.set(true);
    clearTimeout(this.kickTimer);
    this.kickTimer = setTimeout(() => this.kicked.set(false), 420);
  }

  private draw(context: CanvasRenderingContext2D, frame: number): void {
    context.textAlign = 'left';
    [this.table, this.weather, this.soap, this.aerobics, this.news, this.wheel, this.lunch][this.channel() - 1].call(
      this,
      context,
      frame,
    );
    const noise = this.noise();
    for (let dot = 0; dot < noise * 26; dot++) {
      const shade = Math.random() < 0.5 ? '#ffffff' : '#222222';
      context.fillStyle = shade;
      context.fillRect(Math.random() * WIDTH, Math.random() * HEIGHT, 4, 2);
    }
    context.fillStyle = 'rgba(255, 255, 255, 0.12)';
    context.fillRect(0, (frame * 5) % HEIGHT, WIDTH, 14);
    this.text(context, String(this.channel()), 286, 32, 26, '#00ff00');
  }

  private table(context: CanvasRenderingContext2D): void {
    BARS.forEach((color, index) => this.fill(context, color, index * 46, 0, 46, 150));
    for (let cell = 0; cell < 16; cell++) {
      this.fill(context, cell % 2 ? '#ffffff' : '#000000', cell * 20, 150, 20, 20);
    }
    this.fill(context, '#444444', 0, 170, WIDTH, 50);
    drawSprite(context, 'cat', 118, 46, 5);
    this.text(context, 'KEVIN TV IS OFF AIR', 26, 204, 24, '#ffffff');
  }

  private weather(context: CanvasRenderingContext2D, frame: number): void {
    this.fill(context, '#0066cc', 0, 0, WIDTH, HEIGHT);
    this.text(context, 'GRANDMA’S WEATHER', 14, 32, 24, '#ffff00');
    WEATHER.forEach(([place, value], index) => {
      this.text(context, place, 20, 68 + index * 27, 20, '#ffffff');
      this.text(context, value, 170, 68 + index * 27, 20, '#ffff00');
    });
    drawSprite(context, 'flower', 236, 70 + Math.sin(frame / 4) * 10, 5, Math.floor(frame / 7) % 2);
    this.text(context, 'PUT A HAT ON!!!', 40, 208, 26, frame % 14 < 9 ? '#ff0000' : '#ffffff');
  }

  private soap(context: CanvasRenderingContext2D, frame: number): void {
    this.fill(context, '#ff9999', 0, 0, WIDTH, 130);
    this.fill(context, '#cc3366', 0, 0, 40, 130);
    this.fill(context, '#cc3366', 280, 0, 40, 130);
    this.fill(context, '#663300', 0, 130, WIDTH, 90);
    const talker = Math.floor(frame / 40) % 2;
    drawSprite(
      context,
      'cat',
      34,
      62 - (talker === 0 ? frame % 4 : 0),
      6,
      talker === 0 ? Math.floor(frame / 4) % 2 : 0,
    );
    context.save();
    context.translate(WIDTH, 0);
    context.scale(-1, 1);
    drawSprite(
      context,
      'cat',
      34,
      62 - (talker === 1 ? frame % 4 : 0),
      6,
      talker === 1 ? Math.floor(frame / 4) % 2 : 0,
    );
    context.restore();
    drawSprite(context, 'flower', 142, 90, 3);
    this.caption(context, SOAP[Math.floor(frame / 40) % SOAP.length]);
  }

  private aerobics(context: CanvasRenderingContext2D, frame: number): void {
    for (let stripe = 0; stripe < 8; stripe++) {
      this.fill(context, stripe % 2 ? '#ff00cc' : '#00ccff', stripe * 40, 0, 40, 170);
    }
    this.fill(context, '#ffcc00', 0, 170, WIDTH, 50);
    for (let dancer = 0; dancer < 4; dancer++) {
      const jump = Math.abs(Math.sin(frame / 3 + dancer)) * 34;
      drawSprite(context, dancer % 2 ? 'smile' : 'joker', 24 + dancer * 72, 104 - jump, 5, Math.floor(frame / 4) % 2);
    }
    this.caption(context, `And one! And two! And ${3 + (Math.floor(frame / 14) % 90)}! No slacking!`);
  }

  private news(context: CanvasRenderingContext2D, frame: number): void {
    this.fill(context, '#000066', 0, 0, WIDTH, HEIGHT);
    this.text(context, 'BACKYARD NEWS', 16, 34, 26, '#ff0000');
    drawSprite(context, 'smile', 34, 70, 7, Math.floor(frame / 5) % 2);
    this.fill(context, '#ffffff', 160, 54, 140, 100);
    this.fill(context, '#003300', 164, 58, 132, 92);
    drawSprite(context, 'saucer', 180 + Math.sin(frame / 8) * 18, 72, 5, Math.floor(frame / 6) % 2);
    drawSprite(context, 'house', 216, 114, 3);
    this.fill(context, '#884400', 0, 152, 150, 30);
    this.caption(context, NEWS[Math.floor(frame / 50) % NEWS.length]);
  }

  private wheel(context: CanvasRenderingContext2D, frame: number): void {
    this.fill(context, '#330066', 0, 0, WIDTH, HEIGHT);
    for (let sector = 0; sector < 12; sector++) {
      const angle = (sector / 12) * Math.PI * 2 + frame / 12;
      context.beginPath();
      context.moveTo(110, 100);
      context.arc(110, 100, 78, angle, angle + Math.PI / 6);
      context.fillStyle = BARS[sector % BARS.length];
      context.fill();
    }
    this.fill(context, '#ffffff', 104, 8, 12, 22);
    drawSprite(context, 'joker', 216, 56, 6, Math.floor(frame / 6) % 2);
    this.caption(context, frame % 100 < 50 ? 'A 3-letter word: C _ T' : 'And the prize is... socks!');
  }

  private lunch(context: CanvasRenderingContext2D): void {
    this.fill(context, '#888888', 0, 0, WIDTH, HEIGHT);
    for (let dot = 0; dot < 3200; dot++) {
      const shade = Math.floor(Math.random() * 255);
      this.fill(context, `rgb(${shade}, ${shade}, ${shade})`, Math.random() * WIDTH, Math.random() * HEIGHT, 4, 3);
    }
    this.text(context, 'LUNCH UNTIL 1999', 60, 116, 32, '#ffff00');
  }

  private caption(context: CanvasRenderingContext2D, text: string): void {
    this.fill(context, '#000000', 0, 182, WIDTH, 38);
    context.textAlign = 'center';
    this.text(context, text, WIDTH / 2, 207, 17, '#ffff00');
    context.textAlign = 'left';
  }

  private text(
    context: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    size: number,
    color: string,
  ): void {
    context.font = `bold ${size}px Arial, sans-serif`;
    context.fillStyle = '#000000';
    context.fillText(text, x + 2, y + 2, 300);
    context.fillStyle = color;
    context.fillText(text, x, y, 300);
  }

  private fill(
    context: CanvasRenderingContext2D,
    color: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ): void {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  }
}
