import { effect, inject, Injectable, signal, untracked } from '@angular/core';
import { TxToastService } from '@tectra-ng/ui/toast';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { SpriteTakeoverService } from '@ui-kit/pixel-sprite';
import { Era, FullScreenShow, ProgramName } from '../types/chaos.interface';
import { EncodingService } from './encoding.service';

@Injectable()
export class ChaosService {
  readonly snow = storedSignal('snow', true);
  readonly disco = signal(false);
  readonly flyers = storedSignal('flyers', true);
  readonly show = signal<FullScreenShow>('none');
  readonly defrag = signal(false);
  readonly storm = signal(0);
  readonly fireworks = signal(false);
  readonly flood = signal(false);
  readonly abduction = signal(false);
  readonly cat = storedSignal('cat', true);
  readonly buddy = storedSignal('buddy', true);
  readonly surprises = storedSignal('surprises', true);
  readonly zilla = signal(false);
  readonly slime = signal(false);
  readonly trash = storedSignal('trash', 7);
  readonly era = signal<Era>('now');
  private takeoverTimer: ReturnType<typeof setTimeout> | undefined;
  readonly programs = signal<ProgramName[]>([]);
  private readonly encoding = inject(EncodingService);
  private readonly sprites = inject(SpriteTakeoverService);
  private readonly stickers = inject(StickerBookService);
  private y2kTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private crashTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    effect(() => document.body.classList.toggle('disco', this.disco()));
    effect(() => {
      for (let level = 1; level <= 11; level++) {
        document.body.classList.toggle(`trash-${level}`, level <= this.trash());
      }
      if (this.trash() === 11) {
        untracked(() => this.stickers.award('eleven'));
      }
    });
    effect(() => (document.body.dataset['era'] = this.era()));
  }

  toggleDisco(): void {
    this.disco.update((on) => !on);
    if (this.disco()) {
      this.player.play(2);
    }
  }

  crash(): void {
    clearTimeout(this.crashTimer);
    this.player.stop();
    this.player.crash();
    this.storm.set(0);
    this.show.set('blue-screen');
  }

  runVirus(): void {
    this.stickers.award('virus');
    this.storm.update((run) => run + 1);
    this.crashTimer = setTimeout(() => this.crash(), 6500);
  }

  open(name: ProgramName): void {
    this.close(name);
    this.programs.update((programs) => [...programs, name]);
    this.player.notes([72, 77], 0.06);
  }

  close(name: ProgramName): void {
    this.programs.update((programs) => programs.filter((program) => program !== name));
  }

  travel(era: Era): void {
    this.encoding.restore();
    this.era.set(era);
    this.player.notes([48, 55, 60, 67, 72, 79, 84, 79, 72, 84], 0.06, 'sine');
    const news: Record<Era, string> = {
      stone: '10,000 BC. Internet is a rock. Dave throws rock.',
      newspaper: '1897. The modem is a horse. The horse is on strike.',
      terminal: '1983. You may choose any color as long as it is green.',
      now: '1997. Home, sweet, blinking home.',
      neon: '2077. The site has not been updated. It evolved.',
    };
    this.toast.info(news[era]);
    if (era === 'stone') {
      this.encoding.apply('caveman');
    }
  }

  unleash(): void {
    this.stickers.disaster('zilla');
    this.stickers.award('zilla');
    this.zilla.set(true);
    this.player.notes([33, 32, 33, 32, 31, 30, 29, 28], 0.35, 'sawtooth');
    this.toast.error('MITTENZILLA HAS LEFT THE SOFA! RUN!');
  }

  startSlime(): void {
    this.stickers.disaster('slime');
    this.slime.set(true);
    this.player.notes([50, 47, 44, 41, 38, 35, 32], 0.22, 'sine');
  }

  takeover(): void {
    this.stickers.disaster('takeover');
    clearTimeout(this.takeoverTimer);
    this.sprites.name.set('cat');
    this.player.hit('meow');
    this.toast.warn('Everything is Mittens now. This is not a drill.');
    this.takeoverTimer = setTimeout(() => {
      this.sprites.name.set(null);
      this.player.hit('meow');
    }, 15000);
  }

  float(): void {
    this.stickers.disaster('float');
    this.player.notes([60, 64, 67, 71, 74, 78, 81], 0.18, 'sine');
    this.toast.info('Zero gravity! Please hold on to your floppies.');
    this.parts().forEach((part) => {
      const drift = () =>
        `translate(${Math.random() * 160 - 80}px, ${Math.random() * -260}px) rotate(${Math.random() * 120 - 60}deg)`;
      this.animate(
        part,
        [
          { transform: 'none' },
          { transform: drift() },
          { transform: drift() },
          { transform: drift() },
          { transform: 'none' },
        ],
        { duration: 9500, easing: 'ease-in-out' },
      );
    });
  }

  startFlood(): void {
    this.stickers.disaster('flood');
    this.flood.set(true);
    this.player.notes([48, 50, 52, 53, 55, 57], 0.16, 'sine');
    this.toast.warn('FLOOD! Mom said do not leave the tap running!');
  }

  abduct(): void {
    this.stickers.disaster('abduction');
    this.abduction.set(true);
    this.player.notes([72, 74, 76, 78, 80, 78, 76, 74, 72, 74, 76, 78, 80], 0.11, 'sine');
    this.toast.info('A UFO is borrowing a piece of the page. Please remain calm.');
  }

  blackHole(): void {
    this.stickers.disaster('hole');
    this.player.notes([60, 56, 52, 48, 44, 40, 36, 33], 0.14, 'sawtooth');
    this.toast.error('Somebody divided by zero! A BLACK HOLE opened in the middle!');
    this.parts().forEach((part) => {
      const box = part.getBoundingClientRect();
      const x = Math.round(innerWidth / 2 - box.left - box.width / 2);
      const y = Math.round(innerHeight / 2 - box.top - box.height / 2);
      const gone = `translate(${x}px, ${y}px) rotate(720deg) scale(0)`;
      this.animate(
        part,
        [
          { transform: 'none', offset: 0, easing: 'cubic-bezier(0.7, 0, 0.9, 0.5)' },
          { transform: gone, offset: 0.4 },
          { transform: gone, offset: 0.72, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' },
          { transform: 'none', offset: 1 },
        ],
        { duration: 6500, delay: Math.random() * 700 },
      );
    });
  }

  millennium(): void {
    this.stickers.disaster('y2k');
    clearTimeout(this.y2kTimer);
    document.body.classList.add('y2k');
    this.encoding.apply('y2k');
    this.player.stop();
    this.player.crash();
    this.toast.error('Y2K BUG! The year is 1900. Please return your computer to the future.');
    this.y2kTimer = setTimeout(() => {
      document.body.classList.remove('y2k');
      this.encoding.restore();
      this.player.notes([60, 64, 67, 72], 0.1);
    }, 9000);
  }

  salute(): void {
    this.stickers.disaster('fireworks');
    this.fireworks.set(true);
    this.toast.success('FIREWORKS!!! The modem has not disconnected for a whole minute!');
  }

  quake(): void {
    this.stickers.disaster('quake');
    this.player.crash();
    this.toast.warn('Earthquake! Oh wait, the neighbor started his washing machine.');
    this.animate(
      document.querySelector('.site'),
      Array.from({ length: 14 }, (_, index) => ({
        transform: `translate(${index % 2 ? 12 : -12}px, ${index % 3 ? 7 : -7}px) rotate(${index % 2 ? 0.8 : -0.8}deg)`,
      })),
      { duration: 1800 },
    );
  }

  flip(): void {
    this.stickers.disaster('flip');
    this.player.notes([72, 67, 60, 55, 48], 0.09);
    this.toast.info('You are holding your monitor upside down. It will pass.');
    this.animate(
      document.querySelector('.site'),
      [
        { transform: 'rotate(0deg)', offset: 0 },
        { transform: 'rotate(180deg)', offset: 0.12 },
        { transform: 'rotate(180deg)', offset: 0.88 },
        { transform: 'rotate(360deg)', offset: 1 },
      ],
      { duration: 9000, easing: 'ease-in-out' },
    );
  }

  gravity(): void {
    this.stickers.disaster('gravity');
    this.player.notes([84, 79, 74, 69, 64, 59, 54, 49], 0.08);
    this.toast.warn('Somebody turned on GRAVITY! Hold on to the layout!');
    this.parts().forEach((part) => {
      const box = part.getBoundingClientRect();
      const fall = Math.max(0, innerHeight - box.bottom - 60 + Math.random() * 40);
      const lying = `translate(${Math.random() * 120 - 60}px, ${fall}px) rotate(${Math.random() * 70 - 35}deg)`;
      this.animate(
        part,
        [
          { transform: 'none', offset: 0, easing: 'cubic-bezier(0.6, 0, 1, 0.6)' },
          { transform: lying, offset: 0.16, easing: 'ease-out' },
          { transform: `${lying} translateY(-24px)`, offset: 0.2, easing: 'ease-in' },
          { transform: lying, offset: 0.24 },
          { transform: lying, offset: 0.86, easing: 'ease-in-out' },
          { transform: 'none', offset: 1 },
        ],
        { duration: 6000, delay: Math.random() * 500 },
      );
    });
  }

  reset(): void {
    this.programs.set([]);
    this.zilla.set(false);
    this.slime.set(false);
    this.era.set('now');
    clearTimeout(this.takeoverTimer);
    this.sprites.name.set(null);
    this.flood.set(false);
    this.abduction.set(false);
    clearTimeout(this.y2kTimer);
    document.body.classList.remove('y2k');
    this.fireworks.set(false);
    clearTimeout(this.crashTimer);
    this.disco.set(false);
    this.defrag.set(false);
    this.storm.set(0);
    this.show.set('none');
  }

  private parts(): Element[] {
    return [
      ...document.querySelectorAll(
        '.site header > *, .site aside > *, .site nav > *, .site main > * > *, .site .ticker, .site footer > *',
      ),
    ].filter((part) => {
      const box = part.getBoundingClientRect();
      return box.bottom > 0 && box.top < innerHeight;
    });
  }

  private animate(target: Element | null, frames: Keyframe[], options: KeyframeAnimationOptions): void {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target?.animate(frames, options);
    }
  }
}
