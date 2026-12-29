import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxToastService } from '@tectra-ng/ui/toast';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { FireLineComponent } from '@ui-kit/fire-line';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { BACKGROUNDS, DRAFT, FONTS, MASCOTS } from '../../data/builder-page.data';
import { Site } from '../../types/builder-page.interface';

@Component({
  selector: 'retro-builder-page',
  imports: [FireLineComponent, FormsModule, PixelSpriteComponent, TxButton, TxField, TxInput, TxSelect, TxToggleSwitch],
  templateUrl: './builder-page.component.html',
  styleUrl: './builder-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuilderPageComponent {
  protected readonly backgrounds = BACKGROUNDS;
  protected readonly fonts = FONTS;
  protected readonly mascots = MASCOTS;
  protected readonly draft = signal<Site>(DRAFT);
  protected readonly sites = storedSignal<Site[]>('sites', []);
  protected readonly slug = computed(
    () =>
      this.draft()
        .title.toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '') || 'untitled',
  );
  private readonly toast = inject(TxToastService);
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);

  protected patch(change: Partial<Site>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected surprise(): void {
    const pick = <T>(list: { value: T }[]) => list[Math.floor(Math.random() * list.length)].value;
    this.patch({
      background: pick(this.backgrounds),
      font: pick(this.fonts),
      mascot: pick(this.mascots),
      fire: true,
      blink: true,
      construction: true,
    });
    this.player.notes([60, 66, 61, 67], 0.07);
  }

  protected publish(): void {
    this.sites.update((sites) => [{ ...this.draft(), id: Date.now() }, ...sites].slice(0, 6));
    this.player.modem();
    this.toast.success('Published! Your page is now visible to you.');
    this.stickers.award('webmaster');
  }

  protected edit(site: Site): void {
    this.draft.set(site);
    this.player.beep(700, 0.06);
  }

  protected demolish(id: number): void {
    this.sites.update((sites) => sites.filter((site) => site.id !== id));
    this.player.crash();
  }
}
