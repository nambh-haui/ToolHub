import { Component, isDevMode } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ThButtonComponent } from '../../shared/design-system/button/th-button.component';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { ThThemeToggleComponent } from '../../shared/design-system/theme-toggle/th-theme-toggle.component';
import { ThToolCardComponent } from '../../shared/design-system/tool-card/th-tool-card.component';
import { ToolCardData } from '../../shared/design-system/tool-card/tool-card.model';

interface ColorSwatch {
  readonly key: string;
  readonly labelKey: string;
  readonly token: string;
}

@Component({
  selector: 'th-design-system-page',
  imports: [
    ThButtonComponent,
    ThIconComponent,
    ThThemeToggleComponent,
    ThToolCardComponent,
    TranslatePipe,
  ],
  templateUrl: './design-system-page.component.html',
  styleUrl: './design-system-page.component.scss',
})
export class DesignSystemPageComponent {
  readonly colors: readonly ColorSwatch[] = [
    { key: 'brand', labelKey: 'DESIGN_SYSTEM.SWATCHES.BRAND', token: '--th-color-brand-primary' },
    { key: 'text', labelKey: 'DESIGN_SYSTEM.SWATCHES.TEXT', token: '--th-color-text-primary' },
    { key: 'surface', labelKey: 'DESIGN_SYSTEM.SWATCHES.SURFACE', token: '--th-color-bg-surface' },
    {
      key: 'border',
      labelKey: 'DESIGN_SYSTEM.SWATCHES.BORDER',
      token: '--th-color-border-primary',
    },
    { key: 'positive', labelKey: 'DESIGN_SYSTEM.SWATCHES.POSITIVE', token: '--th-color-positive' },
    { key: 'negative', labelKey: 'DESIGN_SYSTEM.SWATCHES.NEGATIVE', token: '--th-color-negative' },
    { key: 'warning', labelKey: 'DESIGN_SYSTEM.SWATCHES.WARNING', token: '--th-color-warning' },
    { key: 'focus', labelKey: 'DESIGN_SYSTEM.SWATCHES.FOCUS', token: '--th-color-focus-ring' },
  ];

  readonly exampleTool: ToolCardData = {
    slug: 'JSON-formatter',
    titleKey: 'TOOLS.JSON.TITLE',
    descriptionKey: 'TOOLS.JSON.DESCRIPTION',
    categoryKey: 'TOOLS.JSON.CATEGORY',
    category: 'developer',
    icon: 'braces',
    tone: 'brand',
    route: '/tools/json-formatter',
  };

  readonly developmentMode = isDevMode();
}
