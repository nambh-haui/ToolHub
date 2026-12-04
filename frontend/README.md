# ToolHub

ToolHub is a collection of small online tools. The MVP uses one Angular
application, keeps tool logic in the browser, and does not require a backend.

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

## Languages

The app uses `ngx-translate` with runtime dictionaries in
`public/assets/i18n/vi.json` and `public/assets/i18n/en.json`. Translation keys
use uppercase snake case (for example, `HOME.TITLE`). Vietnamese is the default;
the selected language is stored locally as `th.locale`.

## Project structure

```text
src/app/
  core/                   App-wide preferences, localization, and state
  features/               Lazy-loaded pages and tool features
  layout/                 Header and footer only
  shared/design-system/   th-* components and design tokens
src/styles.scss           Semantic CSS tokens, themes, and global typography
public/assets/i18n/       Vietnamese and English translation dictionaries
```

New tool features belong in `features/`; reusable visual components belong in
`shared/design-system/`. Features do not depend on other features. Tool input
must not be sent to analytics or logged.

## Current scope

- Responsive landing page with category filters and live search.
- Light, dark, and system theme preference.
- Vietnamese and English interface, including page metadata.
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
- Theme and language preferences are the only values persisted in local storage.
- Tool computations run in the browser. No API, account, analytics, or ads are
  included in this initial foundation.

## Advertising readiness

The current site is **not ready to run live ads**: advertising is not integrated,
there is no consent manager, and the privacy policy accurately says ads are not
currently used. The execution checklist defers ad activation until content and
policy requirements are met. When selected, the provider should be added behind
a shared `AdsPort` and app-shell slots so tool pages do not need provider code;
provider account IDs, slot IDs, consent, privacy wording, and layout-shift
testing still need to be completed before enabling it.
