import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { storedSignal } from '@core-utils/stored-signal';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { NEEDS, NEW_PET } from '../../data/tamagotchi.data';
import { Need, Pet } from '../../types/tamagotchi.interface';

@Component({
  selector: 'retro-tamagotchi',
  imports: [PixelSpriteComponent, TxButton, TxProgressBar],
  templateUrl: './tamagotchi.component.html',
  styleUrl: './tamagotchi.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TamagotchiComponent {
  protected readonly needs = NEEDS;
  protected readonly pet = storedSignal<Pet>('pet', NEW_PET);
  protected readonly action = signal<Need | null>(null);
  protected readonly ran = computed(() => this.needs.some((need) => this.pet()[need.id] <= 0));
  protected readonly mood = computed(() => {
    const pet = this.pet();
    if (this.ran()) {
      return 'Mittens moved in with the neighbor. Better sausage there.';
    }
    const action = this.action();
    if (action) {
      return { food: 'OM NOM NOM! More!', fun: 'YAY! A RIBBON!!!', sleep: 'Zzz... purr... zzz...' }[action];
    }
    if (pet.food < 30) {
      return 'MEOW!!! The bowl has been empty for a SECOND!';
    }
    if (pet.fun < 30) {
      return 'Bored. Shall I push this vase.';
    }
    return pet.sleep < 30 ? 'Yawn. Get off my monitor.' : 'All good, human. Keep working.';
  });
  private readonly player = inject(ChipPlayerService);
  private actionTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const timer = setInterval(() => {
      if (!this.ran()) {
        this.pet.update((pet) => ({
          food: Math.max(0, pet.food - 3),
          fun: Math.max(0, pet.fun - 2),
          sleep: Math.max(0, pet.sleep - 1),
          age: pet.age + 1,
        }));
      }
    }, 2500);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      clearTimeout(this.actionTimer);
    });
  }

  protected care(need: Need): void {
    this.pet.update((pet) => ({ ...pet, [need]: Math.min(100, pet[need] + 18) }));
    this.action.set(need);
    this.player.notes(need === 'sleep' ? [60, 57, 53] : [67, 72, 76], 0.08, 'triangle');
    clearTimeout(this.actionTimer);
    this.actionTimer = setTimeout(() => this.action.set(null), 2200);
  }

  protected lure(): void {
    this.pet.set({ ...NEW_PET });
    this.player.notes([60, 64, 67, 72], 0.09, 'triangle');
  }
}
