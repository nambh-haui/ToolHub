import { isDevMode } from '@angular/core';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'ToolHub — Công cụ trực tuyến miễn phí',
    loadComponent: () =>
      import('./features/home/home-page.component').then(
        (component) => component.HomePageComponent,
      ),
  },
  {
    path: 'tools/json-formatter',
    title: 'JSON Formatter — ToolHub',
    loadComponent: () =>
      import('./features/json-formatter/json-formatter-page.component').then(
        (component) => component.JsonFormatterPageComponent,
      ),
  },
  {
    path: 'design-system',
    canMatch: [() => isDevMode()],
    title: 'Design System — ToolHub',
    loadComponent: () =>
      import('./features/design-system/design-system-page.component').then(
        (component) => component.DesignSystemPageComponent,
      ),
  },
  {
    path: 'privacy',
    title: 'Quyền riêng tư — ToolHub',
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
    data: { policy: 'privacy' },
  },
  {
    path: 'terms',
    title: 'Điều khoản sử dụng — ToolHub',
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
    data: { policy: 'terms' },
  },
  {
    path: 'contact',
    title: 'Liên hệ — ToolHub',
    loadComponent: () =>
      import('./features/policies/policy-page.component').then(
        (component) => component.PolicyPageComponent,
      ),
    data: { policy: 'contact' },
  },
  {
    path: '**',
    title: 'Không tìm thấy trang — ToolHub',
    loadComponent: () =>
      import('./features/not-found/not-found-page.component').then(
        (component) => component.NotFoundPageComponent,
      ),
  },
];
