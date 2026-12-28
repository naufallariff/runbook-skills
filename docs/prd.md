# Product Requirements Document (PRD) — Runbook Skills

## 1. Objective

Provide a clear, practical reference repository and interactive documentation site that teaches engineers and builders how to structure a software repository and plan a web or mobile application in the Agentic AI era.

## 2. Target Audience

- Developers onboarding to AI-assisted software engineering (Codex, Claude Code, Cursor, Antigravity, and similar agent hosts).
- Builders starting a new web or app project who need an unambiguous folder layout and planning sequence before writing code.
- Teams standardizing `AGENTS.md`, planning docs (`docs/`), operational rules (`.agents/`), and reusable skills (`skills/`).

## 3. Core Learning Curriculum

The learning platform must explain, compare, and provide copy-ready examples for:

1. **Repository Structure in the Agentic AI Era**: Interactive directory explorer showing where each file belongs and why.
2. **Entrypoints (`AGENTS.md` vs `CLAUDE.md`)**: Why `AGENTS.md` lives at the root, how host-specific files like `CLAUDE.md` relate to it, and how to avoid instruction drift.
3. **Planning Documents (`PRD` vs `Plan`, `Spec`, `DESIGN.md`)**: Distinct responsibilities, standard file locations, and how they feed into agent execution.
4. **Governance & Execution (`Rules` vs `Constitution`, `Workflow`)**: How overlapping terms map to concrete files in `.agents/`.
5. **Tracking (`Progress` / `Roadmap` vs `Tasks`)**: How to keep execution state lightweight and verifiable without bloated ticket mirrors.
6. **Reusable Capabilities (`Skills`)**: What a skill actually is (not a disposable prompt, but a structured, triggerable procedure with constraints, references, scripts, and templates) and how `orrerykit-ui-design` demonstrates it.
7. **Requirement Matrix (Mandatory vs Recommended vs Optional)**: Clear guidance by project scale (Prototype, Production Solo, Team/Org).
8. **GitHub Deployment Guide**: Step-by-step instructions to connect, validate, and publish on GitHub Pages.

## 4. Functional Requirements

- **Bilingual (EN / ID)**: English as default language; instant toggle to formal, concise Indonesian without page reload.
- **Zero-dependency static web app**: Pure HTML, CSS, and vanilla JavaScript ready for local preview and GitHub Pages.
- **Apple-style documentation shell**: Frosted top navbar, persistent collapsible sidebar with scroll-spy, structured reading flow, interactive tree explorer, comparison matrix, copyable code examples, and keyboard navigation.
- **Active skill catalog**: Showcase the active skill `skills/design/orrerykit-ui-design/` cleanly while keeping retired skills in git-ignored `archive/`.

## 5. Non-Goals

- No backend server, authentication, or database.
- No framework build step required to read or deploy the documentation.
- No promotional copy, fake metrics, or vendor lock-in to a single AI IDE.
