# Product Requirements Document (PRD)

## 1. Purpose

`runbook-skills` is a practical reference repository and static learning site that helps developers structure a codebase, plan a project, and manage reusable skills for AI coding agents.

## 2. Target Users

- Developers starting out with AI coding agents (Codex, Claude Code, Cursor, Antigravity, and similar tools).
- Builders setting up a new web or app repository who want a clear folder layout and planning sequence before writing code.
- Teams standardizing `AGENTS.md`, `.agents/` rules, `docs/` planning files, and reusable `skills/`.

## 3. Curriculum Scope

The dashboard teaches five core modules:

1. **Repository Layout**: Explore a clean repo tree and compare `AGENTS.md` with host-specific instruction files.
2. **Project Planning**: Follow a practical document sequence and understand overlapping planning concepts.
3. **Requirements Matrix**: See which documents matter at each project stage (`All`, `MVP`, `Production`, `Team`).
4. **GitHub Deployment**: Step-by-step static publishing workflow using GitHub Actions and GitHub Pages.
5. **Agentic Management**: Folder architecture, orchestrator/worker delegation, context vs. persistent memory, and optional visual-input concepts.

## 4. Functional Requirements

- **Bilingual experience**: Default to English (`en`) with a complete Indonesian (`id`) toggle that preserves the user's current view and selection.
- **Zero-dependency static site**: Pure HTML, CSS, and vanilla JavaScript that works offline from a local checkout and deploys cleanly to GitHub Pages.
- **Learning controls**: Bookmarks, explicit lesson completion (never auto-completed on page visit), resume next unfinished lesson, copyable commands, and light/dark themes.
- **Search**: Fast local search across modules, repository files, skills, and actions, with typo tolerance and full keyboard navigation.
- **Independent Skills Gallery**: Browse, search, and filter repository skills by task (`build` / `review`), view per-skill installation instructions, and keep gallery browsing separate from lesson progress.

## 5. Out of Scope

- Backend servers, databases, or user accounts.
- Frontend frameworks or build pipelines required to run the site.
- Vendor lock-in to a single AI editor or promotional filler content.
