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

- Follow the Apple-inspired documentation layout defined in `docs/design.md` and `skills/design/orrerykit-ui-design/rules/do-and-dos-desain.md`.
- No eyebrow kickers above headings, no decorative status pills on cards, no card-inside-card nesting, and no visible native scrollbars.
- Never use `transition: all`, `100vw`, or unstyled native `<select>` / checkbox controls.
- Every motion transition must be interruptible and respect `@media (prefers-reduced-motion: reduce)`.

## 5. Security & Provenance

- Exclude `.env*`, API keys, tokens, personal local paths, and private endpoints from all tracked files.
- Cite primary sources in `ATTRIBUTION.md` and preserve MIT license notices.
