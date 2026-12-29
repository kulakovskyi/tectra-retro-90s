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
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { drawSprite } from '@ui-kit/pixel-sprite';
import { HEIGHT, STEP, WIDTH } from '../../data/space-iron.data';
import { Enemy, Thing } from '../../types/space-iron.interface';

@Component({
  selector: 'retro-space-iron',
  imports: [TxButton],
  templateUrl: './space-iron.component.html',
  styleUrl: './space-iron.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'press($event, true)', '(document:keyup)': 'press($event, false)' },
})
export class SpaceIronComponent {
  protected readonly score = signal(0);
  protected readonly wave = signal(1);
  protected readonly lives = signal(3);
  protected readonly best = storedSignal('iron-best', 0);
  protected readonly running = signal(false);
  protected readonly message = signal(
    'Mouse or arrows move the iron, click or space blows steam. Beat the bad grades!',
  );
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly held = new Set<string>();
  private x = WIDTH / 2;
  private enemies: Enemy[] = [];
  private shots: Thing[] = [];
  private bombs: Thing[] = [];
  private booms: (Thing & { life: number })[] = [];
  private direction = 1;
  private cooldown = 0;
  private frame = 0;
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    afterNextRender(() => this.draw());
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    clearInterval(this.timer);
    this.score.set(0);
    this.lives.set(3);
    this.wave.set(1);
    this.message.set('IRON THEM ALL!!!');
    this.running.set(true);
    this.deploy();
    this.timer = setInterval(() => this.tick(), STEP);
  }

  protected press(event: KeyboardEvent, down: boolean): void {
    if (!this.running() || !['ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      return;
    }
    event.preventDefault();
    if (!down) {
      this.held.delete(event.key);
      return;
    }
    this.held.add(event.key);
    if (event.key === ' ') {
      this.shoot();
    }
  }

  protected aim(event: PointerEvent): void {
    const canvas = this.canvas().nativeElement;
    const box = canvas.getBoundingClientRect();
    this.place(((event.clientX - box.left) / box.width) * WIDTH);
  }

  protected nudge(distance: number): void {
    this.place(this.x + distance);
  }

  protected shoot(): void {
    if (!this.running() || this.cooldown > 0) {
      return;
    }
    this.cooldown = 7;
    this.shots.push({ x: this.x, y: HEIGHT - 48 });
    this.player.beep(1200, 0.05);
  }

  private place(x: number): void {
    this.x = Math.max(28, Math.min(WIDTH - 28, x));
  }

  private deploy(): void {
    this.shots = [];
    this.bombs = [];
    this.direction = 1;
    this.enemies = Array.from({ length: 24 }, (_, index) => ({
      x: 50 + (index % 8) * 46,
      y: 34 + Math.floor(index / 8) * 38,
      mark: index < 8 ? '1' : index < 16 ? '2' : '3',
    }));
  }

  private tick(): void {
    this.frame++;
    this.cooldown--;
    if (this.held.has('ArrowLeft')) {
      this.nudge(-7);
    }
    if (this.held.has('ArrowRight')) {
      this.nudge(7);
    }
    if (this.held.has(' ')) {
      this.shoot();
    }
    const speed = (0.7 + this.wave() * 0.25 + (24 - this.enemies.length) * 0.07) * this.direction;
    this.enemies.forEach((enemy) => (enemy.x += speed));
    if (this.enemies.some((enemy) => enemy.x < 20 || enemy.x > WIDTH - 20)) {
      this.direction *= -1;
      this.enemies.forEach((enemy) => {
        enemy.x += this.direction * 4;
        enemy.y += 12;
      });
    }
    this.shots.forEach((shot) => (shot.y -= 9));
    this.bombs.forEach((bomb) => (bomb.y += 3 + this.wave() * 0.4));
    this.booms = this.booms.filter((boom) => --boom.life > 0);
    if (this.enemies.length && Math.random() < 0.018 + this.wave() * 0.006) {
      const source = this.enemies[Math.floor(Math.random() * this.enemies.length)];
      this.bombs.push({ x: source.x, y: source.y });
    }
    this.collide();
    this.draw();
  }

  private collide(): void {
    this.shots = this.shots.filter((shot) => {
      const target = this.enemies.findIndex(
        (enemy) => Math.abs(enemy.x - shot.x) < 17 && Math.abs(enemy.y - shot.y) < 17,
      );
      if (target < 0) {
        return shot.y > 0;
      }
      const [enemy] = this.enemies.splice(target, 1);
      this.booms.push({ x: enemy.x, y: enemy.y, life: 8 });
      this.score.update((score) => score + 10 * (4 - Number(enemy.mark)));
      this.best.update((best) => Math.max(best, this.score()));
      this.player.hit('snare');
      return false;
    });
    const before = this.bombs.length;
    const alive = this.bombs.filter(
      (bomb) => Math.abs(bomb.x - this.x) > 26 || bomb.y < HEIGHT - 44 || bomb.y > HEIGHT - 8,
    );
    this.bombs = alive.filter((bomb) => bomb.y < HEIGHT);
    if (alive.length < before) {
      this.lives.update((lives) => lives - 1);
      this.booms.push({ x: this.x, y: HEIGHT - 28, life: 14 });
      this.player.crash();
    }
    if (this.lives() <= 0 || this.enemies.some((enemy) => enemy.y > HEIGHT - 60)) {
      clearInterval(this.timer);
      this.running.set(false);
      this.held.clear();
      this.message.set(`THE IRON WENT COLD. ${this.score()} points. Grades go to your parents!`);
      return;
    }
    if (!this.enemies.length) {
      this.wave.update((wave) => wave + 1);
      this.stickers.award('iron');
      this.message.set(`ALL IRONED OUT! Wave ${this.wave()}: the grades are angrier!`);
      this.player.notes([60, 64, 67, 72], 0.08);
      this.deploy();
    }
  }

  private draw(): void {
    const context = this.canvas().nativeElement.getContext('2d');
    if (!context) {
      return;
    }
    context.fillStyle = '#000022';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = '#ffffff';
    for (let star = 0; star < 50; star++) {
      context.fillRect((star * 97) % WIDTH, (star * 61 + this.frame * (1 + (star % 3))) % HEIGHT, 2, 2);
    }
    context.textAlign = 'center';
    context.font = 'bold 28px Impact, sans-serif';
    this.enemies.forEach((enemy, index) => {
      context.fillStyle = '#ffffcc';
      context.fillRect(enemy.x - 15, enemy.y - 15, 30, 30);
      context.fillStyle = '#ff0000';
      context.fillText(enemy.mark, enemy.x, enemy.y + 11 + (Math.floor(this.frame / 10 + index) % 2) * 2);
    });
    this.shots.forEach((shot) => {
      context.fillStyle = '#00ffff';
      context.fillRect(shot.x - 3, shot.y, 6, 14);
    });
    this.bombs.forEach((bomb) => {
      context.fillStyle = '#ff00ff';
      context.fillRect(bomb.x - 4, bomb.y, 8, 12);
    });
    this.booms.forEach((boom) => {
      context.fillStyle = boom.life % 2 ? '#ffff00' : '#ff6600';
      const size = 48 - boom.life * 3;
      context.fillRect(boom.x - size / 2, boom.y - 4, size, 8);
      context.fillRect(boom.x - 4, boom.y - size / 2, 8, size);
    });
    drawSprite(context, 'iron', this.x - 30, HEIGHT - 32, 3, Math.floor(this.frame / 6) % 2);
  }
}
