# Contributing to Runbook Skills

Contributions that improve the Agentic AI planning curriculum, repository conventions, or modular skills are welcome. Keep pull requests focused, verifiable, and free of promotional filler.

## Getting Started

1. Read [AGENTS.md](AGENTS.md), [.agents/rules.md](.agents/rules.md), and [.agents/workflow.md](.agents/workflow.md).
2. Fork the repository and create a focused branch from `main`.
3. If editing the learning platform (`index.html`, `assets/*`), maintain strict parity between **English (`en`)** and **Indonesian (`id`)** in `assets/content.js` and the labels in `assets/app.js` and follow the visual and motion standards in [docs/design.md](docs/design.md).
4. If adding or updating a skill, place it under `skills/<domain>/<slug>/` with a valid `SKILL.md` and relative internal links.
5. Update [CHANGELOG.md](CHANGELOG.md) (under `Unreleased`), [docs/progress.md](docs/progress.md), and [ATTRIBUTION.md](ATTRIBUTION.md) when applicable.

## Register a design skill

Add its `slug`, repository-relative `path`, task `topic` (`build` or `review`), localized `summary` and usage example in `use` to both `skillsGallery.items` arrays in [assets/content.js](assets/content.js). The folder name, slug and metadata name must agree. Search, Home and the standalone gallery share this catalog. Keep the README installation example generic.

Open `index.html#skills/<slug>` with the actual folder name. Verify the selected source path, both commands and the language switch. Try a typo in search and check that the intended package opens.

## Dashboard review

Keep the header, floating rail and mobile dock consistent. The smiling book in `assets/favicon.svg` also appears in the header. Match the wordmark in `assets/logo.svg` when changing it.

Choose the presentation that fits the task. Files need context, comparisons need parallel columns, and release commands need a clear sequence. Check that a reader can switch language, bookmark and return without losing the selected example. Check the five-module path independently from the gallery. Keep the ten requirement records visible when changing the project stage. Test the full table and both disclosure layouts.

## Validation

Run the dependency-free checks with Node.js 22 or newer before opening a pull request:

```sh
node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs
node scripts/validate-skills.mjs
```

Also verify the static learning platform locally across desktop (`1440px`, `1920px`), tablet (`900px`), and mobile (`375px`, `320px`) viewports in both `EN` and `ID` modes, with and without `prefers-reduced-motion`.

## Commit & PR Hygiene

- Use concise Conventional Commits (e.g., `docs(platform): clarify PRD vs Plan distinction`, `fix(design): align the active rail marker`).
- Never commit secrets, tokens, personal local paths, or files from `archive/`.
- Submit your PR using [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) with clear verification evidence.
