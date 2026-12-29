# Agent Rules (Constitution)

Non-negotiable constraints for any agent or contributor editing `runbook-skills`. These rules act as the repository constitution: fast to scan, explicit, and enforceable.

## 1. Scope & Boundaries

- Operate strictly inside `runbook-skills/`. Never modify sibling repositories or parent directories.
- Treat `archive/` as local-only storage. Never force-add ignored files into Git.
- Never run automatic installs, force pushes, or live deployments without explicit user instruction.

## 2. File & Architecture Standards

- Keep `AGENTS.md` at the repository root so every agent host discovers it automatically.
- Place agent operational rules and workflows inside `.agents/`.
- Place product, design, technical specification, and progress documents inside `docs/`.
- Place reusable skills inside `skills/<domain>/<slug>/` with relative internal links intact.
- Keep the learning platform pure static HTML, CSS, and vanilla ES/JS without build-step lock-in so it deploys cleanly on GitHub Pages.

## 3. Writing & Bilingual Quality

- Default language for the public site and documentation is **English**; provide a complete **Indonesian (ID)** mirror in the learning platform.
- Tone must be formal, direct, concise, and free of filler, hype, or promotional clichés.
- Distinguish clearly between standard conventions, optional practices, and project-specific choices.

## 4. UI & Motion Discipline

- Follow the illustrated dashboard in `docs/design.md` and the interaction guidance in `skills/design/orrerykit-ui-design/rules/do-and-dos-desain.md`.
- Keep the floating navigation distinct from the header. Use the mobile dock for small screens. Keep search usable by touch and keyboard without hover.
- Use the book icon for the tab and header. Place GitHub and the shop at lower left on desktop only. Center the three mobile destinations. Keep Home previews bounded and render one selected skill guide.
- Keep recent search destinations local and removable. Preserve the selected lesson and examples across language changes.
- Preserve the different lesson layouts. Preserve all ten requirement records in the table and expandable layouts. Gallery search and installation are independent of the five lessons.
- No eyebrow kickers above headings, no decorative status pills on cards, no card-inside-card nesting, and no visible native scrollbars.
- Never use `transition: all`, `100vw`, or unstyled native `<select>` / checkbox controls.
- Every motion transition must be interruptible and respect `@media (prefers-reduced-motion: reduce)`.

## 5. Security & Provenance

- Exclude `.env*`, API keys, tokens, personal local paths, and private endpoints from all tracked files.
- Cite primary sources in `ATTRIBUTION.md` and preserve MIT license notices.
