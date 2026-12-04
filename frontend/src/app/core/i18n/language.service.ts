import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

export type SupportedLanguage = 'en' | 'vi';

const LANGUAGE_STORAGE_KEY = 'th.locale';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  readonly current = computed<SupportedLanguage>(() =>
    this.translate.currentLang() === 'en' ? 'en' : 'vi',
  );
  readonly switchLabel = computed(() => (this.current() === 'vi' ? 'EN' : 'VI'));

  async initialize(): Promise<void> {
    const language = this.readSavedLanguage() ?? 'vi';
    await firstValueFrom(this.translate.use(language));
    this.document.documentElement.lang = language;
  }

  setLanguage(language: SupportedLanguage): void {
    if (language === this.current()) {
      return;
    }

    this.translate.use(language).subscribe({
      next: () => {
        this.document.documentElement.lang = language;
        this.saveLanguage(language);
      },
      error: (error: unknown) => {
        console.error(`Could not load the ${language} ToolHub translations.`, error);
      },
    });
  }

  toggle(): void {
    this.setLanguage(this.current() === 'vi' ? 'en' : 'vi');
  }

  private readSavedLanguage(): SupportedLanguage | null {
    try {
      const savedLanguage = this.document.defaultView?.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return savedLanguage === 'en' || savedLanguage === 'vi' ? savedLanguage : null;
    } catch (error) {
      console.warn('Could not read the saved ToolHub language preference.', error);
      return null;
    }
  }

  private saveLanguage(language: SupportedLanguage): void {
    try {
      this.document.defaultView?.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.warn('Could not save the ToolHub language preference.', error);
    }
  }
}
