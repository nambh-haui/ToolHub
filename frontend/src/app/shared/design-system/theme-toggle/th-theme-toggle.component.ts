import { Component, computed, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ThemeMode, ThemeService } from '../../../core/theme/theme.service';
import { ThIconComponent, ThIconName } from '../icon/th-icon.component';

const THEME_MODES: readonly ThemeMode[] = ['system', 'light', 'dark'];

@Component({
  selector: 'th-theme-toggle',
  imports: [ThIconComponent],
  templateUrl: './th-theme-toggle.component.html',
  styleUrl: './th-theme-toggle.component.scss',
})
export class ThThemeToggleComponent {
  private readonly theme = inject(ThemeService);
  private readonly translations = inject(TranslateService);
  readonly mode = this.theme.mode;
  readonly label = computed(() => {
    this.translations.currentLang();
    return String(
      this.translations.instant('COMMON.THEME.CHANGE', {
        mode: this.translations.instant(`COMMON.THEME.MODE.${this.mode().toUpperCase()}`),
      }),
    );
  });
  readonly icon = computed<ThIconName>(() => {
    switch (this.mode()) {
      case 'light':
        return 'sun';
      case 'dark':
        return 'moon';
      default:
        return 'monitor';
    }
  });

  nextMode(): void {
    const currentIndex = THEME_MODES.indexOf(this.mode());
    const nextIndex = (currentIndex + 1) % THEME_MODES.length;
    this.theme.setMode(THEME_MODES[nextIndex]);
  }
}
