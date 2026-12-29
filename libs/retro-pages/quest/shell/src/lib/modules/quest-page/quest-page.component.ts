import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxTagList } from '@tectra-ng/ui/tag';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { StickerBookService } from '@retro-pages/shared/stickers';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SCENES, START } from '../../data/quest-page.data';
import { Choice, Progress } from '../../types/quest-page.interface';

@Component({
  selector: 'retro-quest-page',
  imports: [PixelSpriteComponent, TxButton, TxTagList],
  templateUrl: './quest-page.component.html',
  styleUrl: './quest-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestPageComponent {
  protected readonly progress = storedSignal<Progress>('quest', START);
  protected readonly scene = computed(() => SCENES[this.progress().scene] ?? SCENES['room']);
  protected readonly choices = computed(() => {
    const bag = this.progress().bag;
    return this.scene().choices.filter(
      ({ needs, without }) => (!needs || bag.includes(needs)) && (!without || !this.owned(without, bag)),
    );
  });
  protected readonly pockets = computed(() => this.progress().bag.map((item) => ({ value: item })));
  private readonly player = inject(ChipPlayerService);
  private readonly stickers = inject(StickerBookService);
  private readonly chaos = inject(ChaosService);

  protected choose(choice: Choice): void {
    this.progress.update(({ bag, steps }) => ({
      scene: choice.to,
      steps: steps + 1,
      bag: [...bag.filter((item) => item !== choice.takes), ...(choice.gives ? [choice.gives] : [])],
    }));
    if (choice.to === 'win') {
      this.stickers.award('floppy');
      this.player.notes([60, 64, 67, 72, 67, 72, 76, 79], 0.13);
      this.chaos.salute();
    } else if (choice.gives) {
      this.player.notes([72, 76, 79], 0.08);
    } else {
      this.player.beep(520, 0.06);
    }
  }

  protected restart(): void {
    this.progress.set({ ...START, bag: [] });
  }

  private owned(item: string, bag: string[]): boolean {
    return bag.includes(item) || (item === 'Chewed floppy' && bag.includes('Fixed floppy'));
  }
}
