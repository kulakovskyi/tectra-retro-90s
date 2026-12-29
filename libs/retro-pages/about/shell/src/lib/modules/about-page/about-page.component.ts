import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxRating } from '@tectra-ng/ui/rating';
import { TxTab, TxTabList, TxTabPanel, TxTabPanels, TxTabs } from '@tectra-ng/ui/tabs';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { SKILLS } from '../../data/about-page.data';

@Component({
  selector: 'retro-about-page',
  imports: [
    FormsModule,
    PixelSpriteComponent,
    TxProgressBar,
    TxRating,
    TxTab,
    TxTabList,
    TxTabPanel,
    TxTabPanels,
    TxTabs,
  ],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  protected readonly catRating = signal(1);
  protected readonly skills = SKILLS;
}
