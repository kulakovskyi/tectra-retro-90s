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
import { TxButton } from '@tectra-ng/ui/button';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { drawSprite, PixelSpriteName } from '@ui-kit/pixel-sprite';
import { FIELD, HEIGHT, KEYS, PLAN, SPOTS, TEXTURE, TEXTURES, WIDTH } from '../../data/maze.data';
import { Actor, Color } from '../../types/maze.interface';

@Component({
  selector: 'retro-maze',
  imports: [TxButton],
  templateUrl: './maze.component.html',
  styleUrl: './maze.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event, true)', '(document:keyup)': 'press($event, false)' },
})
export class MazeComponent {
  protected readonly keys = KEYS;
  protected readonly held = new Set<string>();
  protected readonly running = signal(false);
  protected readonly found = signal(0);
  protected readonly met = signal(0);
  protected readonly clock = signal(0);
  protected readonly message = signal('KEVINSTEIN 3D. Arrows or WASD. Find 5 floppies. Avoid Dave, he wants to talk.');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly depth = new Float64Array(WIDTH);
  private readonly pictures = new Map<string, HTMLCanvasElement>();
  private actors: Actor[] = [];
  private x = 1.5;
  private y = 1.5;
  private angle = 0.4;
  private step = 0;
  private started = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => {
      this.reset();
      this.draw();
    });
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.reset();
    this.running.set(true);
    this.message.set('It is dark. It smells like 1983.');
    this.started = performance.now();
    this.player.notes([45, 45, 48, 45, 50, 48], 0.16, 'sawtooth');
    this.timer = setInterval(() => this.tick(), 33);
  }

  protected press(event: KeyboardEvent, down: boolean): void {
    const names: Record<string, string> = {
      w: 'ArrowUp',
      s: 'ArrowDown',
      a: 'ArrowLeft',
      d: 'ArrowRight',
    };
    const key = names[event.key.toLowerCase()] ?? event.key;
    if (!key.startsWith('Arrow') || !this.running()) {
      return;
    }
    event.preventDefault();
    if (down) {
      this.held.add(key);
    } else {
      this.held.delete(key);
    }
  }

  private reset(): void {
    this.x = 1.5;
    this.y = 1.5;
    this.angle = 0.4;
    this.found.set(0);
    this.met.set(0);
    this.clock.set(0);
    this.held.clear();
    this.actors = [
      ...SPOTS.map((spot) => ({ ...spot, sprite: 'disk' as const, size: 0.45, dx: 0, dy: 0 })),
      { x: 9.5, y: 1.5, sprite: 'joker', size: 0.8, dx: 0.028, dy: 0 },
      { x: 1.5, y: 10.5, sprite: 'joker', size: 0.8, dx: 0, dy: 0.026 },
      { x: 9.5, y: 13.5, sprite: 'joker', size: 0.8, dx: 0.03, dy: 0 },
      { x: 14.5, y: 5.5, sprite: 'cat', size: 0.5, dx: 0, dy: 0.02 },
    ];
  }

  private tick(): void {
    const turn = (this.held.has('ArrowRight') ? 1 : 0) - (this.held.has('ArrowLeft') ? 1 : 0);
    const walk = (this.held.has('ArrowUp') ? 1 : 0) - (this.held.has('ArrowDown') ? 1 : 0);
    this.angle += turn * 0.075;
    if (walk) {
      this.move(Math.cos(this.angle) * walk * 0.085, Math.sin(this.angle) * walk * 0.085);
      if (++this.step % 11 === 0) {
        this.player.beep(70, 0.05);
      }
    }
    this.clock.set(Math.floor((performance.now() - this.started) / 1000));
    this.meet();
    this.draw();
  }

  private move(dx: number, dy: number): void {
    const margin = 0.2;
    if (!this.solid(this.x + dx + Math.sign(dx) * margin, this.y)) {
      this.x += dx;
    }
    if (!this.solid(this.x, this.y + dy + Math.sign(dy) * margin)) {
      this.y += dy;
    }
  }

  private solid(x: number, y: number): boolean {
    return PLAN[Math.floor(y)]?.[Math.floor(x)] !== '.';
  }

  private meet(): void {
    for (const actor of [...this.actors]) {
      if (actor.dx || actor.dy) {
        if (this.solid(actor.x + actor.dx * 14, actor.y + actor.dy * 14)) {
          const turned = Math.random() < 0.5 ? [actor.dy, actor.dx] : [-actor.dy, -actor.dx];
          [actor.dx, actor.dy] = this.solid(actor.x + turned[0] * 20, actor.y + turned[1] * 20)
            ? [-actor.dx, -actor.dy]
            : turned;
        } else {
          actor.x += actor.dx;
          actor.y += actor.dy;
        }
      }
      if (Math.hypot(actor.x - this.x, actor.y - this.y) > 0.5) {
        continue;
      }
      if (actor.sprite === 'disk') {
        this.collect(actor);
      } else if (actor.sprite === 'joker') {
        this.met.update((met) => met + 1);
        this.x = 1.5;
        this.y = 1.5;
        this.message.set('DAVE: “Hey, where is my floppy?!” You run back to the stairs.');
        this.player.crash();
      } else {
        this.message.set('Mittens looks at you. He lives here now.');
        this.player.hit('meow');
        actor.x = 14.5;
        actor.y = 1.5;
      }
    }
  }

  private collect(floppy: Actor): void {
    this.actors = this.actors.filter((actor) => actor !== floppy);
    this.found.update((found) => found + 1);
    this.player.notes([72, 79, 84], 0.07);
    if (this.found() < SPOTS.length) {
      this.message.set(`Got one! ${SPOTS.length - this.found()} to go. None of them has a blue sticker.`);
      return;
    }
    clearInterval(this.timer);
    this.running.set(false);
    this.message.set(`ALL 5 FLOPPIES in ${this.clock()} seconds! All of them are empty.`);
    this.player.notes([60, 64, 67, 72, 76, 79, 84], 0.1);
    this.stickers.award('maze');
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    const image = context.createImageData(WIDTH, HEIGHT);
    const pixels = image.data;
    for (let column = 0; column < WIDTH; column++) {
      const camera = (2 * column) / WIDTH - 1;
      const rayX = Math.cos(this.angle) - Math.sin(this.angle) * camera * FIELD;
      const rayY = Math.sin(this.angle) + Math.cos(this.angle) * camera * FIELD;
      const hit = this.cast(rayX, rayY);
      this.depth[column] = hit.distance;
      const height = HEIGHT / hit.distance;
      const top = (HEIGHT - height) / 2;
      const shade = Math.max(0.18, Math.min(1, 1.25 - hit.distance / 8)) * (hit.side ? 0.7 : 1);
      const wall = TEXTURES[hit.kind - 1];
      const u = Math.min(TEXTURE - 1, Math.floor(hit.offset * TEXTURE));
      for (let row = 0; row < HEIGHT; row++) {
        const at = (row * WIDTH + column) * 4;
        let color: Color;
        let light = shade;
        if (row < top) {
          color = [60, 60, 110];
          light = 1 - row / HEIGHT;
        } else if (row >= top + height) {
          color = [110, 80, 40];
          light = row / HEIGHT;
        } else {
          color = wall[Math.min(TEXTURE - 1, Math.floor(((row - top) / height) * TEXTURE)) * TEXTURE + u];
        }
        pixels[at] = color[0] * light;
        pixels[at + 1] = color[1] * light;
        pixels[at + 2] = color[2] * light;
        pixels[at + 3] = 255;
      }
    }
    context.putImageData(image, 0, 0);
    this.drawActors(context);
    this.drawMap(context);
  }

  private cast(rayX: number, rayY: number): { distance: number; side: boolean; kind: number; offset: number } {
    let mapX = Math.floor(this.x);
    let mapY = Math.floor(this.y);
    const deltaX = Math.abs(1 / rayX);
    const deltaY = Math.abs(1 / rayY);
    const stepX = rayX < 0 ? -1 : 1;
    const stepY = rayY < 0 ? -1 : 1;
    let sideX = (rayX < 0 ? this.x - mapX : mapX + 1 - this.x) * deltaX;
    let sideY = (rayY < 0 ? this.y - mapY : mapY + 1 - this.y) * deltaY;
    let side = false;
    while (PLAN[mapY][mapX] === '.') {
      side = sideX >= sideY;
      if (side) {
        sideY += deltaY;
        mapY += stepY;
      } else {
        sideX += deltaX;
        mapX += stepX;
      }
    }
    const distance = Math.max(0.05, side ? sideY - deltaY : sideX - deltaX);
    const point = side ? this.x + distance * rayX : this.y + distance * rayY;
    return { distance, side, kind: Number(PLAN[mapY][mapX]), offset: point - Math.floor(point) };
  }

  private drawActors(context: CanvasRenderingContext2D): void {
    context.imageSmoothingEnabled = false;
    const cos = Math.cos(this.angle);
    const sin = Math.sin(this.angle);
    const visible = this.actors
      .map((actor) => {
        const dx = actor.x - this.x;
        const dy = actor.y - this.y;
        return { actor, ahead: dx * cos + dy * sin, aside: -dx * sin + dy * cos };
      })
      .filter(({ ahead }) => ahead > 0.2)
      .sort((first, second) => second.ahead - first.ahead);
    for (const { actor, ahead, aside } of visible) {
      const picture = this.picture(actor.sprite);
      const height = (HEIGHT / ahead) * actor.size;
      const width = (height * picture.width) / picture.height;
      const center = (WIDTH / 2) * (1 + aside / ahead / FIELD);
      const floor = HEIGHT / 2 + HEIGHT / ahead / 2;
      for (
        let column = Math.max(0, Math.floor(center - width / 2));
        column < Math.min(WIDTH, center + width / 2);
        column++
      ) {
        if (this.depth[column] > ahead) {
          const source = Math.floor(((column - center + width / 2) / width) * picture.width);
          context.drawImage(picture, source, 0, 1, picture.height, column, floor - height, 1, height);
        }
      }
    }
  }

  private drawMap(context: CanvasRenderingContext2D): void {
    context.fillStyle = 'rgba(0, 0, 0, 0.6)';
    context.fillRect(4, 4, 34, 34);
    context.fillStyle = '#00ff00';
    PLAN.forEach((line, y) =>
      [...line].forEach((cell, x) => {
        if (cell !== '.') {
          context.fillRect(5 + x * 2, 5 + y * 2, 2, 2);
        }
      }),
    );
    for (const actor of this.actors) {
      context.fillStyle = actor.sprite === 'disk' ? '#ffff00' : '#ff0000';
      context.fillRect(4 + actor.x * 2, 4 + actor.y * 2, 2, 2);
    }
    context.fillStyle = '#ffffff';
    context.fillRect(4 + this.x * 2, 4 + this.y * 2, 2, 2);
  }

  private picture(name: PixelSpriteName): HTMLCanvasElement {
    const frame = Math.floor(performance.now() / 400) % 2;
    const key = `${name}${frame}`;
    let picture = this.pictures.get(key);
    if (!picture) {
      picture = document.createElement('canvas');
      picture.width = name === 'cat' ? 16 : 12;
      picture.height = name === 'cat' ? 13 : 12;
      const context = picture.getContext('2d');
      if (context) {
        drawSprite(context, name, 0, 0, 1, frame);
      }
      this.pictures.set(key, picture);
    }
    return picture;
  }
}
