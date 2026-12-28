# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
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
