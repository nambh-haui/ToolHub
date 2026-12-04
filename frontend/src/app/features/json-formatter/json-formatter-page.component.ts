import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThButtonComponent } from '../../shared/design-system/button/th-button.component';
import { ThIconComponent } from '../../shared/design-system/icon/th-icon.component';
import { JsonFormatFailure, formatJson } from './json-formatter.logic';

const STARTER_JSON = `{
  "project": "ToolHub",
  "version": 1,
  "features": ["format", "validate", "minify"]
}`;

@Component({
  selector: 'th-json-formatter-page',
  imports: [RouterLink, ThButtonComponent, ThIconComponent, TranslatePipe],
  templateUrl: './json-formatter-page.component.html',
  styleUrl: './json-formatter-page.component.scss',
})
export class JsonFormatterPageComponent {
  readonly source = signal(STARTER_JSON);
  readonly result = signal('');
  readonly error = signal<JsonFormatFailure | null>(null);
  readonly indent = signal(2);
  readonly copied = signal(false);
  readonly copyError = signal(false);

  format(compact = false): void {
    const response = formatJson(this.source(), this.indent(), compact);
    this.copied.set(false);
    this.copyError.set(false);

    if (response.success) {
      this.result.set(response.value);
      this.error.set(null);
      return;
    }

    this.result.set('');
    this.error.set(response);
  }

  updateSource(event: Event): void {
    const target = event.currentTarget;
    if (target instanceof HTMLTextAreaElement) {
      this.source.set(target.value);
      this.error.set(null);
      this.copied.set(false);
      this.copyError.set(false);
    }
  }

  updateIndent(event: Event): void {
    const target = event.currentTarget;
    if (target instanceof HTMLSelectElement) {
      this.indent.set(Number(target.value));
    }
  }

  clear(): void {
    this.source.set('');
    this.result.set('');
    this.error.set(null);
    this.copied.set(false);
    this.copyError.set(false);
  }

  async copyResult(): Promise<void> {
    if (!this.result()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(this.result());
      this.copied.set(true);
    } catch (error) {
      console.error('Could not copy the formatted JSON to the clipboard.', error);
      this.copyError.set(true);
    }
  }
}
