# Agent Workflow

Standard loop for planning, implementing, verifying, and shipping changes in `runbook-skills`.

## 1. Orient

1. Read `AGENTS.md` and `.agents/rules.md`.
2. Check `docs/progress.md` to see the current status and active scope.
3. Read only the `docs/` file relevant to the task (`prd.md`, `design.md`, or `spec.md`).

## 2. Plan

1. Identify the exact files to create or edit before making changes.
2. For UI or copy changes, check bilingual parity (`en` + `id`) and `docs/design.md`.
3. For skill changes, confirm folder structure and frontmatter rules in `docs/spec.md`.

## 3. Implement

1. Make small, focused edits per concern (docs, assets, UI, or skills).
2. Keep HTML semantic, CSS token-based, and JavaScript dependency-free.
3. Update `docs/progress.md` and `CHANGELOG.md` when user-visible behavior changes.

## 4. Verify

1. Inspect `git status -s` and `git diff --stat` to confirm only intended files changed.
2. Run automated checks with Node.js 22+:
   ```sh
   node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs
   node scripts/validate-skills.mjs
   ```
3. Preview `index.html` across desktop, tablet, and mobile widths in both `EN` and `ID`, light and dark themes, and reduced-motion mode.
4. Confirm navigation, search, bookmarks, explicit progress tracking, legacy `pages/*.html` redirects, and skill installation commands work as expected.

## 5. Release (Only When Requested)

1. Commit changes with a clear Conventional Commit message (`feat:`, `docs:`, `fix:`, `chore:`).
2. Push to `origin main` (`https://github.com/naufallariff/runbook-skills`).
3. Confirm GitHub Actions runs skill validation and deploys the static site via `.github/workflows/deploy-pages.yml`.
