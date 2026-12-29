import {
  afterRenderEffect,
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
import { TxInput } from '@tectra-ng/ui/input';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { ANSWERS, PEOPLE, SMALL_TALK, SMILES } from '../../data/chat-page.data';
import { ChatLine } from '../../types/chat-page.interface';

@Component({
  selector: 'retro-chat-page',
  imports: [FormsModule, PixelSpriteComponent, TxButton, TxInput],
  templateUrl: './chat-page.component.html',
  styleUrl: './chat-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatPageComponent {
  protected readonly people = PEOPLE;
  protected readonly smiles = SMILES;
  protected readonly draft = signal('');
  protected readonly lines = signal<ChatLine[]>([]);
  private readonly log = viewChild.required<ElementRef<HTMLElement>>('log');
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();
  private count = 0;
  private topic = 0;

  constructor() {
    this.add('SERVER', '#ffffff', '*** You entered the chat. No spitting sunflower seeds! ***');
    this.chatter(500);
    this.chatter(1300);
    const timer = setInterval(() => this.chatter(0), 4800);
    afterRenderEffect(() => {
      this.lines();
      const log = this.log().nativeElement;
      log.scrollTop = log.scrollHeight;
    });
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      this.timers.forEach((pending) => clearTimeout(pending));
    });
  }

  protected say(): void {
    const text = this.draft().trim();
    if (!text) {
      return;
    }
    this.add('YOU', '#ffffff', text);
    this.stickers.award('social');
    this.draft.set('');
    const match = ANSWERS.find(([pattern]) => pattern.test(text));
    const [, person, answer] = match ?? [null, this.count % PEOPLE.length, 'WHAAAT??? type LOUDER'];
    this.later(900, () => {
      this.add(PEOPLE[person].name, PEOPLE[person].color, answer);
      this.player.notes([76, 71], 0.09, 'triangle');
    });
  }

  private chatter(delay: number): void {
    this.later(delay, () => {
      const [person, text] = SMALL_TALK[this.topic++ % SMALL_TALK.length];
      this.add(PEOPLE[person].name, PEOPLE[person].color, text);
    });
  }

  private later(delay: number, run: () => void): void {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      run();
    }, delay);
    this.timers.add(timer);
  }

  private add(name: string, color: string, text: string): void {
    this.lines.update((lines) => [...lines.slice(-60), { id: ++this.count, name, color, text }]);
  }
}
