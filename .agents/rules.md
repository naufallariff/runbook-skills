# Agent Rules

Core constraints for any agent or contributor working in `runbook-skills`. Keep changes minimal, verifiable, and aligned with these rules.

## 1. Scope & Safety

- Work strictly inside `runbook-skills/`. Do not modify sibling or parent directories.
- Treat `archive/` as local-only storage. Never stage or force-add ignored files.
- Do not install packages, force-push, or deploy without explicit user authorization.
- Never commit `.env*`, API keys, tokens, personal local paths, or private endpoints.

## 2. Repository Structure

- Keep `AGENTS.md` at the root as the primary entrypoint.
- Store agent rules and workflows in `.agents/`.
- Store product, specification, design, and progress documents in `docs/`.
- Store reusable skills in `skills/<domain>/<slug>/` with valid YAML frontmatter and relative links.
- Keep the learning platform pure static HTML, CSS, and vanilla JavaScript with no build step.

## 3. Writing & Bilingual Parity

- Default public language is **English**, with a complete **Indonesian (`id`)** mirror in the dashboard (`assets/content.js` and `assets/app.js`).
- Use clear, direct, semi-formal or formal language. Avoid hype, filler, and vague claims.
- Distinguish clearly between required standards, recommended practices, and optional choices.

## 4. UI & Accessibility

- Follow the layout, palette, and motion contract defined in `docs/design.md`.
- Keep all controls usable by keyboard and touch (minimum 44 px targets, visible focus rings, no hover-only access).
- Avoid decorative badges, eyebrow kickers, card-inside-card nesting, and visible native scrollbars.
- Do not use `transition: all`, `100vw`, or unstyled native form controls.
- Keep every animation interruptible and respect `prefers-reduced-motion: reduce`.

## 5. Attribution

- Cite primary sources in `ATTRIBUTION.md` and preserve notices in `LICENSE`.
