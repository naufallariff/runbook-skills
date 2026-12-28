<p align="center">
  <img src="assets/logo.svg" alt="Runbook Skills" width="240" />
</p>

<h1 align="center">Runbook Skills</h1>

<p align="center">
  <strong>Agentic AI Repository Architecture, Initial Planning Playbook, and Modular UI Design Skill.</strong><br/>
  A concise, structured reference repository and bilingual (EN / ID) static learning platform for planning web and app projects with AI coding agents.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-1d1d1f?style=flat-square" alt="License: MIT" /></a>
  <a href="#active-skill"><img src="https://img.shields.io/badge/Active_Skill-1-0071e3?style=flat-square" alt="Active Skill: 1" /></a>
  <a href="https://agensi.io/creators/naufalarif"><img src="https://img.shields.io/badge/Skills_Store-Agensi.io-ff375f?style=flat-square" alt="Skills Catalog on Agensi.io" /></a>
  <a href="https://github.com/naufallariff/runbook-skills/actions/workflows/validate-skills.yml"><img src="https://img.shields.io/github/actions/workflow/status/naufallariff/runbook-skills/validate-skills.yml?branch=main&label=CI&style=flat-square" alt="CI" /></a>
  <a href="https://agentskills.io/specification"><img src="https://img.shields.io/badge/Standard-Agent_Skills-6e6e73?style=flat-square" alt="Agent Skills Standard" /></a>
</p>

---

## Overview

`runbook-skills` combines two practical resources in one clean repository:

1. **Interactive Learning Platform (`index.html`)** — A zero-dependency, Apple-inspired documentation site in **English** and **Bahasa Indonesia** explaining how to structure a repository and plan an application before writing code in the Agentic AI era (`AGENTS.md`, `CLAUDE.md`, `PRD`, `DESIGN.md`, `Spec`, `Rules / Constitution`, `Workflow`, `Progress / Roadmap / Tasks`, and `Skills`).
2. **Modular Design Skill (`skills/design/orrerykit-ui-design/`)** — A self-contained, reusable UI design skill package with rules, references, scripts, and motion templates.

---

## Repository Structure

```text
runbook-skills/
├── AGENTS.md                         # Root entrypoint read by AI coding agents
├── README.md                         # Public repository overview (this file)
├── index.html                        # Bilingual (EN / ID) static learning platform
├── assets/
│   ├── logo.svg                      # Brand wordmark
│   ├── favicon.svg                   # Square brand icon
│   ├── styles.css                    # Apple-style design tokens, layout, and motion
│   ├── content.js                    # Structured EN & ID curriculum and examples
│   └── app.js                        # Interactive explorer, tabs, filters, and i18n
├── .agents/
│   ├── context.md                    # Short workspace bootstrap context
│   ├── rules.md                      # Non-negotiable agent rules (constitution)
│   └── workflow.md                   # Execution and verification loop
├── docs/
│   ├── prd.md                        # Product scope, target audience, and non-goals
│   ├── design.md                     # Visual tokens, typography, layout, and motion
│   ├── spec.md                       # Technical contract and module architecture
│   └── progress.md                   # Milestones, current status, and release checklist
├── skills/
│   └── design/
│       └── orrerykit-ui-design/      # Active reusable UI design skill
├── scripts/
│   ├── validate-skills.mjs           # Dependency-free repository & skill validator
│   └── validate-skills.test.mjs      # Validator test suite
├── .github/workflows/
│   ├── validate-skills.yml           # CI validation workflow
│   └── deploy-pages.yml              # GitHub Pages deployment workflow
└── archive/                          # Local-only archive (git-ignored)
```

---

## Active Skill

| Domain | Skill | Purpose |
|---|---|---|
| **design** | [`orrerykit-ui-design`](skills/design/orrerykit-ui-design/SKILL.md) | Design and build distinctive websites, landing pages, shops, dashboards, and interactive products with structured discovery, art direction, responsive composition, and motion choreography. |

> Legacy skills from v1.0 are preserved locally inside `archive/` and excluded from version control via `.gitignore`.

### Premium & Complete Skills Catalog

Looking for additional production-ready AI skills and workflows? Browse the full commercial catalog on Agensi.io:

- **Creator Storefront**: [https://agensi.io/creators/naufalarif](https://agensi.io/creators/naufalarif)

### Install the Skill

Using the third-party [Skills CLI](https://github.com/vercel-labs/skills) (Node.js 22+):

```sh
npx skills add naufallariff/runbook-skills --skill orrerykit-ui-design
```

Or copy the complete directory manually into your target project:

```powershell
New-Item -ItemType Directory -Force .agents/skills | Out-Null
Copy-Item -Recurse ../runbook-skills/skills/design/orrerykit-ui-design .agents/skills/
```

| Host | Project Destination |
|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/orrerykit-ui-design/` |
| [Codex CLI](https://developers.openai.com/codex/skills/) | `.agents/skills/orrerykit-ui-design/` |
| [Cursor](https://cursor.com/docs/skills) | `.cursor/skills/orrerykit-ui-design/` |

---

## Learning Platform Preview & GitHub Pages Deploy

### Local Preview

Open `index.html` directly in any modern browser, or serve locally:

```sh
npx serve .
# or with Python
python -m http.server 8080
```

### Deploy to GitHub Pages

This repository is pre-configured with [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

1. Push your `main` branch to GitHub:
   ```sh
   git add .
   git commit -m "feat: restructure repo and add bilingual agentic planning platform"
   git push -u origin main
   ```
2. Open **Repository Settings → Pages** on GitHub.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically deploys the learning platform to:
   `https://naufallariff.github.io/runbook-skills/`

---

## Validation & Contributing

Run the dependency-free checks with Node.js 22+:

```sh
node --test scripts/validate-skills.test.mjs
node scripts/validate-skills.mjs
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [CHANGELOG.md](CHANGELOG.md), and [ATTRIBUTION.md](ATTRIBUTION.md) for guidelines, release history, and source references.

## License

MIT License — see [LICENSE](LICENSE).
