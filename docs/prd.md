# Product Requirements Document (PRD) — Runbook Skills

## 1. Objective

Provide a clear, practical reference repository and interactive documentation site that teaches engineers and builders how to structure a software repository and plan a web or mobile application in the Agentic AI era.

## 2. Target Audience

- Developers onboarding to AI-assisted software engineering (Codex, Claude Code, Cursor, Antigravity, and similar agent hosts).
- Builders starting a new web or app project who need an unambiguous folder layout and planning sequence before writing code.
- Teams standardizing `AGENTS.md`, planning docs (`docs/`), operational rules (`.agents/`), and reusable skills (`skills/`).

## 3. Core Learning Curriculum

The five lessons serve builders setting up their first repository and teams preparing to delegate work.

1. Explore files and compare AGENTS.md with host-specific instructions.
2. Plan a project, identify source documents and compare overlapping responsibilities.
3. Check which documents apply to the current project stage.
4. Follow the GitHub release workflow.
5. Organize folders, skills and configuration, delegate with an orchestrator and distinguish context from persistent memory. Explore image and video interpretation as optional reading.

## 4. Functional Requirements

- Start in English and support Indonesian. Animate changing text in place while retaining the current selection. Honor reduced motion.
- **Zero-dependency static web app**: Pure HTML, CSS, and vanilla JavaScript ready for local preview and GitHub Pages.
- **Learning dashboard** — Use a full-width, compact layout, persistent desktop navigation, a mobile dock with accessible names, file search, copyable examples, bookmarks and explicit completion. Offer light and dark themes with reduced-motion support.
- **Navigation** — A taller header holds the brand, search, language and theme. The floating rail contains Home, Modules and Saved, with GitHub and the shop anchored independently at lower left. On phones keep only Home, Modules and Saved in a centered bottom dock.
- **Search** — A round trigger expands on hover. A click or keyboard shortcut opens an input with debounced suggestions and a blurred backdrop. Allow partial words and typos, preview the selected result on wide screens, and let readers remove recent destinations. Support arrow keys, Enter, Delete and Escape.
- **Requirements** — Preserve all ten documents in order. Show the selected stage with both color and a check or minus symbol. The MVP stage uses four rows and Production uses eight. All and Team show all ten as active.
- **Active skill catalog** — Match the local design catalog. Offer a separate gallery from Home with local search, task filter and a detail page with localized instructions and a source link. Browsing preserves learning progress. Keep the README installation example independent of catalog size.

## 5. Non-Goals

- No backend server, authentication, or database.
- No framework build step required to read or deploy the documentation.
- No promotional copy, fake metrics, or vendor lock-in to a single AI IDE.
