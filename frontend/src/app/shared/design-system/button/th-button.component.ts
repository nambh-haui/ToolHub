import { booleanAttribute, Component, input } from '@angular/core';

export type ThButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ThButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'th-button',
  template: `
    <button
      class="button"
      [class.button--primary]="variant() === 'primary'"
      [class.button--secondary]="variant() === 'secondary'"
      [class.button--ghost]="variant() === 'ghost'"
      [class.button--sm]="size() === 'sm'"
      [class.button--md]="size() === 'md'"
      [class.button--lg]="size() === 'lg'"
      [disabled]="disabled()"
      [type]="type()"
    >
      <ng-content />
    </button>
  `,
  styleUrl: './th-button.component.scss',
})
export class ThButtonComponent {
  readonly variant = input<ThButtonVariant>('primary');
  readonly size = input<ThButtonSize>('md');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
