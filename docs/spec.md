# Technical Specification

## 1. Architecture

`runbook-skills` serves two roles in one static repository:
1. **Skill Catalog**: Portable Agent Skills under `skills/design/<slug>/`, installable via `npx skills add` or Git sparse-checkout.
2. **Learning Platform**: A dependency-free static web app at the repository root (`index.html` + `assets/`) for local viewing and GitHub Pages.

## 2. File Structure

```text
runbook-skills/
├── index.html                    # Main semantic HTML5 shell
├── pages/                        # Legacy HTML redirects to hash routes
├── assets/
│   ├── art.svg                   # Shared SVG illustrations
│   ├── logo.svg                  # Full wordmark (used in README)
│   ├── favicon.svg               # Book icon (header and browser tab)
│   ├── styles.css                # Tokens, layout, responsive rules, motion
│   ├── content.js                # EN & ID curriculum, tree data, skill catalog
│   └── app.js                    # Routing, search, state, and UI renderer
├── skills/
│   └── design/
│       ├── orrerykit-ui-design/  # UI design & build skill
│       └── do-and-dos-desain/    # UI/UX design rules skill
├── scripts/
│   ├── dashboard.test.mjs        # Dashboard contract tests
│   ├── validate-skills.mjs       # Repository and SKILL.md validator
│   └── validate-skills.test.mjs  # Validator unit tests
└── .github/workflows/
    ├── validate-skills.yml       # CI validation on push and PR
    └── deploy-pages.yml          # GitHub Pages deployment workflow
```

## 3. State & Persistence

- **Language (`runbook-lang`)**: `'en'` (default) or `'id'`.
- **Theme (`runbook-theme`)**: `'light'` or `'dark'`, falling back to system `prefers-color-scheme`.
- **Learning Progress (`runbook-learning-v1`)**: Stores saved lessons, completed lessons, and last visited lesson. Legacy routes (`entrypoints` → `explorer`, `overlaps` → `planning`, old `skills` → `agentic`) are normalized safely; invalid data is ignored.
- **Recent Search (`runbook-recent-v1`)**: Stores up to 3 unique valid destinations; stale entries are dropped on read.

## 4. Core Behaviors

- **Routing**: Hash-based navigation (`#explorer`, `#planning`, `#matrix`, `#deploy`, `#agentic`, `#skills`, `#skills/<slug>`). Legacy `pages/*.html` files redirect to their matching hash route.
- **Search (`Ctrl/Cmd+K`)**: Debounced (160 ms), multi-word prefix and typo-tolerant matching, keyboard navigation (`ArrowUp/Down`, `Enter`, `Escape`, `Delete`), and wide-screen result previews.
- **Progress**: Only explicit user completion updates the progress percentage; Undo reverses it; Resume opens the next unfinished module.
- **Requirements Matrix**: One dataset of 10 documents drives both the wide table and compact disclosure list via CSS container queries. Stages highlight active counts (`All`: 10, `MVP`: 4, `Production`: 8, `Team`: 10) without hiding rows.
- **Skills Gallery**: Renders only skills registered in `assets/content.js` matching `skills/design/`. Home previews up to 2 skills; `#skills/<slug>` shows copyable `npx skills add` and Git sparse-checkout commands.

## 5. Deployment & CI

- **Repository**: `https://github.com/naufallariff/runbook-skills` (`main` branch).
- **CI**: `validate-skills.yml` validates all `SKILL.md` frontmatter, headings, and basic security hygiene.
- **Pages**: `deploy-pages.yml` stages `index.html`, `pages/`, `assets/`, `docs/`, `README.md`, and `AGENTS.md` into `_site/` and publishes to GitHub Pages.
