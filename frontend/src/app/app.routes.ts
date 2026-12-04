import { isDevMode } from '@angular/core';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    data: { seoTitle: 'SEO.HOME.TITLE', seoDescription: 'SEO.HOME.DESCRIPTION' },
    loadComponent: () =>
      import('./features/home/home-page.component').then(
        (component) => component.HomePageComponent,
      ),
  },
  {
    path: 'tools/json-formatter',
    data: { seoTitle: 'SEO.JSON.TITLE', seoDescription: 'SEO.JSON.DESCRIPTION' },
    loadComponent: () =>
      import('./features/json-formatter/json-formatter-page.component').then(
        (component) => component.JsonFormatterPageComponent,
      ),
  },
  {
    path: 'design-system',
    canMatch: [() => isDevMode()],
    data: {
      seoTitle: 'SEO.DESIGN_SYSTEM.TITLE',
      seoDescription: 'SEO.DESIGN_SYSTEM.DESCRIPTION',
    },
    loadComponent: () =>
      import('./features/design-system/design-system-page.component').then(
        (component) => component.DesignSystemPageComponent,
      ),
  },
  {
    path: 'privacy',
    data: {
      seoTitle: 'SEO.PRIVACY.TITLE',
      seoDescription: 'SEO.PRIVACY.DESCRIPTION',
      policy: 'privacy',
    },
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
  },
  {
    path: 'terms',
    data: {
      seoTitle: 'SEO.TERMS.TITLE',
      seoDescription: 'SEO.TERMS.DESCRIPTION',
      policy: 'terms',
    },
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
  },
  {
    path: 'contact',
    data: {
      seoTitle: 'SEO.CONTACT.TITLE',
      seoDescription: 'SEO.CONTACT.DESCRIPTION',
      policy: 'contact',
    },
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
  },
  {
    path: '**',
    data: { seoTitle: 'SEO.NOT_FOUND.TITLE', seoDescription: 'SEO.NOT_FOUND.DESCRIPTION' },
    loadComponent: () =>
      import('./features/not-found/not-found-page.component').then(
        (component) => component.NotFoundPageComponent,
      ),
  },
];
