# Technical Specification (`docs/spec.md`)

## 1. Architecture Overview

`runbook-skills` is a dual-purpose static repository:
1. **Skill Catalog**: Hosts portable Agent Skills under `skills/<domain>/<slug>/` (currently `skills/design/orrerykit-ui-design/`).
2. **Learning Platform**: A dependency-free static web application served directly from the repository root (`index.html` + `assets/`) for local viewing and GitHub Pages deployment.

## 2. File & Module Contract

```text
runbook-skills/
├── index.html                    # Semantic HTML5 shell (navbar, sidebar, content mounts)
├── assets/
│   ├── logo.svg                  # Primary Runbook brand mark (light/dark adaptive)
│   ├── favicon.svg               # Square favicon
│   ├── styles.css                # Design tokens, layout, responsive rules, motion
│   ├── content.js                # Structured EN & ID curriculum, tree data, code examples
│   └── app.js                    # State management, i18n renderer, scroll-spy, interactions
├── skills/
│   └── design/
│       └── orrerykit-ui-design/  # Active UI design skill package
├── scripts/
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
- Every curriculum section, table cell, interactive directory node, comparison item, and UI control label must exist in both `en` and `id` objects with identical keys.

## 4. Interactive Modules (`assets/app.js`)

1. **Bilingual Segmented Switch**: Updates `<html lang="en|id">`, re-renders text and interactive panels, preserves active section and selected file node.
2. **Interactive Repository Explorer**: Clickable folder/file tree mirroring a real Agentic AI project (`AGENTS.md`, `CLAUDE.md`, `.agents/rules.md`, `.agents/workflow.md`, `docs/prd.md`, `docs/design.md`, `docs/spec.md`, `docs/progress.md`, `skills/...`). Selecting any node displays its standard location, role, requirement tier, equivalent terms, and a copyable example snippet.
3. **Concept Overlap & Comparison Tabs**: Side-by-side structured comparison for frequently confused pairs (`AGENTS.md` vs `CLAUDE.md`, `PRD` vs `Plan`, `Rules` vs `Constitution`, `Progress / Roadmap` vs `Tasks`, `Skill` vs `Prompt`).
4. **Requirement Matrix Filter**: Interactive filter by project scale (`All`, `Prototype`, `Production`, `Team`) updating table emphasis smoothly.
5. **Copy-to-Clipboard**: Accessible button on every code specimen with `aria-live="polite"` feedback.
6. **Sidebar Scroll-Spy & Mobile Drawer**: `IntersectionObserver` highlights the active chapter; Escape key and backdrop click close the mobile drawer and restore focus.

## 5. Deployment Contract

- Remote: `https://github.com/naufallariff/runbook-skills.git` (branch `main`).
- GitHub Pages deploys via `.github/workflows/deploy-pages.yml` using official `actions/upload-pages-artifact` and `actions/deploy-pages`, publishing the static site while excluding `.git`, `archive/`, and internal CI files via clean staging.
