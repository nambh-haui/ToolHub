import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToolSearchService {
  private readonly searchTerm = signal('');
  readonly query = this.searchTerm.asReadonly();

  setQuery(query: string): void {
    this.searchTerm.set(query);
  }

  clear(): void {
    this.searchTerm.set('');
  }
}
