# Agent Workflow

Standard execution loop for planning, building, verifying, and shipping changes in `runbook-skills`.

## Phase 1 — Orient

1. Read `AGENTS.md` and `.agents/rules.md`.
2. Check `docs/progress.md` to confirm current milestones and active scope.
3. Read only the specific `docs/` file relevant to the task (`prd.md`, `design.md`, or `spec.md`).

## Phase 2 — Plan & Contract

1. State the exact files to create or modify before editing.
2. For UI or content changes, verify bilingual parity (EN + ID) and design token compliance against `docs/design.md`.
3. For skill or validator changes, confirm frontmatter and directory contracts in `docs/spec.md`.

## Phase 3 — Implement in Small Slices

1. Apply focused, atomic edits per concern (docs, assets, layout, interactivity, CI).
2. Keep HTML semantic, CSS token-driven, and JS modular without external runtime dependencies.
3. Update `docs/progress.md` and `CHANGELOG.md` whenever user-visible behavior changes.

## Phase 4 — Verify

1. Inspect `git -C runbook-skills status -s` and `git -C runbook-skills diff --stat`.
2. Run skill validation when Node.js 22+ is available:
   ```sh
   node --test scripts/validate-skills.test.mjs
   node scripts/validate-skills.mjs
   ```
3. Check the learning platform locally in a browser across desktop (`1440px`), tablet (`900px`), and mobile (`375px`), verifying both EN and ID modes and keyboard navigation.

## Phase 5 — Release & Deploy

1. Commit with Conventional Commits (`feat:`, `docs:`, `fix:`, `chore:`).
2. Push to `origin main` (`https://github.com/naufallariff/runbook-skills`).
3. GitHub Actions automatically runs validation and deploys the static learning platform to GitHub Pages via `.github/workflows/deploy-pages.yml`.
