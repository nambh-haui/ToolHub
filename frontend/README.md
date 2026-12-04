# ToolHub

ToolHub is a Vietnamese-first collection of small online tools. The MVP uses one
Angular application, keeps tool logic in the browser, and does not require a
backend.

## Requirements

- Node.js `22.23.5` (see `.nvmrc`; Angular 21 requires Node `22.12` or newer).
- npm `11.6.4`.

## Getting started

```powershell
fnm use
npm ci
npm start
```

Open `http://localhost:4200`. The design system showroom is at
`http://localhost:4200/design-system` in development mode.

## Commands

```powershell
npm start
npm run build
npm test
npm run lint
npm run lint:styles
npm run format:check
```

## Project structure

```text
src/app/
  core/                   App-wide preferences and lightweight state
  features/               Lazy-loaded pages and tool features
  layout/                 Header and footer only
  shared/design-system/   th-* components and design tokens
src/styles.scss           Semantic CSS tokens, themes, and global typography
```

New tool features belong in `features/`; reusable visual components belong in
`shared/design-system/`. Features do not depend on other features. Tool input
must not be sent to analytics or logged.

## Current scope

- Responsive landing page with category filters and live search.
- Light, dark, and system theme preference.
- Development-only design system showroom.
- JSON Formatter with format, minify, validation, indentation, and copy.
- The other P0/P1 tools are listed as “in development”; they are not presented
  as working features yet.

## Design and architecture decisions

- Angular 21 standalone components, strict TypeScript/templates, signals, and
  lazy routes.
- Semantic `--th-*` tokens are the only source for colors, spacing, typography,
  radii, focus, and elevation.
- Inter is bundled locally; Lucide is wrapped by the `th-icon` component.
- Theme preference is the only value persisted in local storage.
- Tool computations run in the browser. No API, account, analytics, or ads are
  included in this initial foundation.
