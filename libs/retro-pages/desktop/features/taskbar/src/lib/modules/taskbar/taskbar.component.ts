import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, output, signal } from '@angular/core';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMenu, TxMenuItem, TxMenuTrigger } from '@tectra-ng/ui/menu';
import { ChipPlayerService } from '@retro-pages/shared/audio';
import { ChaosService } from '@retro-pages/shared/chaos';
import { STATUS } from '../../data/taskbar.data';

@Component({
  selector: 'retro-taskbar',
  imports: [TxButton, TxMenu, TxMenuTrigger],
  templateUrl: './taskbar.component.html',
  styleUrl: './taskbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskbarComponent {
  readonly leave = output<void>();
  protected readonly player = inject(ChipPlayerService);
  private readonly chaos = inject(ChaosService);
  private readonly tick = signal(0);
  protected readonly items = computed<TxMenuItem[]>(() => [
    {
      id: 'disco',
      label: this.chaos.disco() ? 'Stop the disco' : 'DISCO!!!',
      icon: 'star-fill',
    },
    { id: 'snow', label: this.chaos.snow() ? 'Melt the snow' : 'Let it snow', icon: 'star' },
    {
      id: 'flyers',
      label: this.chaos.flyers() ? 'Ground the irons' : 'Launch the irons',
      icon: 'send',
    },
    { separator: true },
    {
      label: 'Natural disasters',
      icon: 'bolt',
      items: [
        { id: 'gravity', label: 'Turn on gravity', icon: 'arrow-down' },
        { id: 'quake', label: 'Earthquake', icon: 'bolt' },
        { id: 'flip', label: 'Flip the monitor', icon: 'refresh' },
        { id: 'salute', label: 'Fireworks', icon: 'star-fill' },
        { id: 'flood', label: 'Flood', icon: 'cloud' },
        { id: 'abduct', label: 'UFO abduction', icon: 'send' },
        { id: 'hole', label: 'Black hole', icon: 'circle-fill' },
        { id: 'y2k', label: 'Y2K bug', icon: 'calendar' },
        { id: 'zilla', label: 'MITTENZILLA', icon: 'exclamation-triangle' },
        { id: 'slime', label: 'Slime', icon: 'cloud' },
        { id: 'takeover', label: 'Cat takeover', icon: 'heart' },
        { id: 'float', label: 'Zero gravity', icon: 'arrow-up' },
      ],
    },
    {
      label: 'Time machine',
      icon: 'clock',
      items: [
        { id: 'stone', label: '10,000 BC' },
        { id: 'newspaper', label: '1897' },
        { id: 'terminal', label: '1983' },
        { id: 'now', label: '1997 (home)' },
        { id: 'neon', label: '2077' },
      ],
    },
    {
      label: 'Programs',
      icon: 'folder',
      items: [
        { id: 'kdos', label: 'K-DOS Prompt', icon: 'code' },
        { id: 'fishtank', label: 'Fish tank', icon: 'heart' },
        { id: 'lava', label: 'Lava lamp', icon: 'sun' },
        { id: 'antivirus', label: 'Kevin AntiVirus', icon: 'shield' },
        { id: 'calculator', label: 'Calculator', icon: 'calculator' },
        { id: 'notepad', label: 'Notepad', icon: 'pencil' },
        { id: 'soundboard', label: 'Annoy-o-tron', icon: 'volume-up' },
        { id: 'letters', label: 'Big Letters Pro', icon: 'th-large' },
        { id: 'printer', label: 'Print this site', icon: 'print' },
        { id: 'tasks', label: 'Task Manager', icon: 'cog' },
      ],
    },
    { id: 'screensaver', label: 'Screensaver', icon: 'eye' },
    { id: 'defrag', label: 'Defragment', icon: 'th-large' },
    { id: 'virus', label: 'DO NOT PRESS!!!', icon: 'exclamation-triangle', severity: 'danger' },
    { separator: true },
    { id: 'leave', label: 'Leave the internet', icon: 'phone' },
    { id: 'shutdown', label: 'Shut down', icon: 'power-off' },
  ]);
  protected readonly status = computed(() => {
    const offset = this.tick() % STATUS.length;
    return (STATUS.slice(offset) + STATUS.slice(0, offset)).repeat(2);
  });
  protected readonly online = computed(() => {
    const seconds = Math.floor(this.tick() / 5);
    return `${this.pad(Math.floor(seconds / 60))}:${this.pad(seconds % 60)}`;
  });
  protected readonly clock = computed(() => {
    this.tick();
    const now = new Date();
    return `${this.pad(now.getHours())}:${this.pad(now.getMinutes())}`;
  });

  constructor() {
    const timer = setInterval(() => this.tick.update((tick) => tick + 1), 200);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected run(id: string | undefined): void {
    switch (id) {
      case 'disco':
        return this.chaos.toggleDisco();
      case 'snow':
        return this.chaos.snow.update((on) => !on);
      case 'flyers':
        return this.chaos.flyers.update((on) => !on);
      case 'screensaver':
        return this.chaos.show.set('screensaver');
      case 'defrag':
        return this.chaos.defrag.set(true);
      case 'virus':
        return this.chaos.runVirus();
      case 'gravity':
        return this.chaos.gravity();
      case 'quake':
        return this.chaos.quake();
      case 'flip':
        return this.chaos.flip();
      case 'salute':
        return this.chaos.salute();
      case 'flood':
        return this.chaos.startFlood();
      case 'abduct':
        return this.chaos.abduct();
      case 'hole':
        return this.chaos.blackHole();
      case 'y2k':
        return this.chaos.millennium();
      case 'zilla':
        return this.chaos.unleash();
      case 'slime':
        return this.chaos.startSlime();
      case 'takeover':
        return this.chaos.takeover();
      case 'float':
        return this.chaos.float();
      case 'stone':
      case 'newspaper':
      case 'terminal':
      case 'now':
      case 'neon':
        return this.chaos.travel(id);
      case 'fishtank':
      case 'lava':
      case 'antivirus':
      case 'kdos':
      case 'calculator':
      case 'notepad':
      case 'soundboard':
      case 'letters':
      case 'printer':
      case 'tasks':
        return this.chaos.open(id);
      case 'leave':
        return this.leave.emit();
      case 'shutdown':
        this.player.stop();
        this.player.notes([79, 76, 72, 67], 0.2, 'triangle');
        return this.chaos.show.set('shutdown');
    }
  }

  protected toggleSound(): void {
    if (this.player.playing()) {
      this.player.stop();
    } else {
      this.player.play();
    }
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
