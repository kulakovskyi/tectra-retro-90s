import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { WindowFrameComponent } from '@ui-kit/window-frame';
import { FILES, HELP } from '../../data/kdos.data';

@Component({
  selector: 'retro-kdos',
  imports: [FormsModule, WindowFrameComponent],
  templateUrl: './kdos.component.html',
  styleUrl: './kdos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KdosComponent {
  readonly closed = output<void>();
  protected readonly text = signal(
    'K-DOS version 6.66\n(C) Kevin 1997. All your bytes are mine.\nType HELP. Or type anything, I am not your mom.\n\n',
  );
  protected readonly command = signal('');
  private readonly screen = viewChild.required<ElementRef<HTMLElement>>('screen');
  private readonly line = viewChild.required<ElementRef<HTMLInputElement>>('line');
  private readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly stickers = inject(StickerBookService);
  private secret = 1 + Math.floor(Math.random() * 20);
  private count = 0;

  constructor() {
    afterNextRender(() => this.line().nativeElement.focus());
    afterRenderEffect(() => {
      this.text();
      const screen = this.screen().nativeElement;
      screen.scrollTop = screen.scrollHeight;
    });
  }

  protected enter(): void {
    const raw = this.command().trim();
    this.command.set('');
    const [name = '', ...rest] = raw.split(/\s+/);
    const answer = raw ? this.run(name.toUpperCase(), rest.join(' ')) : '';
    this.player.beep(900, 0.03);
    if (name.toUpperCase() === 'CLS') {
      this.text.set('');
      return;
    }
    this.text.update((text) => `${text}C:\\KEVIN>${raw}\n${answer ? `${answer}\n\n` : ''}`.slice(-6000));
    if (raw && ++this.count >= 5) {
      this.stickers.award('dos');
    }
  }

  private run(name: string, rest: string): string {
    switch (name) {
      case 'HELP':
        return HELP;
      case 'DIR':
        return this.list();
      case 'TYPE':
        return FILES[rest.toUpperCase()] ?? 'File not found. Did you look under the sofa?';
      case 'CLS':
        return '';
      case 'DATE':
        return 'Current date is Tue 01-04-1900. Close enough.';
      case 'VER':
        return 'K-DOS 6.66, runs on 100% recycled electrons.';
      case 'MEOW':
        this.player.hit('meow');
        return ' /\\_/\\\n( o.o )  what.\n > ^ <';
      case 'COW':
        return this.cow(rest || 'moo');
      case 'GUESS':
        return this.guess(Number(rest));
      case 'DISCO':
        this.chaos.toggleDisco();
        return 'BOOM TSS BOOM TSS';
      case 'FLOOD':
        this.chaos.startFlood();
        return 'glub glub';
      case 'UFO':
        this.chaos.abduct();
        return 'They heard you.';
      case 'QUAKE':
        this.chaos.quake();
        return 'Brrrrr';
      case 'FORMAT':
        this.chaos.runVirus();
        return 'Formatting C: ... 1% ... 2% ... wait, who is this?';
      case 'CD':
        return 'You are already where you need to be.';
      case 'DEL':
        return 'Deleted. Just kidding, I do not know how.';
      case 'EXIT':
        setTimeout(() => this.closed.emit(), 500);
        return 'The sun is that bright thing up there.';
      default:
        return `Bad command or file name: “${name}”. Bad, bad command!`;
    }
  }

  private list(): string {
    const rows = Object.entries(FILES).map(
      ([file, body]) => `${file.replace('.', ' ').padEnd(14)}${String(body.length).padStart(6)}  09-01-97`,
    );
    return ` Volume in drive C is KEVINS_STUFF\n\n${rows.join('\n')}\n   ${rows.length} file(s)   12 bytes free`;
  }

  private cow(words: string): string {
    const edge = '-'.repeat(words.length + 2);
    return ` ${edge}\n< ${words} >\n ${edge}\n    \\   ^__^\n     \\  (oo)\\_______\n        (__)\\       )\\/\\\n            ||----w |\n            ||     ||`;
  }

  private guess(value: number): string {
    if (!Number.isInteger(value) || value < 1 || value > 20) {
      return 'A NUMBER. From 1 to 20. Like fingers and toes.';
    }
    if (value !== this.secret) {
      return value < this.secret ? 'Higher!' : 'Lower!';
    }
    this.secret = 1 + Math.floor(Math.random() * 20);
    this.player.notes([72, 76, 79], 0.08);
    return 'YES!!! How did you know? I thought of a new one.';
  }
}
