import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'retro-blue-screen',
  templateUrl: './blue-screen.component.html',
  styleUrl: './blue-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'alert', '(document:keydown)': 'dismissed.emit()', '(click)': 'dismissed.emit()' },
})
export class BlueScreenComponent {
  readonly dismissed = output<void>();
}
