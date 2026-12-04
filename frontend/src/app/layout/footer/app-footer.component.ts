import { Component, isDevMode } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';

@Component({
  selector: 'th-app-footer',
  imports: [RouterLink, ThIconComponent, TranslatePipe],
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.scss',
})
export class AppFooterComponent {
  readonly year = new Date().getFullYear();
  readonly developmentMode = isDevMode();
}
