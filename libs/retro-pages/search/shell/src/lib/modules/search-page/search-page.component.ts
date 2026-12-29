import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxProgressSpinner } from '@tectra-ng/ui/progress-spinner';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { RetroNavigationService } from '@retro-pages/shared/navigation';
import { COLORS, DIRECTORY, TOPICS } from '../../data/search-page.data';
import { Hit } from '../../types/search-page.interface';

@Component({
  selector: 'retro-search-page',
  imports: [FormsModule, TxButton, TxInput, TxProgressSpinner],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchPageComponent {
  private readonly navigation = inject(RetroNavigationService);
  protected readonly letters = [...'KevinSeek!'];
  protected readonly colors = COLORS;
  protected readonly directory = DIRECTORY;
  protected readonly query = signal('');
  protected readonly hits = signal<Hit[]>([]);
  protected readonly busy = signal(false);
  protected readonly seconds = signal('4.2');
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected search(): void {
    const query = this.query().trim();
    if (!query) {
      this.toast.warn('You are looking for nothing. We found plenty of it.');
      return;
    }
    clearTimeout(this.timer);
    this.busy.set(true);
    this.player.hit('modem');
    this.timer = setTimeout(() => {
      this.busy.set(false);
      this.seconds.set((2 + Math.random() * 9).toFixed(1));
      this.hits.set(this.collect(query));
    }, 1300);
  }

  protected sleepy(): void {
    this.query.set('zzz');
    this.player.notes([64, 62, 60, 57], 0.25, 'triangle');
    this.toast.info('Good night. The internet will still be here. Probably.');
  }

  protected follow(hit: Hit): void {
    if (hit.page) {
      this.navigation.go(hit.page);
      return;
    }
    this.player.beep(200, 0.25);
    this.toast.error('404. This page went out for milk.');
  }

  private collect(query: string): Hit[] {
    const slug =
      query
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'thing';
    const known = TOPICS.filter(([pattern]) => pattern.test(query)).map(([, page, title]) => ({
      title,
      text: `...the best page about “${query}” that Kevin has ever made. He made it...`,
      address: `http://www.kevin.example/${page}.html - 4K - Cached under the bed`,
      page,
    }));
    return [
      ...known,
      {
        title: `The Official “${query}” Home Page (UNDER CONSTRUCTION)`,
        text: `Welcome to my page about ${query}! Come back in 1998. Last updated: never.`,
        address: `http://www.${slug}.example/~dave/index2_final_NEW.html`,
        page: null,
      },
      {
        title: `Is ${query} dangerous? Grandma answers`,
        text: `Yes. Everything is. ${query} most of all. Put on a hat and eat something...`,
        address: `http://grandma.example/opinions/${slug}.htm`,
        page: null,
      },
      {
        title: `${query.toUpperCase()} WHOLESALE!!! LOW LOW PRICES`,
        text: `Buy 2 ${query}, get a free skeleton. We accept floppies and buttons.`,
        address: `http://cheap-${slug}.example/order.cgi`,
        page: 'shop',
      },
      {
        title: `My ${query} was taken by a UFO (true story)`,
        text: `It was a Tuesday. There was a light. When it ended, my ${query} was gone and the lawn was mowed.`,
        address: `http://i-want-to-know.example/${slug}/`,
        page: 'album',
      },
    ];
  }
}
