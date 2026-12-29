# Changelog

All notable changes to `runbook-skills` are documented in this file.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Bilingual (English and Indonesian) static learning dashboard (`index.html`, `assets/styles.css`, `assets/content.js`, `assets/app.js`) with five interactive modules: Repository Layout, Project Planning, Requirements, GitHub Deployment, and Agentic Management.
- Standalone Skills Gallery with local search, task filtering (`build` / `review`), and per-skill installation instructions (`npx skills add` and Git sparse-checkout).
- Smart search dialog (`Ctrl/Cmd+K`) supporting partial words, typo tolerance, keyboard navigation, result previews, and removable recent destinations.
- Active design skills under `skills/design/`: `orrerykit-ui-design` and `do-and-dos-desain`.
- Local SVG brand assets (`assets/logo.svg`, `assets/favicon.svg`, `assets/art.svg`).
- Automated dashboard contract tests (`scripts/dashboard.test.mjs`) and GitHub Pages deployment workflow (`.github/workflows/deploy-pages.yml`).
- Repository documentation (`.agents/` and `docs/`).

### Changed
- Redesigned the dashboard into a compact, minimal layout with a floating desktop rail, mobile bottom dock, light/dark theme toggle, and reduced-motion support.
- Moved legacy module HTML files into `pages/` as compatibility redirects to hash routes.
- Aligned `scripts/validate-skills.mjs` with the Agent Skills specification and ignored `archive/` and `.vscode/`.
- Updated `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, and `ATTRIBUTION.md` to reflect the current two-skill catalog and five-module curriculum.

### Removed
- Archived six legacy v1.0 skills (`software-architecture-lead`, `fullstack-web-playbook`, `fresh-context-recovery`, `delegation-scope-gate`, `design-architect`, `ui-motion-craft`) into the git-ignored local `archive/` directory.

## [1.0.0] - 2026-11-23

### Added
- Initial open-source release with 4 modular skills (`software-architecture-lead`, `fullstack-web-playbook`, `design-architect`, `ui-motion-craft`).
- Base repository files (`README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `LICENSE`).
