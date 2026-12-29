import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { BlocksComponent } from '@retro-pages/games/blocks';
import { ClickerComponent } from '@retro-pages/games/clicker';
import { FirewallComponent } from '@retro-pages/games/firewall';
import { HighwayComponent } from '@retro-pages/games/highway';
import { MazeComponent } from '@retro-pages/games/maze';
import { MemoryComponent } from '@retro-pages/games/memory';
import { MinesweeperComponent } from '@retro-pages/games/minesweeper';
import { PongComponent } from '@retro-pages/games/pong';
import { SnakeComponent } from '@retro-pages/games/snake';
import { SpaceIronComponent } from '@retro-pages/games/space-iron';
import { TamagotchiComponent } from '@retro-pages/games/tamagotchi';
import { TypingComponent } from '@retro-pages/games/typing';
import { WhackComponent } from '@retro-pages/games/whack';
import { PixelSpriteComponent } from '@ui-kit/pixel-sprite';
import { GAMES } from '../../data/games-page.data';

@Component({
  selector: 'retro-games-page',
  imports: [
    HighwayComponent,
    FirewallComponent,
    TypingComponent,
    BlocksComponent,
    MazeComponent,
    ClickerComponent,
    MemoryComponent,
    PongComponent,
    WhackComponent,
    MinesweeperComponent,
    PixelSpriteComponent,
    SnakeComponent,
    SpaceIronComponent,
    TamagotchiComponent,
    TxButton,
  ],
  templateUrl: './games-page.component.html',
  styleUrl: './games-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamesPageComponent {
  protected readonly games = GAMES;
  protected readonly game = signal('maze');
}
