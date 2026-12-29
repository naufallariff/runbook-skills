<!-- BEGIN FYURAA WORKSPACE v2 -->
Read `.agents/context.md` first; start with at most 1–3 relevant documents. Global source: `C:/knowledge/Obsidian-Vault/01-global/agent-context/bootstrap.md`.
HARD DENY: never inspect `.env*`, auth.json, credentials/token stores, private keys, .npmrc/.pypirc/.netrc; never traverse node_modules, target, dist, build, .next/.nuxt, coverage, cache, vendor, logs or .git contents. Native credential managers may authenticate without exposing secrets. Use ordinary git status/diff metadata commands when relevant, not manual .git browsing.
PRD/SRS/design/ADR/roadmap/state stay INTERNAL project. Contract/test before feature code; targeted cheap RED/GREEN per slice; heavy gates at checkpoints, not each edit. These latest user constraints supersede conflicting vendor boilerplate; retain all compatible project-specific design/scope rules. No automatic install/push/deploy.
<!-- END FYURAA WORKSPACE v2 -->

# AGENTS.md — Runbook Skills

Root entrypoint for AI coding agents working in `runbook-skills`. Read this file first, then open only the targeted documents needed for the current task.

## Repository Map

```text
runbook-skills/
├── AGENTS.md                 # Root agent entrypoint (this file)
├── README.md                 # Public overview and shared installation example
├── index.html                # Bilingual Runbook Skills dashboard
├── pages/                    # Seven legacy links to five modules and the gallery
├── assets/                   # Book mark, wordmark, illustrations, styles and scripts
├── .agents/
│   ├── context.md            # Short session bootstrap context
│   ├── rules.md              # Non-negotiable engineering and writing constraints
│   └── workflow.md           # Step-by-step execution and verification protocol
├── docs/
│   ├── prd.md                # Product scope, audience, and non-goals
│   ├── design.md             # Visual system, layout tokens, and motion rules
│   ├── spec.md               # Technical architecture, data model, and contracts
│   └── progress.md           # Milestones, active tasks, and release checklist
├── skills/
│   └── design/
│       └── <slug>/           # Each package includes SKILL.md
├── scripts/                  # Dashboard tests and dependency-free skill validator
├── .github/workflows/        # CI validation and GitHub Pages deployment
└── archive/                  # Git-ignored local archive of retired skills
```

## Working Rules

1. **Read order**: Start with `AGENTS.md`, then read `.agents/rules.md` and `.agents/workflow.md`. Load `docs/prd.md`, `docs/design.md`, `docs/spec.md`, or `docs/progress.md` on demand.
2. **Active skills**: Store active reusable skills under `skills/<domain>/<slug>/` with lowercase kebab-case names and a valid `SKILL.md`. Keep retired or personal experiments in `archive/` (ignored by Git).
3. **Documentation parity**: Keep `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `ATTRIBUTION.md`, and `docs/progress.md` synchronized with the actual source tree.
4. **Learning site integrity**: The static learning platform (`index.html`, `assets/styles.css`, `assets/app.js`, `assets/content.js`) must remain zero-dependency, bilingual (English default, Indonesian toggle), formal and concise, and accessible under `prefers-reduced-motion`.
5. **Security and hygiene**: Never commit secrets, tokens, personal home paths, or private credentials. Scope Git commands with `git -C <repo>` and use concise Conventional Commits without AI co-author trailers.
6. **Verification**: Validate changes with `node --test scripts/dashboard.test.mjs scripts/validate-skills.test.mjs` and `node scripts/validate-skills.mjs` when Node.js 22+ is available, and manually inspect the diff before pushing.

## Dashboard changes

Keep the smiling book consistent across the header, browser tab and README. The header contains the brand, search, language and theme controls. Home, Modules and Saved belong to the floating rail and mobile dock. Anchor GitHub and the creator store at lower left on desktop only. Keep the mobile dock centered with three destinations. Preserve keyboard search, removable recent destinations and reduced-motion language changes. Register local design packages in both locales and keep one shared installation example in the README.

Use [the design guide](docs/design.md) to select the presentation for each lesson. Preserve the hash routes, copyable examples and explicit completion. Check both languages, both palettes, reduced motion and keyboard focus. Record the acceptance contract before modifying behavior.
