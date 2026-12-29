# runbook-skills — Project Context

- **Project root**: `C:/dev/apps/product-selling/skill-labs-project/runbook-skills`
- **Summary**: Static bilingual (EN/ID) learning dashboard covering repository structure, project planning, and AI agent workflows, paired with a catalog of reusable design skills under `skills/design/`.
- **How to open**: Open `index.html` directly in a browser (no build step). Legacy routes under `pages/*.html` remain as compatibility redirects.
- **Local references**:
  - `AGENTS.md` — repository map and reading order.
  - `.agents/rules.md` & `.agents/workflow.md` — agent rules and execution workflow.
  - `docs/` — PRD, technical specification, design guide, and project progress (internal project docs).
- **Catalog rule**: Register every skill under `skills/design/<slug>/` in both `en` and `id` inside `assets/content.js`. Keep `README.md` limited to a single generic installation example.
- **Global source**: `C:/knowledge/Obsidian-Vault/01-global/agent-context/bootstrap.md` (follow `atomic-delivery` for code changes; do not install, publish, or deploy without explicit instruction).
- **Hard deny**: Never inspect `.env*`, credentials/tokens, or private keys, and never traverse `node_modules`, `dist`, `build`, `cache`, `archive`, or `.git` contents. Start with 1–3 relevant documents only.
