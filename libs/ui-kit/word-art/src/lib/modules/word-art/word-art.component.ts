import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'retro-word-art',
  templateUrl: './word-art.component.html',
  styleUrl: './word-art.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WordArtComponent {
  readonly text = input.required<string>();
  readonly layers = [9, 8, 7, 6, 5, 4, 3, 2, 1];
}
