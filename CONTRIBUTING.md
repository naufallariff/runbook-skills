# Contributing to Runbook Skills

Contributions that improve the learning curriculum, repository conventions, or reusable skills are welcome. Keep pull requests focused, clear, and easy to verify.

## Before You Start

1. Read [AGENTS.md](AGENTS.md), [.agents/rules.md](.agents/rules.md), and [.agents/workflow.md](.agents/workflow.md).
2. Fork the repository and create a branch from `main`.
3. Keep English (`en`) and Indonesian (`id`) content aligned whenever you edit `assets/content.js` or UI labels in `assets/app.js`.
4. Follow the layout, color, and motion standards in [docs/design.md](docs/design.md).
5. Update [CHANGELOG.md](CHANGELOG.md), [docs/progress.md](docs/progress.md), or [ATTRIBUTION.md](ATTRIBUTION.md) if your change affects users or adds external references.

## Adding or Updating a Skill

1. Place the skill folder under `skills/<domain>/<slug>/` (for design skills: `skills/design/<slug>/`).
2. Include a valid `SKILL.md` with YAML frontmatter (`name` and `description`) matching the folder slug, and keep all internal links relative.
3. Register the skill in both `en` and `id` `skillsGallery.items` arrays in [assets/content.js](assets/content.js) with `slug`, `path`, `topic` (`build` or `review`), `summary`, and `use`.
4. Keep the installation command in [README.md](README.md) generic so it applies to the entire catalog.
5. Open `index.html#skills/<slug>` locally and confirm the description, source path, installation commands, search, and language toggle all work.

## Running Checks

Before opening a pull request, run the built-in checks with Node.js 22 or newer:

```sh
node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs
node scripts/validate-skills.mjs
```

Also preview `index.html` in a browser across desktop, tablet, and mobile widths in both `EN` and `ID` modes, with both light and dark themes.

## Pull Request Guidelines

- Use clear Conventional Commits (e.g., `docs: simplify contributing guide`, `fix(ui): align mobile dock spacing`).
- Never commit secrets, tokens, personal local paths, or files from `archive/`.
- Fill out [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) with a short summary and verification results.
