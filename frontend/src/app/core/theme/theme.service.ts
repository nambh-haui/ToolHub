import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'th.theme.mode';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly mode = signal<ThemeMode>(this.readMode());

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['themeMode'] = this.mode();
    });
  }

  setMode(mode: ThemeMode): void {
    this.mode.set(mode);

    try {
      this.document.defaultView?.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.warn('Could not save the ToolHub theme preference.', error);
    }
  }

  private readMode(): ThemeMode {
    try {
      const savedMode = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);

      if (savedMode === 'light' || savedMode === 'dark' || savedMode === 'system') {
        return savedMode;
      }
    } catch (error) {
      console.warn('Could not read the saved ToolHub theme preference.', error);
    }

    return 'system';
  }
}
