# Project Progress & Roadmap (`docs/progress.md`)

Tracks milestones, completed slices, and remaining release steps for `runbook-skills`.

## Current Status

### Five lessons and a standalone gallery · 2026-12-29

- Combine instructions with file layout and comparisons with planning. Preserve all legacy hashes, merge progress once and keep gallery actions independent of completion. Cover architecture, orchestration, memory and optional visual inputs in EN and ID.
- Test a separate gallery with query, filter, no-result recovery, selected installation and return state. Keep the Home preview bounded and link the public site in README.
- Verify the adaptive matrix with ten stable records, status, priority and expandable details. Check icon-only copy, solid navigation, Home spacing, keyboard, theme and language at phone, tablet and desktop widths.

**Verification** — The initial tests failed for the seven-item path, legacy progress and missing gallery filter. The final Node run passed 17 tests with one symlink skip. Both skill packages passed validation. Chrome emulation exercised 14 widths from 320 to 1920 px across both themes and languages with reduced motion. No horizontal page overflow was detected. With normal motion, checked the independent gallery, filtered return state, all four management topics, icon-only copy controls, bookmarks, 20% completion and all seven legacy URLs. The requirements view kept counts of 10, 4, 8 and 10 on desktop and phones. Ten in-memory entries produced two Home previews, ten results and the correct tenth command. At 1334 × 975, Home left 18 px below the previews. The 320 px hero now separates its actions from the illustration.

Physical phones and other browser engines remain untested. The README links to the requested GitHub Pages address. No push or deployment was performed.

## Earlier iterations

### Mobile dock refinement · 2026-12-29

Check for three centered destinations at 860 px and below, at least 14 px inside the right edge of the header, and no overlap at 320 px. Above 860 px both external links remain visible. Use one continuous silhouette for the desktop rail and inspect its edge in both palettes.

### Search and navigation acceptance · 2026-12-29

- Rank exact names before prefixes and typo matches. Test word order, swaps, short words, corrections, highlighting, keyboard preview, removable local history, no results, immediate Enter and reopening.
- Check the curved rail, bottom-left external links, header spacing and language transitions with reduced motion and normal motion. Preserve route, focus, choices and progress.
- Simulate ten skills without publishing fixtures. Bound Home and keep one installation example in the README and one selected package in the lesson. Verify phone through wide desktop in both languages and themes.

**Verification** — Chrome desktop emulation passed the ten-view layout sweep at 14 widths from 320 to 1920 px with EN/light and ID/dark alternation and reduced motion. The dock showed three centered destinations through 860 px, with 14–18 px of horizontal space in the header. Desktop showed five links. Reviewed the continuous desktop contour in both palettes. Normal-motion checks exercised search, locale changes, progress, bookmarks, all seven legacy links and the requirements matrix. Ten in-memory packages produced two Home previews and one installation command. The selected package survived a locale change.

The search checks covered immediate Enter, typo correction, arrow wrap, focus return, no results, invalid history data, recent deletion and the three-path limit. The Node suite reported 15 passes and one symlink skip. Both package checks passed. Physical phones, other browser engines and GitHub rendering remain unverified.

### Navigation and lesson presentation · 2026-12-29

- Use a shared Runbook mark, localized titles, taller header, floating navigation and separate repository and store links. Remove the footer. Keep destinations reachable on phones.
- Search expands on hover. On activation or Ctrl/Cmd+K focus a blurred modal with debounced, keyboard-selectable suggestions. Clear pending work on close. Keep the shortcut out of the interface.
- Keep all seven lesson routes and their bilingual examples. Use a directory, instruction comparison, planning path, concept switcher, skill workbench, applicability table and release sequence. Keep all ten rows in order and visibly distinguish the 10/4/8/10 active rows for All/MVP/Production/Team.
- Check the main routes, themes, focus, labels, keyboard and pointer input in Chrome. Run the Node suite, skill validator and diff review. No installation, publishing or changes to reusable skill behavior.

**Local verification** — Chrome tested all ten views across 14 widths from 320 to 1920 px with both languages and palettes. No page overflow was detected. The table retained ten rows and counts of 10/4/8/10. Search expanded to 190 px, ranked exact filenames, handled empty results and accepted arrow keys and immediate Enter. A populated search initially consumed Escape. Explicit dismissal now returns focus to its trigger. Browser tests also exercised the file picker, concept selector, skill deep link and release accordion. Physical phones and other browser engines remain untested.

Node 26 ran `node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs` with 13 passes and the symlink test skipped. `node scripts/validate-skills.mjs` passed for both packages.

### Main dashboard integration · 2026-12-29

- Preserve seven bilingual lessons, legacy URLs, explorer node links and prior theme and language settings. Show only repository skills. Page visits do not count as completions.
- Use the full 1920 workspace with 16 px body, compact cards, a dotted background and skill shortcuts. Use a single column on phones.
- On first paint keep content visible. Keep the header stable while incoming and outgoing pages exchange positions. Restore focus and history scroll. Move the active indicator to its new label. Tilt inner layers only. Animate search open and close.
- Reveal light or dark around the control without interpolating through low contrast. The final click wins. Reduced motion skips travel and scroll effects.
- Verify with Node dashboard and validator tests and local Chrome for both languages, history, keyboard, mobile, scroll reversal, interruption and empty states. No deployment.

The integrated dashboard replaces the separate prototype. Initial tests found a skipped theme capture and a collapsed comparison after bookmarking. Both passed after cancellation handling and disclosure restoration. Chrome headless tested 13 widths from 320 through 1920, EN and ID, light and dark, reduced motion, all seven legacy links, resume, malformed progress, history return and rapid input. Physical phone testing remains unverified.

Node 26 ran `node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs` with 12 passes, no failures and one skip for symlinks. `node scripts/validate-skills.mjs` passed for both packages. The dashboard has no build or backend load gate. No installation, push or deployment.

- **Phase**: Integrated bilingual dashboard
- **Active Skill Count**: 2 under `skills/design/`
- **Archived Skills**: `6` (stored locally in git-ignored `archive/skills/`)
- **Remote**: `origin` configured to `https://github.com/naufallariff/runbook-skills.git`

## Milestones

| Milestone | Scope | Status |
|---|---|---|
| M1 — Skill Cleanup | Archive 6 legacy skills, ignore `archive/`, install `orrerykit-ui-design` | Done |
| M2 — Agentic Repo Layout | Update `AGENTS.md`, add `.agents/rules.md`, `.agents/workflow.md`, `docs/*` | Done |
| M3 — Brand & Repo Docs | Create SVG logo/favicon, refresh `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `ATTRIBUTION.md` | Done |
| M4 — Learning Platform | Build the illustrated bilingual dashboard with interactive repo explorer and examples | Done |
| M5 — GitHub Pages Deploy | Add `deploy-pages.yml` workflow, configure `origin` remote, prepare push checklist | Done |

## Next Actions (Release Checklist)

- [ ] Review `git status` and diff to ensure `archive/` stays untracked and no secrets exist.
- [x] Run `node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs` and `node scripts/validate-skills.mjs` in a Node.js 22+ environment.
- [ ] Push `main` branch to `origin` (`https://github.com/naufallariff/runbook-skills`).
- [ ] Enable GitHub Pages (Source: **GitHub Actions**) in repository Settings -> Pages.
