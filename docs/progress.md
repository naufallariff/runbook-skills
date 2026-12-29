# Project Progress

Current status, completed milestones, and verified checks for `runbook-skills`.

## Current Status

- **Live Site**: Published at `https://naufallariff.github.io/runbook-skills/` via GitHub Actions.
- **Active Skills**: 2 design skills in `skills/design/` (`orrerykit-ui-design` and `do-and-dos-desain`).
- **Archived Skills**: 6 legacy v1.0 skills stored locally in git-ignored `archive/skills/`.
- **Curriculum**: 5 bilingual (EN/ID) modules plus a standalone Skills Gallery.

## Milestones

| Milestone | Summary | Status |
| --- | --- | --- |
| M1 — Skill Cleanup | Archived 6 legacy skills; kept `orrerykit-ui-design` and `do-and-dos-desain` active | Done |
| M2 — Repo Structure | Standardized `AGENTS.md`, `.agents/`, `docs/`, and `pages/` compatibility redirects | Done |
| M3 — Learning Dashboard | Built minimal bilingual dashboard with search, bookmarks, explicit progress, and gallery | Done |
| M4 — CI & Deployment | Added skill validation CI and automated GitHub Pages deployment | Done |
| M5 — CLI Distribution | Verified `npx skills add naufallariff/runbook-skills` installs both active skills | Done |

## Verification Summary

- **Automated Tests**: `node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs` and `node scripts/validate-skills.mjs` pass for both active skills (symlink test skipped on Windows).
- **Responsive & UX**: Tested across 320 px to 1920 px viewports in Chrome emulation (EN/ID, light/dark, reduced motion) with no horizontal overflow.
- **Skill Installation**: Verified end-to-end with `npx skills add` in a clean local test directory; both `SKILL.md` files and all supporting references/scripts/templates downloaded intact.

## Remaining / Optional Notes

- Testing on physical mobile devices and non-Chromium browsers has not been performed yet.
- Future skills added under `skills/design/` should be registered in `assets/content.js` in both `en` and `id` and verified with the validator before pushing.
