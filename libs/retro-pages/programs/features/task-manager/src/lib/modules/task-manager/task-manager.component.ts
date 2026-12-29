import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { ChaosService } from '@retro-pages/shared/chaos';
import { WindowFrameComponent } from '@ui-kit/window-frame';

@Component({
  selector: 'retro-task-manager',
  imports: [FormsModule, TxToggleSwitch, WindowFrameComponent],
  templateUrl: './task-manager.component.html',
  styleUrl: './task-manager.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskManagerComponent {
  readonly closed = output<void>();
  private readonly chaos = inject(ChaosService);
  protected readonly tasks = [
    { name: 'SNOW.EXE', load: '19%', state: this.chaos.snow },
    { name: 'IRONS.EXE', load: '24%', state: this.chaos.flyers },
    { name: 'MITTENS.EXE', load: '31%', state: this.chaos.cat },
    { name: 'CLIPSTER.EXE', load: '88%', state: this.chaos.buddy },
    { name: 'DISASTERS.EXE', load: '42%', state: this.chaos.surprises },
    { name: 'DISCO.EXE', load: '66%', state: this.chaos.disco },
  ];
  protected readonly total = computed(() =>
    this.tasks.reduce((sum, task) => sum + (task.state() ? parseInt(task.load, 10) : 0), 0),
  );
}
