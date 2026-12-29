<p align="center">
  <img src="assets/logo.svg" alt="Runbook Skills" width="760">
</p>

<p align="center">
  <strong>Build your first AI-ready repository.</strong><br>
  Five interactive lessons in English and Bahasa Indonesia. Learn how to guide a coding agent, plan a project and reuse skills across projects.
</p>

<p align="center">
  <a href="https://naufallariff.github.io/runbook-skills/index.html">Start learning</a> ·
  <a href="https://naufallariff.github.io/runbook-skills/index.html#skills">Browse skills</a> ·
  <a href="#install-a-skill">Install a skill</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

## Open the dashboard

[Visit Runbook Skills](https://naufallariff.github.io/runbook-skills/index.html) or open [index.html](index.html) from a local checkout. The lessons run offline without a build step.

- **Home** resumes your next unfinished lesson. Mark lessons complete when you’re ready.
- **Modules** takes you from repository layout and project planning through requirements, GitHub deployment and [agentic management](https://naufallariff.github.io/runbook-skills/index.html#agentic). Learn when to delegate, how context and memory differ and how a model interprets visual input.
- **Saved** keeps your bookmarked lessons together. On phones, the bottom bar contains just Home, Modules and Saved.

Try searching for `agnets.md` or `plan proj`. Use the arrow keys to preview results on a wide screen and Enter to open one. Select the × beside a recent destination to forget it. Progress, preferences and up to three recent destinations stay in your browser when storage is available.

## Install a skill

Choose a folder in the [design catalog](skills/design/). Its name is the skill identifier. Replace `orrerykit-ui-design` below with your choice, then run the command in your target project with Node.js 22 or later.

```sh
npx skills add naufallariff/runbook-skills --skill orrerykit-ui-design
```

For a ready-to-copy command, [open the skill gallery](https://naufallariff.github.io/runbook-skills/index.html#skills), search or filter by task and select a skill. The detail page includes use cases, source files and Git download steps.

<details>
<summary>Download with Git or copy a local skill</summary>

Set `skill` once in a POSIX shell to download a folder with its references.

```sh
skill=orrerykit-ui-design
git clone --filter=blob:none --sparse https://github.com/naufallariff/runbook-skills.git
cd runbook-skills
git sparse-checkout set "skills/design/$skill"
```

From an existing checkout, copy the entire skill folder into your project's host directory. Keep `SKILL.md` and its relative references together.

- [Codex](https://developers.openai.com/codex/skills/) uses `.agents/skills/`
- [Claude Code](https://code.claude.com/docs/en/skills) uses `.claude/skills/`
- [Cursor](https://cursor.com/docs/skills) uses `.cursor/skills/`

</details>

## Work on Runbook

The [curriculum](assets/content.js), [interactions](assets/app.js) and [styles](assets/styles.css) live alongside the local illustrations. The [contribution guide](CONTRIBUTING.md) explains how to register a skill in both languages. Run the checks with Node.js 22 or later.

```sh
node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs
node scripts/validate-skills.mjs
```

For an HTTP preview, run `python -m http.server 8080` and open the local address shown by Python. The [Pages workflow](.github/workflows/deploy-pages.yml) handles publishing when GitHub Actions is enabled as the Pages source.

[Agent guide](AGENTS.md) · [Changelog](CHANGELOG.md) · [Credits](ATTRIBUTION.md) · [MIT license](LICENSE) · [Creator store](https://agensi.io/creators/naufalarif)
