import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LocalizedSeoService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly translate = inject(TranslateService);

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.updateMetadata();
    });

    effect(() => {
      this.translate.currentLang();
      this.updateMetadata();
    });
  }

  private updateMetadata(): void {
    const route = this.getDeepestRoute(this.router.routerState.snapshot.root);
    const titleKey = route.data['seoTitle'];
    const descriptionKey = route.data['seoDescription'];

    if (typeof titleKey !== 'string' || typeof descriptionKey !== 'string') {
      return;
    }

    const title = this.translate.instant(titleKey);
    const description = this.translate.instant(descriptionKey);

    if (typeof title !== 'string' || typeof description !== 'string') {
      return;
    }

    this.title.setTitle(title);
    this.document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    this.document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    this.document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
  }

  private getDeepestRoute(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    return route.firstChild ? this.getDeepestRoute(route.firstChild) : route;
  }
}
