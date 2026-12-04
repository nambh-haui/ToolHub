import { Component, computed, inject, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../core/i18n/language.service';
import { ToolSearchService } from '../../core/tools/tool-search.service';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { ThToolCardComponent } from '../../shared/design-system/tool-card/th-tool-card.component';
import { ToolCategory } from '../../shared/design-system/tool-card/tool-card.model';
import { TOOL_CATALOG } from './tool-catalog';

interface CategoryFilter {
  readonly labelKey: string;
  readonly value: ToolCategory | 'all';
}

function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

@Component({
  selector: 'th-home-page',
  imports: [ThIconComponent, ThToolCardComponent, TranslatePipe],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  readonly search = inject(ToolSearchService);
  private readonly translations = inject(TranslateService);
  private readonly language = inject(LanguageService);
  readonly activeCategory = signal<CategoryFilter['value']>('all');
  readonly categories: readonly CategoryFilter[] = [
    { labelKey: 'COMMON.ALL', value: 'all' },
    { labelKey: 'CATEGORIES.DEVELOPER', value: 'developer' },
    { labelKey: 'CATEGORIES.IMAGE', value: 'image' },
    { labelKey: 'CATEGORIES.QR', value: 'qr' },
  ];
  readonly tools = TOOL_CATALOG;
  readonly filteredTools = computed(() => {
    this.language.current();
    const category = this.activeCategory();
    const query = normalizeSearch(this.search.query().trim());

    return this.tools.filter((tool) => {
      const matchesCategory = category === 'all' || tool.category === category;
      const searchableText = normalizeSearch(
        [tool.titleKey, tool.descriptionKey, tool.categoryKey]
          .map((key) => String(this.translations.instant(key)))
          .join(' '),
      );

      return matchesCategory && (!query || searchableText.includes(query));
    });
  });
}
