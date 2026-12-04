import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThIconComponent } from '../icon/th-icon.component';
import { ToolCardData } from './tool-card.model';

@Component({
  selector: 'th-tool-card',
  imports: [RouterLink, ThIconComponent, TranslatePipe],
  templateUrl: './th-tool-card.component.html',
  styleUrl: './th-tool-card.component.scss',
})
export class ThToolCardComponent {
  readonly tool = input.required<ToolCardData>();
}
