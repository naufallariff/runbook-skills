# Project Progress & Roadmap (`docs/progress.md`)

Tracks milestones, completed slices, and remaining release steps for `runbook-skills`.

## Current Status

- **Phase**: Foundation Restructure & Bilingual Learning Platform v2.0
- **Active Skill Count**: `1` (`skills/design/orrerykit-ui-design`)
- **Archived Skills**: `6` (stored locally in git-ignored `archive/skills/`)
- **Remote**: `origin` configured to `https://github.com/naufallariff/runbook-skills.git`

## Milestones

| Milestone | Scope | Status |
|---|---|---|
| M1 — Skill Cleanup | Archive 6 legacy skills, ignore `archive/`, install `orrerykit-ui-design` | Done |
| M2 — Agentic Repo Layout | Update `AGENTS.md`, add `.agents/rules.md`, `.agents/workflow.md`, `docs/*` | Done |
| M3 — Brand & Repo Docs | Create SVG logo/favicon, refresh `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `ATTRIBUTION.md` | Done |
| M4 — Learning Platform | Build Apple-style EN/ID HTML/CSS/JS site with interactive repo explorer and examples | Done |
| M5 — GitHub Pages Deploy | Add `deploy-pages.yml` workflow, configure `origin` remote, prepare push checklist | Done |

## Next Actions (Release Checklist)

- [ ] Review `git status` and diff to ensure `archive/` stays untracked and no secrets exist.
- [ ] Run `node --test scripts/validate-skills.test.mjs` and `node scripts/validate-skills.mjs` in a Node.js 22+ environment.
- [ ] Push `main` branch to `origin` (`https://github.com/naufallariff/runbook-skills`).
- [ ] Enable GitHub Pages (Source: **GitHub Actions**) in repository Settings -> Pages.
