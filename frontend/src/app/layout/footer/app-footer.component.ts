import { Component, isDevMode } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';

@Component({
  selector: 'th-app-footer',
  imports: [RouterLink, ThIconComponent],
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.scss',
})
export class AppFooterComponent {
  readonly year = new Date().getFullYear();
  readonly developmentMode = isDevMode();
}
