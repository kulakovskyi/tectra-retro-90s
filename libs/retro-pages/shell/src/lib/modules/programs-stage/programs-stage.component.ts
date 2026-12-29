import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AntivirusComponent } from '@retro-pages/programs/antivirus';
import { BigLettersComponent } from '@retro-pages/programs/big-letters';
import { CalculatorComponent } from '@retro-pages/programs/calculator';
import { FishtankComponent } from '@retro-pages/programs/fishtank';
import { KdosComponent } from '@retro-pages/programs/kdos';
import { LavaLampComponent } from '@retro-pages/programs/lava-lamp';
import { NotepadComponent } from '@retro-pages/programs/notepad';
import { PrinterComponent } from '@retro-pages/programs/printer';
import { SoundboardComponent } from '@retro-pages/programs/soundboard';
import { TaskManagerComponent } from '@retro-pages/programs/task-manager';
import { ChaosService } from '@retro-pages/shared/chaos';

@Component({
  selector: 'retro-programs-stage',
  imports: [
    AntivirusComponent,
    BigLettersComponent,
    CalculatorComponent,
    FishtankComponent,
    KdosComponent,
    LavaLampComponent,
    NotepadComponent,
    PrinterComponent,
    SoundboardComponent,
    TaskManagerComponent,
  ],
  templateUrl: './programs-stage.component.html',
  styleUrl: './programs-stage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgramsStageComponent {
  protected readonly chaos = inject(ChaosService);
}
