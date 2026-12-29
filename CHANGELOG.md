# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- A shared book icon, updated wordmark and localized tab titles identify Runbook Skills. The taller header keeps search and preferences together. A floating rail replaces the old menu and footer.
- Search supports word prefixes, typos, corrections, previews, keyboard navigation and three removable recent destinations. Input settles for 160 ms.
- Desktop navigation uses a continuous curved rail, moving selection dot and separate lower-left repository and shop links. Phones use a centered three-item dock and more space inside the header. Translated text animates in place.
- The README pairs a new wordmark with a single installation example. Home previews up to two skills and the independent gallery includes a local search, task filter and selected package instructions.
- Five modules keep legacy routes and introduce agentic management. The requirements table becomes a disclosure list when space is limited.
- The Home layout uses the available height. Navigation uses flat solid color and copy controls use accessible icons.

### Added
- The main dashboard supports saved modules, explicit completion, bilingual search and a repository-only skill list. The old lesson URLs still work.
- Compact full-width layouts, local illustrations, a sliding navigation indicator and interruptible theme and page changes respect reduced motion.
- Bilingual (English / Indonesian) static learning platform (`index.html`, `assets/styles.css`, `assets/content.js`, `assets/app.js`) covering Agentic AI repository structure, initial planning documents, requirement levels, and reusable skills.
- Brand SVG assets (`assets/logo.svg`, `assets/favicon.svg`).
- Agent operational files (`.agents/rules.md`, `.agents/workflow.md`) and structured project documentation (`docs/prd.md`, `docs/design.md`, `docs/spec.md`, `docs/progress.md`).
- Active design skill `skills/design/orrerykit-ui-design/` with rules, references, scripts, and motion templates.
- GitHub Pages deployment workflow (`.github/workflows/deploy-pages.yml`).

### Changed
- Restructured `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, and `ATTRIBUTION.md` to reflect the streamlined single-skill catalog and Agentic AI reference architecture.
- Updated `.gitignore` to ignore local `archive/` directory.

### Removed
- Moved six legacy v1.0 skills (`software-architecture-lead`, `fullstack-web-playbook`, `fresh-context-recovery`, `delegation-scope-gate`, `design-architect`, `ui-motion-craft`) out of the active `skills/` catalog into git-ignored local `archive/skills/`.

## [1.0.0] - 2026-11-23

### Added
- Initial open-source release of 4 modular skills (`software-architecture-lead`, `fullstack-web-playbook`, `design-architect`, `ui-motion-craft`).
- Repository documentation (`README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `LICENSE`).
