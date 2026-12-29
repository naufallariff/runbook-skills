# Technical Specification (`docs/spec.md`)

## 1. Architecture Overview

`runbook-skills` is a dual-purpose static repository:
1. **Skill Catalog**: Hosts portable Agent Skills under `skills/<domain>/<slug>/` (the dashboard uses `skills/design/`).
2. **Learning Platform**: A dependency-free static web application served directly from the repository root (`index.html` + `assets/`) for local viewing and GitHub Pages deployment.

## 2. File & Module Contract

```text
runbook-skills/
├── index.html                    # Semantic HTML5 shell (navbar, sidebar, content mounts)
├── pages/                        # Compatibility redirects to hash routes
├── assets/
│   ├── art.svg                   # Illustrations with fragment identifiers
│   ├── logo.svg                  # Runbook Skills wordmark
│   ├── favicon.svg               # Shared header icon and favicon
│   ├── styles.css                # Design tokens, layout, responsive rules, motion
│   ├── content.js                # Structured EN & ID curriculum, tree data, code examples
│   └── app.js                    # State management, i18n renderer, scroll-spy, interactions
├── skills/
│   └── design/
│       └── <slug>/               # SKILL.md with its supporting files
├── scripts/
│   ├── dashboard.test.mjs        # Dashboard contracts
│   ├── validate-skills.mjs       # Dependency-free repository & skill validator
│   └── validate-skills.test.mjs  # Unit tests for validator
└── .github/workflows/
    ├── validate-skills.yml       # CI validation on PR / push
    └── deploy-pages.yml          # GitHub Pages static deployment workflow
```

## 3. Data & i18n Contract (`assets/content.js`)

- Supported locales: `'en'` (default) and `'id'`.
- Locale persistence: `localStorage.getItem('runbook-lang')` with fallback to `'en'`.
- Theme persistence: `localStorage.getItem('runbook-theme')` with fallback to system `prefers-color-scheme`.
- `runbook-learning-v1` stores saved and completed lesson IDs and the last lesson. Map entrypoints to explorer and overlaps to planning. Fold duplicate IDs once. Old skill bookmarks and resume state lead to agentic management. Exclude legacy skill completion from the new material. Ignore unknown IDs. Storage failure leaves session state available.
- `runbook-recent-v1` holds up to three unique destination paths. Validate them against current entries on read. Discard stale paths and exclude raw queries and preference actions.
- Structured curriculum comes from `assets/content.js`. Interface labels use paired English and Indonesian strings in the renderer.

## 4. Interactive Modules (`assets/app.js`)

1. Hash routes replace the main view and retain the header. Legacy lesson URLs redirect to the same route, preserving explorer file selection. History returns to the saved scroll position and link.
2. Five lesson IDs drive titles, art, completion and navigation. `#entrypoints` and `#overlaps` are second views of `#explorer` and `#planning`. `#matrix`, `#deploy` and `#agentic` complete the path. Links to architecture, orchestration, memory and vision use `#agentic/<key>`.
3. Ctrl/Cmd+K toggles the search dialog. Debounce input by 160 ms. Match every token in any order, prioritize exact names and tolerate adjacent swaps. Allow zero edits below four characters, one at four to seven and two at eight or more. Show corrections and highlighted results. Arrows and Enter flush pending input. Escape dismisses and Delete removes a selected recent destination. Search includes modules, files, skills, pages and theme or language actions.
4. Only explicit completion changes the percentage. Undo reverses it. Resume wraps to the next unfinished lesson.
5. Use a browser view transition for theme changes where supported. Otherwise switch immediately.

6. The header and the rail are siblings. The two external links open in separate tabs on desktop. Hide them at 860 px and below. Register each design package in both `skillsGallery.items` arrays. Home previews the first two packages. `#skills` searches and filters the gallery independently. The `#skills/<slug>` route shows one installation panel with clipboard feedback and a manual selection fallback.
7. One data set feeds a wide table and a compact disclosure list. CSS container queries expose only one at a time. Table rows use `aria-disabled`. Both views include status labels, priority text and check or minus icons. Stages are `all`, `mvp`, `production` and `team`. Keep the heading and count in the current language. No stage selection removes rows.

## 5. Deployment Contract

- Remote: `https://github.com/naufallariff/runbook-skills.git` (branch `main`).
- GitHub Pages deploys via `.github/workflows/deploy-pages.yml` using official `actions/upload-pages-artifact` and `actions/deploy-pages`, publishing the static site while excluding `.git`, `archive/`, and internal CI files via clean staging.
