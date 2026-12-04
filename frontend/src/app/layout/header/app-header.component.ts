import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../core/i18n/language.service';
import { ToolSearchService } from '../../core/tools/tool-search.service';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { ThThemeToggleComponent } from '../../shared/design-system/theme-toggle/th-theme-toggle.component';

@Component({
  selector: 'th-app-header',
  imports: [RouterLink, ThIconComponent, ThThemeToggleComponent, TranslatePipe],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {
  readonly search = inject(ToolSearchService);
  readonly language = inject(LanguageService);
  readonly menuOpen = signal(false);

  updateQuery(event: Event): void {
    const target = event.currentTarget;
    if (target instanceof HTMLInputElement) {
      this.search.setQuery(target.value);
    }
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
