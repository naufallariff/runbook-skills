# Contributing to runbook-skills

Contributions that improve the Agentic AI planning curriculum, repository conventions, or modular skills are welcome. Keep pull requests focused, verifiable, and free of promotional filler.

## Getting Started

1. Read [AGENTS.md](AGENTS.md), [.agents/rules.md](.agents/rules.md), and [.agents/workflow.md](.agents/workflow.md).
2. Fork the repository and create a focused branch from `main`.
3. If editing the learning platform (`index.html`, `assets/*`), maintain strict parity between **English (`en`)** and **Indonesian (`id`)** in `assets/content.js` and follow the visual and motion standards in [docs/design.md](docs/design.md).
4. If adding or updating a skill, place it under `skills/<domain>/<slug>/` with a valid `SKILL.md` and relative internal links.
5. Update [CHANGELOG.md](CHANGELOG.md) (under `Unreleased`), [docs/progress.md](docs/progress.md), and [ATTRIBUTION.md](ATTRIBUTION.md) when applicable.

## Validation

Run the dependency-free checks with Node.js 22 or newer before opening a pull request:

```sh
node --test scripts/validate-skills.test.mjs
node scripts/validate-skills.mjs
```

Also verify the static learning platform locally across desktop (`1440px`), tablet (`900px`), and mobile (`375px`) viewports in both `EN` and `ID` modes, with and without `prefers-reduced-motion`.

## Commit & PR Hygiene

- Use concise Conventional Commits (e.g., `docs(platform): clarify PRD vs Plan distinction`, `fix(design): refine sidebar scroll-spy offset`).
- Never commit secrets, tokens, personal local paths, or files from `archive/`.
- Submit your PR using [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) with clear verification evidence.
