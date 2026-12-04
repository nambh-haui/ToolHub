import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LocalizedSeoService } from './core/i18n/localized-seo.service';
import { AppFooterComponent } from './layout/footer/app-footer.component';
import { AppHeaderComponent } from './layout/header/app-header.component';

@Component({
  selector: 'th-root',
  imports: [RouterOutlet, AppHeaderComponent, AppFooterComponent, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  constructor() {
    inject(LocalizedSeoService);
  }
}
