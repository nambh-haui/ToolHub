import { Component, isDevMode } from '@angular/core';
import { ThButtonComponent } from '../../shared/design-system/button/th-button.component';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { ThThemeToggleComponent } from '../../shared/design-system/theme-toggle/th-theme-toggle.component';
import { ThToolCardComponent } from '../../shared/design-system/tool-card/th-tool-card.component';
import { ToolCardData } from '../../shared/design-system/tool-card/tool-card.model';

interface ColorSwatch {
  readonly key: string;
  readonly label: string;
  readonly token: string;
}

@Component({
  selector: 'th-design-system-page',
  imports: [ThButtonComponent, ThIconComponent, ThThemeToggleComponent, ThToolCardComponent],
  templateUrl: './design-system-page.component.html',
  styleUrl: './design-system-page.component.scss',
})
export class DesignSystemPageComponent {
  readonly colors: readonly ColorSwatch[] = [
    { key: 'brand', label: 'Brand', token: '--th-color-brand-primary' },
    { key: 'text', label: 'Text primary', token: '--th-color-text-primary' },
    { key: 'surface', label: 'Surface', token: '--th-color-bg-surface' },
    { key: 'border', label: 'Border', token: '--th-color-border-primary' },
    { key: 'positive', label: 'Positive', token: '--th-color-positive' },
    { key: 'negative', label: 'Negative', token: '--th-color-negative' },
    { key: 'warning', label: 'Warning', token: '--th-color-warning' },
    { key: 'focus', label: 'Focus ring', token: '--th-color-focus-ring' },
  ];

  readonly exampleTool: ToolCardData = {
    slug: 'json-formatter',
    title: 'JSON Formatter',
    description: 'Định dạng, kiểm tra và làm gọn JSON ngay trên trình duyệt.',
    category: 'Công cụ lập trình',
    icon: 'braces',
    tone: 'brand',
    route: '/tools/json-formatter',
  };

  readonly developmentMode = isDevMode();
}
