import { Component, computed, inject, signal } from '@angular/core';
import { ToolSearchService } from '../../core/tools/tool-search.service';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { ThToolCardComponent } from '../../shared/design-system/tool-card/th-tool-card.component';
import { ToolCategory } from '../../shared/design-system/tool-card/tool-card.model';
import { TOOL_CATALOG } from './tool-catalog';

interface CategoryFilter {
  readonly label: string;
  readonly value: ToolCategory | 'all';
}

function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

@Component({
  selector: 'th-home-page',
  imports: [ThIconComponent, ThToolCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  readonly search = inject(ToolSearchService);
  readonly activeCategory = signal<CategoryFilter['value']>('all');
  readonly categories: readonly CategoryFilter[] = [
    { label: 'Tất cả', value: 'all' },
    { label: 'Lập trình', value: 'Công cụ lập trình' },
    { label: 'Công cụ ảnh', value: 'Công cụ ảnh' },
    { label: 'QR & Barcode', value: 'QR & Barcode' },
  ];
  readonly tools = TOOL_CATALOG;
  readonly filteredTools = computed(() => {
    const category = this.activeCategory();
    const query = normalizeSearch(this.search.query().trim());

    return this.tools.filter((tool) => {
      const matchesCategory = category === 'all' || tool.category === category;
      const searchableText = normalizeSearch(`${tool.title} ${tool.description} ${tool.category}`);

      return matchesCategory && (!query || searchableText.includes(query));
    });
  });
}
