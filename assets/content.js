window.RUNBOOK_CONTENT = {
  en: {
    skipLink: "Skip to content",
    brandSub: "Agentic Guide",
    searchPlaceholder: "Filter topics...",
    activeSkillTitle: "Active Skill in Repo",
    copy: "Copy",
    copied: "Copied",
    scaleAll: "All",
    scalePrototype: "Prototype",
    scaleProduction: "Production",
    scaleTeam: "Team",

    heroTitle: "Repository Structure and Initial Planning for Agentic AI",
    heroLead:
      "A practical reference for structuring folders, writing planning documents, defining rules, and packaging reusable skills before writing application code with AI coding agents.",
    heroCtaPrimary: "Explore Repo Structure",
    heroCtaSecondary: "Requirement Matrix",

    navGroups: [
      {
        title: "Foundation",
        items: [
          { id: "overview", num: "01", label: "Overview" },
          { id: "explorer", num: "02", label: "Repository Explorer" },
          { id: "entrypoints", num: "03", label: "AGENTS.md & CLAUDE.md" }
        ]
      },
      {
        title: "Planning & Governance",
        items: [
          { id: "planning", num: "04", label: "Planning Sequence & DESIGN.md" },
          { id: "overlaps", num: "05", label: "Concept Comparisons" },
          { id: "skills", num: "06", label: "Reusable Skills" }
        ]
      },
      {
        title: "Standards & Shipping",
        items: [
          { id: "matrix", num: "07", label: "Mandatory vs Optional" },
          { id: "deploy", num: "08", label: "GitHub Deployment" }
        ]
      }
    ],

    pillars: [
      {
        num: "01",
        title: "Entrypoint",
        desc: "AGENTS.md at the repository root gives every AI agent an immediate map and read order."
      },
      {
        num: "02",
        title: "Planning Docs",
        desc: "PRD, DESIGN.md, and Spec align scope, visuals, and technical contracts before coding."
      },
      {
        num: "03",
        title: "Governance",
        desc: "Rules and Workflows inside .agents/ enforce safety boundaries and repeatable checks."
      },
      {
        num: "04",
        title: "Reusable Skills",
        desc: "Self-contained procedures in skills/ load only when triggered, keeping context lean."
      }
    ],

    explorerTitle: "Interactive Repository Explorer",
    explorerDesc:
      "Select any file in a standard Agentic AI repository to inspect its default location, requirement level, equivalent terms, and a concrete example.",
    explorerLabels: {
      location: "Standard Location",
      tier: "Requirement Level",
      aliases: "Equivalent / Related Terms",
      audience: "Primary Consumer"
    },
    treeNodes: [
      { type: "folder", label: "project-root/" },
      {
        id: "agents-md",
        label: "AGENTS.md",
        indent: false,
        tierKey: "mandatory",
        tier: "Mandatory",
        location: "Repository root (/AGENTS.md)",
        aliases: "CLAUDE.md (Claude-specific), .cursorrules (legacy Cursor)",
        audience: "All AI coding agents & human contributors",
        summary:
          "The primary instruction entrypoint read automatically at session start. Keep it concise: repository map, read order, non-negotiable boundaries, and verification commands.",
        exampleLabel: "AGENTS.md",
        example: `# AGENTS.md\n\n## Read Order\n1. Read .agents/rules.md for non-negotiable constraints.\n2. Read docs/progress.md for current milestone scope.\n3. Load docs/prd.md, docs/design.md, or docs/spec.md only when relevant.\n\n## Verification\n- Run targeted tests before every commit.\n- Never commit secrets, .env files, or build artifacts.`
      },
      {
        id: "claude-md",
        label: "CLAUDE.md",
        indent: false,
        tierKey: "optional",
        tier: "Optional (Host-specific)",
        location: "Repository root (/CLAUDE.md)",
        aliases: "Thin pointer to AGENTS.md",
        audience: "Claude Code CLI / IDE",
        summary:
          "Host-specific entrypoint for Claude Code. To prevent instruction drift, avoid duplicating rules—keep CLAUDE.md as a short wrapper that references AGENTS.md.",
        exampleLabel: "CLAUDE.md",
        example: `# CLAUDE.md\n\nFollow all instructions in AGENTS.md and .agents/rules.md.\nUse .agents/workflow.md for planning and verification.`
      },
      { type: "folder", label: ".agents/" },
      {
        id: "rules-md",
        label: "rules.md",
        indent: true,
        tierKey: "recommended",
        tier: "Recommended",
        location: ".agents/rules.md",
        aliases: "constitution.md, guardrails.md",
        audience: "AI agents during every edit",
        summary:
          "The repository constitution. Holds hard constraints: security boundaries, architecture invariants, coding conventions, and prohibited patterns.",
        exampleLabel: ".agents/rules.md",
        example: `# Agent Rules (Constitution)\n\n- Never read or commit .env*, private keys, or credential stores.\n- Validate inputs at every API boundary.\n- Keep UI components accessible under keyboard and reduced-motion.`
      },
      {
        id: "workflow-md",
        label: "workflow.md",
        indent: true,
        tierKey: "recommended",
        tier: "Recommended",
        location: ".agents/workflow.md",
        aliases: "runbook.md, playbook.md",
        audience: "AI agents executing multi-step tasks",
        summary:
          "Defines the repeatable execution sequence: Orient -> Plan -> Implement in small slices -> Verify -> Commit.",
        exampleLabel: ".agents/workflow.md",
        example: `# Agent Workflow\n\n1. Orient: Inspect AGENTS.md and docs/progress.md.\n2. Plan: List exact files to change before editing.\n3. Build: Implement one vertical slice at a time.\n4. Verify: Run tests and inspect git diff.`
      },
      { type: "folder", label: "docs/" },
      {
        id: "prd-md",
        label: "prd.md",
        indent: true,
        tierKey: "mandatory",
        tier: "Mandatory (New Products)",
        location: "docs/prd.md",
        aliases: "Product brief, scope document (distinct from plan.md)",
        audience: "Product owner, engineers, and AI planning agents",
        summary:
          "Defines what is being built, who it serves, core user flows, and explicit non-goals. Prevents agents from inventing unrequested features.",
        exampleLabel: "docs/prd.md",
        example: `# PRD — Invoice Tracker\n\n## Objective\nAllow freelancers to create, send, and track invoice status.\n\n## Core Scope\n- Create invoice with line items and PDF export.\n- Mark invoice as Draft, Sent, or Paid.\n\n## Non-Goals\n- Multi-currency tax accounting (deferred to v2).`
      },
      {
        id: "design-md",
        label: "design.md",
        indent: true,
        tierKey: "recommended",
        tier: "Recommended (UI Projects)",
        location: "docs/design.md (or root DESIGN.md)",
        aliases: "DESIGN.md, UI tokens & motion spec",
        audience: "Frontend engineers & UI generation agents",
        summary:
          "Captures visual direction, color tokens, typography scale, layout grid, component states, and motion curves so agents produce consistent interfaces.",
        exampleLabel: "docs/design.md",
        example: `# Design System\n\n- Surface: #f5f5f7 canvas, #ffffff elevated cards\n- Accent: #0071e3\n- Type: SF Pro / Inter, tabular-nums for metrics\n- Motion: cubic-bezier(0.22, 1, 0.36, 1), prefers-reduced-motion fallback`
      },
      {
        id: "spec-md",
        label: "spec.md",
        indent: true,
        tierKey: "recommended",
        tier: "Recommended",
        location: "docs/spec.md",
        aliases: "SRS, technical design doc, architecture.md",
        audience: "Engineers & implementation agents",
        summary:
          "Specifies technical contracts: data schemas, API routes, state machines, file structure, error handling, and deployment topology.",
        exampleLabel: "docs/spec.md",
        example: `# Technical Specification\n\n## Data Model\nInvoice { id: string, clientId: string, amountCents: number, status: 'draft'|'sent'|'paid' }\n\n## Endpoints\nPOST /api/invoices -> 201 Created\nPATCH /api/invoices/:id/status -> 200 OK`
      },
      {
        id: "progress-md",
        label: "progress.md",
        indent: true,
        tierKey: "recommended",
        tier: "Recommended",
        location: "docs/progress.md",
        aliases: "roadmap.md, tasks.md, status.md",
        audience: "Developers & agents resuming across sessions",
        summary:
          "Tracks milestones, completed slices, blockers, and next actions. Enables instant context recovery when starting a fresh agent session.",
        exampleLabel: "docs/progress.md",
        example: `# Progress & Roadmap\n\n- [x] M1: Auth & database schema\n- [ ] M2: Invoice CRUD + PDF export\n- [ ] M3: Production deploy & monitoring`
      },
      { type: "folder", label: "skills/design/orrerykit-ui-design/" },
      {
        id: "skill-md",
        label: "SKILL.md",
        indent: true,
        tierKey: "optional",
        tier: "Optional (High Leverage)",
        location: "skills/<domain>/<slug>/SKILL.md",
        aliases: "Reusable agent capability / procedural module",
        audience: "AI agent hosts supporting Agent Skills",
        summary:
          "A portable, trigger-activated procedure bundled with references, rules, scripts, and templates. Loaded only when a matching task occurs.",
        exampleLabel: "skills/design/orrerykit-ui-design/SKILL.md",
        example: `---\nname: orrerykit-ui-design\ndescription: Design and build distinctive websites, landing pages, and dashboards.\n---\n\n# Orrerykit UI Design\n\n1. Clarify audience and core action.\n2. Define tokens, typography, and motion before coding.\n3. Verify layout across desktop and 360px mobile.`
      }
    ],

    entrypointsTitle: "Entrypoints: AGENTS.md vs CLAUDE.md",
    entrypointsDesc:
      "Every agent session starts by discovering repository instructions. Placing the canonical entrypoint at the root keeps rules portable across tools.",
    entrypointsCards: [
      {
        title: "AGENTS.md",
        path: "/AGENTS.md (Mandatory at Root)",
        body: "The vendor-neutral standard read by Codex, Antigravity, Cursor, and modern agent runners. Always place it at the repository root.",
        points: [
          "Keep it concise (under 150 lines) so it never bloats the context window.",
          "Include repository map, document read order, hard constraints, and test commands.",
          "Link to .agents/ and docs/ for deeper rules instead of pasting everything in one file."
        ]
      },
      {
        title: "CLAUDE.md",
        path: "/CLAUDE.md (Optional, Claude-Specific)",
        body: "Automatically loaded by Claude Code. Useful if your team uses Claude Code alongside other agents, but it should not duplicate AGENTS.md.",
        points: [
          "Treat AGENTS.md as the single source of truth.",
          "Keep CLAUDE.md as a 3-line pointer referencing AGENTS.md plus any Claude-only hooks.",
          "Avoid maintaining conflicting rule sets across AGENTS.md, CLAUDE.md, and .cursorrules."
        ]
      }
    ],
    agentsExample: {
      label: "Recommended pattern: CLAUDE.md delegating to AGENTS.md",
      code: `# CLAUDE.md\n\nRead and follow AGENTS.md at the repository root.\nFor non-negotiable constraints, see .agents/rules.md.\nFor execution and verification steps, see .agents/workflow.md.`
    },

    planningTitle: "Initial Planning Sequence & DESIGN.md",
    planningDesc:
      "Before asking an agent to generate application code, establish four lightweight planning files in order. Each file answers one distinct question.",
    planningSequence: [
      {
        step: "Step 01",
        file: "docs/prd.md",
        title: "PRD: What & Why",
        desc: "Defines target users, core features, acceptance criteria, and explicit non-goals. Stops scope creep before code exists."
      },
      {
        step: "Step 02",
        file: "docs/design.md",
        title: "DESIGN.md: Look & Feel",
        desc: "Locks color palette, typography, spacing scale, layout shell, component states, and motion behavior so UI stays cohesive."
      },
      {
        step: "Step 03",
        file: "docs/spec.md",
        title: "Spec: How It Works",
        desc: "Documents architecture, folder map, data models, API contracts, edge cases, and verification criteria."
      },
      {
        step: "Step 04",
        file: "docs/progress.md",
        title: "Progress: Order & State",
        desc: "Breaks execution into milestones and atomic tasks so any new agent session knows what is done and what comes next."
      }
    ],
    designLocationBox: {
      title: "Where does DESIGN.md belong, and what is its role?",
      p1: "Standard location: place it at docs/design.md when your project already maintains a docs/ folder (alongside prd.md and spec.md). For design-first repositories or standalone UI kits, placing DESIGN.md at the root is equally standard.",
      p2: "Core function: it acts as a deterministic design contract for AI agents. Without it, each prompt produces inconsistent spacing, mixed color tokens, and arbitrary component styling. Mandatory for any user-facing web or mobile app; optional for pure CLI or backend services."
    },

    overlapsTitle: "Overlaps & Distinctions",
    overlapsDesc:
      "Many AI engineering guides use overlapping file names. Select a pair below to see what they share, how they differ, and which file to keep.",
    overlaps: [
      {
        id: "prd-plan",
        label: "PRD vs Plan",
        verdict: "PRD defines product requirements (what and why). Plan (plan.md) defines the implementation sequence for a specific milestone or change (how and in what order).",
        leftTitle: "PRD (docs/prd.md)",
        leftPath: "Long-lived product scope",
        leftPoints: [
          "Written once at project start and updated when product scope changes.",
          "Covers user problem, functional requirements, and non-goals.",
          "Independent of specific file edits or refactor steps."
        ],
        rightTitle: "Plan (plan.md)",
        rightPath: "Short-lived execution blueprint",
        rightPoints: [
          "Created per feature, migration, or architectural change.",
          "Lists exact files to edit, implementation order, and rollback checks.",
          "Archived or cleared once the slice is shipped."
        ]
      },
      {
        id: "rules-constitution",
        label: "Rules vs Constitution",
        verdict: "Functionally identical. 'Constitution' (constitution.md) is simply a stricter name for repository-wide Rules (.agents/rules.md). Pick one file to avoid split authority.",
        leftTitle: "Rules (.agents/rules.md)",
        leftPath: "Practical engineering standard",
        leftPoints: [
          "Concise bullet points for coding, security, and testing constraints.",
          "Fits naturally alongside .agents/workflow.md.",
          "Easy for both humans and agents to update incrementally."
        ],
        rightTitle: "Constitution (constitution.md)",
        rightPath: "Spec-driven governance naming",
        rightPoints: [
          "Popularized by spec-driven development toolkits.",
          "Emphasizes immutable architectural principles and non-negotiables.",
          "Do not keep both; use .agents/rules.md and treat it as your constitution."
        ]
      },
      {
        id: "progress-tasks",
        label: "Progress vs Roadmap vs Tasks",
        verdict: "They sit on the same tracking axis. Small-to-medium repos only need one docs/progress.md combining milestones (roadmap) and active checklists (tasks).",
        leftTitle: "Progress / Roadmap (docs/progress.md)",
        leftPath: "Milestone & state tracker",
        leftPoints: [
          "Shows current phase, completed milestones, and upcoming priorities.",
          "Serves as the handoff log between separate agent sessions.",
          "Prevents re-doing finished work after context resets."
        ],
        rightTitle: "Tasks (tasks.md)",
        rightPath: "Granular step checklist",
        rightPoints: [
          "Useful when a single sprint or feature has 15+ atomic subtasks.",
          "Contains concrete checkboxes tied to tests or deliverables.",
          "Merge into docs/progress.md unless task volume justifies a separate file."
        ]
      },
      {
        id: "agents-claude",
        label: "AGENTS.md vs CLAUDE.md",
        verdict: "AGENTS.md is the cross-tool standard; CLAUDE.md is Claude Code's native filename. Maintain rules in AGENTS.md and point CLAUDE.md to it.",
        leftTitle: "AGENTS.md",
        leftPath: "Cross-agent standard",
        leftPoints: [
          "Supported by Codex, Antigravity, Cursor, and open agent ecosystems.",
          "Stays vendor-neutral even when team members switch editors.",
          "Always resides at the repository root."
        ],
        rightTitle: "CLAUDE.md",
        rightPath: "Claude Code native file",
        leftNote: "",
        rightPoints: [
          "Loaded automatically by Claude Code on launch.",
          "Should remain a brief wrapper pointing to AGENTS.md.",
          "Only add Claude-specific slash commands or permissions if needed."
        ]
      },
      {
        id: "skill-prompt",
        label: "Skills vs Prompts",
        verdict: "A prompt is a one-off instruction. A Skill is a packaged, reusable capability with activation metadata, constraints, references, and executable helpers.",
        leftTitle: "Ad-hoc Prompt",
        leftPath: "Ephemeral chat message",
        leftPoints: [
          "Typed manually in chat and lost when the session ends.",
          "Hard to version, review, or share consistently across a team.",
          "Often lacks edge-case checklists and bundled scripts."
        ],
        rightTitle: "Agent Skill (SKILL.md)",
        rightPath: "Versioned modular package",
        rightPoints: [
          "Lives in skills/<domain>/<slug>/ and is tracked in Git.",
          "Uses progressive disclosure: only loaded when its trigger matches.",
          "Bundles references/, rules/, scripts/, and templates/ alongside SKILL.md."
        ]
      }
    ],

    skillsTitle: "What Are Skills and Why Do They Exist?",
    skillsDesc:
      "A Skill is not merely a saved prompt. It is a portable, versioned operating procedure that teaches an AI agent how to perform a specialized task reliably across any repository.",
    skillsBento: {
      mainTitle: "Anatomy of a Modular Skill",
      mainBody:
        "Modern agent hosts scan only the YAML frontmatter (name and description) at startup. When your request matches a skill's scope, the agent loads SKILL.md and reads supporting references on demand. This keeps the context window fast and clean.",
      mainList: [
        "SKILL.md: frontmatter trigger, core constraints, workflow steps, and verification checks.",
        "rules/: compact do-and-don't guardrails applied automatically.",
        "references/: deep domain guides loaded only for the specific subtask.",
        "scripts/ & templates/: deterministic helper scripts and starter blueprints."
      ],
      sideTitle: "Active Skills in This Repo",
      sidePath: "skills/design/orrerykit-ui-design & do-and-dos-desain",
      sideBody:
        "This repository ships two active design skills: orrerykit-ui-design (full art direction, references, scripts, and motion templates) and do-and-dos-desain (concise UI/UX guardrails)."
    },
    skillsGallery: {
      title: "Skills Gallery",
      desc: "Browse skills by category. Select any card to view its installation commands or store page. Initial batch loads 16 items (4x4 grid) and expands on scroll.",
      categories: [
        { id: "all", label: "All" },
        { id: "design", label: "Design" },
        { id: "content", label: "Content" },
        { id: "code", label: "Code" },
        { id: "architecture", label: "Architecture" },
        { id: "finance", label: "Finance" },
        { id: "other", label: "Other" }
      ],
      repoLabel: "In Repo",
      storeLabel: "Agensi.io Store",
      downloadCta: "Download Guide",
      storeCta: "Open on Agensi.io",
      showingText: "Showing",
      ofText: "of",
      endText: "All skills in this view loaded.",
      loadingText: "Scroll to load more skills",
      items: [
        { slug: "orrerykit-ui-design", category: "design", source: "repo", path: "skills/design/orrerykit-ui-design", summary: "Art direction, responsive composition, motion choreography, and visual QA for web products." },
        { slug: "do-and-dos-desain", category: "design", source: "repo", path: "skills/design/do-and-dos-desain", summary: "UI/UX guardrails: zero native controls or scrollbars, no badge spam, bento ratios, and reading hierarchy." },
        { slug: "anti-ai-slop-ui", category: "design", source: "store", summary: "Audit interfaces for generic visual patterns, misleading metrics, duplicated navigation, and contrast gaps." },
        { slug: "impeccable-ui-craft", category: "design", source: "store", summary: "Polish layout hierarchy, typography, spacing tokens, and micro-interactions across web and mobile screens." },
        { slug: "cinematic-scroll-motion", category: "design", source: "store", summary: "Build reversible scroll-driven storytelling, sticky chapters, and reduced-motion fallbacks." },
        { slug: "bahasa-marketing-copy", category: "content", source: "store", summary: "Write natural Indonesian marketing copy, landing pages, and campaign scripts without robotic phrasing." },
        { slug: "seo-content-architect", category: "content", source: "store", summary: "Plan search-intent outlines, heading structures, metadata, and citable editorial passages." },
        { slug: "humanizer-editorial", category: "content", source: "store", summary: "Refine AI-assisted drafts into direct, formal, human-sounding prose in English or Indonesian." },
        { slug: "product-positioning-kit", category: "content", source: "store", summary: "Define ICP, core differentiators, pricing page messaging, and objection-handling copy." },
        { slug: "atomic-delivery-code", category: "code", source: "store", summary: "Contract-first implementation in small vertical slices with targeted RED/GREEN verification." },
        { slug: "clean-code-refactor", category: "code", source: "store", summary: "Reduce complexity, tighten error boundaries, and improve naming across TypeScript, Python, and Go." },
        { slug: "e2e-playwright-patterns", category: "code", source: "store", summary: "Reliable end-to-end Playwright test suites with deterministic fixtures and visual regression checks." },
        { slug: "web-perf-vitals", category: "code", source: "store", summary: "Diagnose and optimize LCP, INP, CLS, animation frame budgets, and memory leaks." },
        { slug: "software-architecture-lead", category: "architecture", source: "store", summary: "Map module dependencies, compare trade-offs, and plan staged migrations with rollback criteria." },
        { slug: "api-contract-design", category: "architecture", source: "store", summary: "Design consistent REST and GraphQL schemas, pagination, versioning, and RFC 9457 error details." },
        { slug: "postgres-schema-craft", category: "architecture", source: "store", summary: "Model normalized tables, composite indexes, constraints, and query execution plan tuning." },
        { slug: "cloudflare-workers-edge", category: "architecture", source: "store", summary: "Build and deploy edge APIs, Durable Objects, and framework apps on Cloudflare Workers." },
        { slug: "founder-cashflow-model", category: "finance", source: "store", summary: "Weekly cashflow projections across payout delays, supplier terms, payroll, and fixed costs." },
        { slug: "founder-pnl-clarity", category: "finance", source: "store", summary: "Translate monthly P&L, channel commissions, and unit economics into clear owner decisions." },
        { slug: "pricing-strategy-lab", category: "finance", source: "store", summary: "Model price sensitivity ranges, channel margins, and tier ladders without promo dependency." },
        { slug: "billing-stripe-ops", category: "finance", source: "store", summary: "Implement idempotent Stripe checkout, subscription lifecycles, webhooks, and reconciliation." },
        { slug: "fresh-context-recovery", category: "other", source: "store", summary: "Rebuild exact task state from repository files and git history after agent context resets." },
        { slug: "delegation-scope-gate", category: "other", source: "store", summary: "Assess whether a bounded task is ready for subagent delegation with clear acceptance gates." },
        { slug: "security-audit-context", category: "other", source: "store", summary: "Map trust boundaries, secrets hygiene, and threat surfaces before vulnerability testing." }
      ]
    },
    skillExample: {
      label: "Minimal SKILL.md structure (Agent Skills specification)",
      code: `---\nname: orrerykit-ui-design\ndescription: Design and build distinctive websites, landing pages, shops, dashboards and interactive products.\n---\n\n# Orrerykit UI Design\n\n## Discovery\nClarify visitor goal, essential media, and primary action before coding.\n\n## Composition & Motion\nDefine visual tokens, responsive breakpoints, and reduced-motion fallbacks.\n\n## Verification\nInspect desktop and 360px mobile layouts with keyboard navigation checks.`
    },

    matrixTitle: "Requirement & Optionality Matrix",
    matrixDesc:
      "Not every project needs every document on day one. Filter by project scale to see which files are mandatory, recommended, or optional.",
    matrixHeaders: ["File / Directory", "Standard Location", "Requirement", "When to Use"],
    matrixRows: [
      {
        file: "AGENTS.md",
        location: "Root (/AGENTS.md)",
        tierKey: "mandatory",
        tier: "Mandatory",
        scales: ["prototype", "production", "team"],
        when: "Every repository from day one. Single entrypoint for all AI agents."
      },
      {
        file: "docs/prd.md",
        location: "docs/prd.md",
        tierKey: "mandatory",
        tier: "Mandatory",
        scales: ["prototype", "production", "team"],
        when: "Every new web or app project before writing application code."
      },
      {
        file: ".agents/rules.md",
        location: ".agents/rules.md",
        tierKey: "recommended",
        tier: "Recommended",
        scales: ["production", "team"],
        when: "Production apps or repos with strict security, style, or architecture rules."
      },
      {
        file: ".agents/workflow.md",
        location: ".agents/workflow.md",
        tierKey: "recommended",
        tier: "Recommended",
        scales: ["production", "team"],
        when: "Projects with repeatable test, review, and deployment gates."
      },
      {
        file: "docs/design.md",
        location: "docs/design.md or /DESIGN.md",
        tierKey: "recommended",
        tier: "Recommended",
        scales: ["prototype", "production", "team"],
        when: "Any project with a user interface (web, mobile, dashboard)."
      },
      {
        file: "docs/spec.md",
        location: "docs/spec.md",
        tierKey: "recommended",
        tier: "Recommended",
        scales: ["production", "team"],
        when: "Apps with databases, APIs, auth, or multi-module state."
      },
      {
        file: "docs/progress.md",
        location: "docs/progress.md",
        tierKey: "recommended",
        tier: "Recommended",
        scales: ["prototype", "production", "team"],
        when: "Multi-session builds so agents resume accurately without re-scanning."
      },
      {
        file: "skills/<domain>/<slug>/",
        location: "skills/ or .agents/skills/",
        tierKey: "optional",
        tier: "Optional",
        scales: ["production", "team"],
        when: "When you have repeatable specialist workflows reused across tasks or repos."
      },
      {
        file: "CLAUDE.md",
        location: "Root (/CLAUDE.md)",
        tierKey: "optional",
        tier: "Optional",
        scales: ["team"],
        when: "Only if contributors use Claude Code; keep it as a thin pointer to AGENTS.md."
      },
      {
        file: "plan.md / tasks.md",
        location: "docs/ or temporary branch",
        tierKey: "optional",
        tier: "Optional",
        scales: ["team"],
        when: "Large refactors or multi-week sprints that exceed docs/progress.md."
      }
    ],

    deployTitle: "GitHub Deployment Runbook",
    deployDesc:
      "This repository is pre-connected to https://github.com/naufallariff/runbook-skills and includes a GitHub Actions workflow (.github/workflows/deploy-pages.yml) for automatic static deployment.",
    deploySteps: [
      {
        num: "01",
        title: "Verify remote and working tree",
        desc: "Confirm the origin remote points to your GitHub repository and verify that archive/ is ignored.",
        codeLabel: "PowerShell / Terminal",
        code: `git remote -v\ngit status -s`
      },
      {
        num: "02",
        title: "Run local skill validation (optional with Node.js 22+)",
        desc: "Verify repository hygiene and skill structure before pushing.",
        codeLabel: "Terminal",
        code: `node --test scripts/validate-skills.test.mjs\nnode scripts/validate-skills.mjs`
      },
      {
        num: "03",
        title: "Commit and push to main",
        desc: "Stage tracked files, create a Conventional Commit, and push the main branch to GitHub.",
        codeLabel: "Terminal",
        code: `git add .\ngit commit -m "feat: add agentic planning platform and clean skill catalog"\ngit push -u origin main`
      },
      {
        num: "04",
        title: "Enable GitHub Pages with GitHub Actions",
        desc: "In GitHub, open Settings -> Pages -> Build and deployment -> Source, then choose 'GitHub Actions'. Every push to main will publish automatically to https://naufallariff.github.io/runbook-skills/.",
        codeLabel: "Live URL",
        code: `https://naufallariff.github.io/runbook-skills/`
      }
    ],

    footerCopy: "Runbook Skills. Open-source Agentic AI repository reference and modular design skill."
  },

  id: {
    skipLink: "Langsung ke konten",
    brandSub: "Panduan Agentic",
    searchPlaceholder: "Cari topik...",
    activeSkillTitle: "Skill Aktif di Repo",
    copy: "Salin",
    copied: "Tersalin",
    scaleAll: "Semua",
    scalePrototype: "Prototipe",
    scaleProduction: "Produksi",
    scaleTeam: "Tim",

    heroTitle: "Struktur Repositori dan Perencanaan Awal di Era Agentic AI",
    heroLead:
      "Referensi ringkas dan terstruktur untuk menata folder proyek, menyusun dokumen perencanaan, menetapkan aturan kerja agen, dan mengelola skill reusable sebelum mulai menulis kode web atau aplikasi.",
    heroCtaPrimary: "Jelajahi Struktur Repo",
    heroCtaSecondary: "Matriks Kewajiban",

    navGroups: [
      {
        title: "Fondasi",
        items: [
          { id: "overview", num: "01", label: "Ringkasan" },
          { id: "explorer", num: "02", label: "Eksplorasi Repositori" },
          { id: "entrypoints", num: "03", label: "AGENTS.md & CLAUDE.md" }
        ]
      },
      {
        title: "Perencanaan & Aturan",
        items: [
          { id: "planning", num: "04", label: "Alur Planning & DESIGN.md" },
          { id: "overlaps", num: "05", label: "Perbandingan Istilah" },
          { id: "skills", num: "06", label: "Konsep & Fungsi Skills" }
        ]
      },
      {
        title: "Standar & Deploy",
        items: [
          { id: "matrix", num: "07", label: "Wajib vs Opsional" },
          { id: "deploy", num: "08", label: "Tahapan Deploy GitHub" }
        ]
      }
    ],

    pillars: [
      {
        num: "01",
        title: "Entrypoint",
        desc: "AGENTS.md di root repositori memberi peta struktur dan urutan baca bagi setiap agen AI."
      },
      {
        num: "02",
        title: "Dokumen Planning",
        desc: "PRD, DESIGN.md, dan Spec menyelaraskan ruang lingkup, visual, dan kontrak teknis sebelum coding."
      },
      {
        num: "03",
        title: "Tata Kelola",
        desc: "Rules dan Workflow di dalam .agents/ menjaga batasan keamanan serta alur verifikasi."
      },
      {
        num: "04",
        title: "Skills Modular",
        desc: "Prosedur reusable di folder skills/ hanya dimuat saat relevan sehingga konteks tetap efisien."
      }
    ],

    explorerTitle: "Eksplorasi Struktur Repositori",
    explorerDesc:
      "Klik file pada struktur repositori standar Agentic AI di bawah untuk melihat lokasi baku, tingkat kewajiban, padanan istilah, dan contoh isinya.",
    explorerLabels: {
      location: "Lokasi Standar",
      tier: "Tingkat Kewajiban",
      aliases: "Istilah Serupa / Padanan",
      audience: "Pengguna Utama"
    },
    treeNodes: [
      { type: "folder", label: "project-root/" },
      {
        id: "agents-md",
        label: "AGENTS.md",
        indent: false,
        tierKey: "mandatory",
        tier: "Wajib",
        location: "Root repositori (/AGENTS.md)",
        aliases: "CLAUDE.md (khusus Claude), .cursorrules (Cursor lama)",
        audience: "Semua agen AI coding & kontributor",
        summary:
          "Pintu masuk utama yang dibaca agen secara otomatis di awal sesi. Isinya harus singkat: peta repositori, urutan baca dokumen, batasan keras, dan perintah verifikasi.",
        exampleLabel: "AGENTS.md",
        example: `# AGENTS.md\n\n## Urutan Baca\n1. Baca .agents/rules.md untuk batasan wajib.\n2. Baca docs/progress.md untuk mengetahui milestone aktif.\n3. Buka docs/prd.md, docs/design.md, atau docs/spec.md sesuai kebutuhan tugas.\n\n## Verifikasi\n- Jalankan tes terkait sebelum setiap commit.\n- Jangan pernah commit rahasia, file .env, atau artefak build.`
      },
      {
        id: "claude-md",
        label: "CLAUDE.md",
        indent: false,
        tierKey: "optional",
        tier: "Opsional (Khusus Host)",
        location: "Root repositori (/CLAUDE.md)",
        aliases: "Penunjuk ringkas ke AGENTS.md",
        audience: "Claude Code CLI / IDE",
        summary:
          "File entrypoint khusus untuk Claude Code. Agar aturan tidak terpecah dan saling bertentangan, cukup jadikan CLAUDE.md sebagai penunjuk singkat ke AGENTS.md.",
        exampleLabel: "CLAUDE.md",
        example: `# CLAUDE.md\n\nIkuti seluruh instruksi pada AGENTS.md dan .agents/rules.md.\nGunakan .agents/workflow.md untuk alur perencanaan dan verifikasi.`
      },
      { type: "folder", label: ".agents/" },
      {
        id: "rules-md",
        label: "rules.md",
        indent: true,
        tierKey: "recommended",
        tier: "Direkomendasikan",
        location: ".agents/rules.md",
        aliases: "constitution.md, guardrails.md",
        audience: "Agen AI pada setiap perubahan kode",
        summary:
          "Berfungsi sebagai konstitusi repositori. Memuat aturan yang tidak boleh dilanggar: keamanan, batas arsitektur, standar penulisan, dan larangan teknis.",
        exampleLabel: ".agents/rules.md",
        example: `# Aturan Agen (Konstitusi)\n\n- Jangan membaca atau melakukan commit file .env*, private key, maupun kredensial.\n- Validasi setiap input pada batas API.\n- Pastikan antarmuka dapat diakses lewat keyboard dan mendukung reduced-motion.`
      },
      {
        id: "workflow-md",
        label: "workflow.md",
        indent: true,
        tierKey: "recommended",
        tier: "Direkomendasikan",
        location: ".agents/workflow.md",
        aliases: "runbook.md, playbook.md",
        audience: "Agen AI saat menjalankan tugas bertahap",
        summary:
          "Menetapkan siklus kerja yang konsisten: Orientasi -> Rencana -> Implementasi bertahap -> Verifikasi -> Commit.",
        exampleLabel: ".agents/workflow.md",
        example: `# Alur Kerja Agen\n\n1. Orientasi: Periksa AGENTS.md dan docs/progress.md.\n2. Rencana: Tentukan daftar file yang akan diubah sebelum mulai mengedit.\n3. Eksekusi: Kerjakan dalam potongan kecil yang terukur.\n4. Verifikasi: Jalankan pengujian dan periksa git diff.`
      },
      { type: "folder", label: "docs/" },
      {
        id: "prd-md",
        label: "prd.md",
        indent: true,
        tierKey: "mandatory",
        tier: "Wajib (Produk Baru)",
        location: "docs/prd.md",
        aliases: "Product brief, dokumen ruang lingkup (berbeda dari plan.md)",
        audience: "Pemilik produk, engineer, dan agen perencanaan",
        summary:
          "Menjelaskan apa yang dibangun, siapa penggunanya, fitur utama, dan batasan non-goals. Mencegah agen menambahkan fitur di luar kebutuhan.",
        exampleLabel: "docs/prd.md",
        example: `# PRD — Aplikasi Pelacak Invoice\n\n## Tujuan\nMemudahkan freelancer membuat, mengirim, dan memantau status tagihan.\n\n## Ruang Lingkup Utama\n- Pembuatan invoice dengan rincian item dan ekspor PDF.\n- Perubahan status Draft, Sent, dan Paid.\n\n## Non-Goals\n- Akuntansi pajak multi-mata uang (ditunda ke v2).`
      },
      {
        id: "design-md",
        label: "design.md",
        indent: true,
        tierKey: "recommended",
        tier: "Direkomendasikan (Proyek UI)",
        location: "docs/design.md (atau /DESIGN.md di root)",
        aliases: "DESIGN.md, spesifikasi token UI & motion",
        audience: "Frontend engineer & agen pembuat UI",
        summary:
          "Mendefinisikan arah visual, palet warna, skala tipografi, grid layout, state komponen, dan aturan animasi agar antarmuka konsisten di seluruh halaman.",
        exampleLabel: "docs/design.md",
        example: `# Sistem Desain\n\n- Permukaan: kanvas #f5f5f7, panel #ffffff\n- Warna aksen: #0071e3\n- Tipografi: SF Pro / Inter, gunakan tabular-nums untuk angka\n- Motion: cubic-bezier(0.22, 1, 0.36, 1) dengan fallback prefers-reduced-motion`
      },
      {
        id: "spec-md",
        label: "spec.md",
        indent: true,
        tierKey: "recommended",
        tier: "Direkomendasikan",
        location: "docs/spec.md",
        aliases: "SRS, dokumen desain teknis, architecture.md",
        audience: "Engineer & agen implementasi",
        summary:
          "Merinci kontrak teknis: skema data, struktur endpoint API, alur state, pembagian modul file, penanganan error, serta konfigurasi deploy.",
        exampleLabel: "docs/spec.md",
        example: `# Spesifikasi Teknis\n\n## Model Data\nInvoice { id: string, clientId: string, amountCents: number, status: 'draft'|'sent'|'paid' }\n\n## Endpoint\nPOST /api/invoices -> 201 Created\nPATCH /api/invoices/:id/status -> 200 OK`
      },
      {
        id: "progress-md",
        label: "progress.md",
        indent: true,
        tierKey: "recommended",
        tier: "Direkomendasikan",
        location: "docs/progress.md",
        aliases: "roadmap.md, tasks.md, status.md",
        audience: "Developer & agen saat melanjutkan sesi baru",
        summary:
          "Mencatat milestone, pekerjaan yang sudah selesai, kendala, dan langkah berikutnya. Memungkinkan pemulihan konteks yang cepat saat membuka sesi baru.",
        exampleLabel: "docs/progress.md",
        example: `# Progres & Roadmap\n\n- [x] M1: Autentikasi dan skema basis data\n- [ ] M2: CRUD Invoice dan ekspor PDF\n- [ ] M3: Deploy produksi dan pemantauan`
      },
      { type: "folder", label: "skills/design/orrerykit-ui-design/" },
      {
        id: "skill-md",
        label: "SKILL.md",
        indent: true,
        tierKey: "optional",
        tier: "Opsional (Dampak Tinggi)",
        location: "skills/<domain>/<slug>/SKILL.md",
        aliases: "Kapabilitas agen reusable / paket prosedur modular",
        audience: "Host agen AI yang mendukung standar Agent Skills",
        summary:
          "Paket prosedur portabel yang aktif berdasarkan trigger, lengkap dengan referensi, aturan, skrip, dan templat. Hanya dimuat ketika tugas yang sesuai muncul.",
        exampleLabel: "skills/design/orrerykit-ui-design/SKILL.md",
        example: `---\nname: orrerykit-ui-design\ndescription: Merancang dan membangun situs web, landing page, dan dashboard yang terstruktur.\n---\n\n# Orrerykit UI Design\n\n1. Pastikan tujuan pengunjung dan aksi utama sebelum mulai membuat kode.\n2. Tetapkan token warna, tipografi, dan aturan motion terlebih dahulu.\n3. Uji tampilan pada layar desktop hingga mobile 360px.`
      }
    ],

    entrypointsTitle: "Entrypoint: AGENTS.md vs CLAUDE.md",
    entrypointsDesc:
      "Setiap sesi agen AI dimulai dengan membaca instruksi utama di root repositori. Menempatkan aturan baku di satu file standar menjaga portabilitas lintas alat.",
    entrypointsCards: [
      {
        title: "AGENTS.md",
        path: "/AGENTS.md (Wajib di Root)",
        body: "Standar lintas-platform yang dibaca oleh Codex, Antigravity, Cursor, dan runner agen modern. Selalu tempatkan langsung di root repositori.",
        points: [
          "Jaga agar tetap ringkas (di bawah 150 baris) supaya tidak membebani jendela konteks.",
          "Muat peta folder, urutan baca dokumen, batasan keras, dan perintah verifikasi.",
          "Rujuk file detail di .agents/ dan docs/ agar aturan mudah dirawat."
        ]
      },
      {
        title: "CLAUDE.md",
        path: "/CLAUDE.md (Opsional, Khusus Claude)",
        body: "File bawaan yang dibaca otomatis oleh Claude Code. Berguna jika tim memakai Claude Code, namun isinya tidak perlu menduplikasi AGENTS.md.",
        points: [
          "Jadikan AGENTS.md sebagai satu-satunya sumber kebenaran (single source of truth).",
          "Isi CLAUDE.md cukup 3 baris singkat yang mengarahkan ke AGENTS.md.",
          "Hindari memelihara aturan terpisah yang saling bertabrakan antar editor."
        ]
      }
    ],
    agentsExample: {
      label: "Pola yang disarankan: CLAUDE.md merujuk ke AGENTS.md",
      code: `# CLAUDE.md\n\nBaca dan ikuti seluruh instruksi di AGENTS.md pada root repositori.\nUntuk batasan wajib, lihat .agents/rules.md.\nUntuk alur kerja dan verifikasi, lihat .agents/workflow.md.`
    },

    planningTitle: "Urutan Planning Awal & Posisi DESIGN.md",
    planningDesc:
      "Sebelum meminta agen menulis kode aplikasi, siapkan empat dokumen perencanaan ringkas secara berurutan. Masing-masing menjawab satu pertanyaan inti.",
    planningSequence: [
      {
        step: "Tahap 01",
        file: "docs/prd.md",
        title: "PRD: Apa & Mengapa",
        desc: "Menetapkan target pengguna, fitur inti, kriteria penerimaan, serta non-goals agar agen tidak melebar dari tujuan produk."
      },
      {
        step: "Tahap 02",
        file: "docs/design.md",
        title: "DESIGN.md: Visual & Interaksi",
        desc: "Mengunci palet warna, tipografi, grid jarak, struktur navigasi, dan kurva motion agar seluruh antarmuka seragam."
      },
      {
        step: "Tahap 03",
        file: "docs/spec.md",
        title: "Spec: Cara Kerja Teknis",
        desc: "Menjabarkan arsitektur, struktur file, model data, kontrak API, kasus tepi, dan standar pengujian."
      },
      {
        step: "Tahap 04",
        file: "docs/progress.md",
        title: "Progress: Urutan & Status",
        desc: "Memecah pengerjaan menjadi milestone dan daftar tugas agar sesi agen berikutnya langsung tahu status terakhir."
      }
    ],
    designLocationBox: {
      title: "Di mana standar lokasi DESIGN.md dan apa fungsi utamanya?",
      p1: "Lokasi standar: simpan di docs/design.md jika repositori sudah menggunakan folder docs/ bersama prd.md dan spec.md. Untuk proyek UI kit atau repositori yang berfokus pada desain, meletakkan DESIGN.md di root juga merupakan praktik standar.",
      p2: "Fungsi utama: menjadi kontrak visual deterministik bagi agen AI. Tanpa dokumen ini, setiap prompt cenderung menghasilkan jarak, warna, dan gaya komponen yang berbeda-beda. Sangat direkomendasikan (mendekati wajib) untuk aplikasi web atau mobile, dan opsional untuk layanan backend murni atau CLI."
    },

    overlapsTitle: "Kesamaan & Perbedaan Istilah",
    overlapsDesc:
      "Banyak referensi AI engineering memakai nama file berbeda untuk peran yang mirip. Pilih pasangan di bawah untuk melihat kesamaan, perbedaan, dan rekomendasi praktisnya.",
    overlaps: [
      {
        id: "prd-plan",
        label: "PRD vs Plan",
        verdict: "PRD mendefinisikan kebutuhan produk (apa dan mengapa). Plan (plan.md) mendefinisikan langkah implementasi teknis untuk satu fitur atau perubahan tertentu (bagaimana dan urutannya).",
        leftTitle: "PRD (docs/prd.md)",
        leftPath: "Ruang lingkup produk jangka panjang",
        leftPoints: [
          "Disusun di awal proyek dan diperbarui hanya saat arah produk berubah.",
          "Berisi masalah pengguna, kebutuhan fungsional, dan daftar non-goals.",
          "Tidak bergantung pada rincian baris kode atau nama file tertentu."
        ],
        rightTitle: "Plan (plan.md)",
        rightPath: "Rencana eksekusi jangka pendek",
        rightPoints: [
          "Dibuat khusus per fitur, migrasi, atau refactor tertentu.",
          "Mencantumkan daftar file yang diubah, urutan kerja, dan rencana rollback.",
          "Dapat diarsipkan atau dihapus setelah perubahan selesai digabungkan."
        ]
      },
      {
        id: "rules-constitution",
        label: "Rules vs Constitution",
        verdict: "Secara fungsi sama persis. 'Constitution' (constitution.md) hanyalah istilah lain yang lebih tegas untuk Rules (.agents/rules.md). Gunakan satu file saja agar aturan tidak terpecah.",
        leftTitle: "Rules (.agents/rules.md)",
        leftPath: "Penamaan praktis engineering",
        leftPoints: [
          "Berisi poin aturan keamanan, struktur, dan kualitas kode yang ringkas.",
          "Berpasangan secara alami dengan .agents/workflow.md.",
          "Mudah dibaca dan diperbarui oleh developer maupun agen."
        ],
        rightTitle: "Constitution (constitution.md)",
        rightPath: "Penamaan spec-driven development",
        rightPoints: [
          "Dipopulerkan oleh kerangka kerja spec-driven development.",
          "Menekankan prinsip arsitektur yang tidak dapat ditawar.",
          "Jangan menyimpan keduanya bersamaan; pakai .agents/rules.md sebagai konstitusi repo."
        ]
      },
      {
        id: "progress-tasks",
        label: "Progress vs Roadmap vs Tasks",
        verdict: "Ketiganya berada pada jalur pelacakan yang sama. Untuk proyek kecil hingga menengah, cukup gunakan satu file docs/progress.md yang memuat milestone (roadmap) sekaligus checklist aktif (tasks).",
        leftTitle: "Progress / Roadmap (docs/progress.md)",
        leftPath: "Pelacak fase & status proyek",
        leftPoints: [
          "Menampilkan fase aktif, milestone selesai, dan prioritas berikutnya.",
          "Menjadi catatan serah terima antar sesi agen AI.",
          "Mencegah pengulangan pekerjaan setelah konteks di-reset."
        ],
        rightTitle: "Tasks (tasks.md)",
        rightPath: "Daftar tugas rinci",
        rightPoints: [
          "Berguna jika satu sprint memiliki lebih dari 15 subtugas atomik.",
          "Memuat checkbox konkret yang terhubung langsung ke hasil uji.",
          "Gabungkan ke docs/progress.md kecuali volume tugas memang besar."
        ]
      },
      {
        id: "agents-claude",
        label: "AGENTS.md vs CLAUDE.md",
        verdict: "AGENTS.md adalah standar lintas-agen; CLAUDE.md adalah nama file bawaan Claude Code. Simpan aturan utama di AGENTS.md, lalu arahkan CLAUDE.md ke sana.",
        leftTitle: "AGENTS.md",
        leftPath: "Standar lintas-agen",
        leftPoints: [
          "Didukung oleh Codex, Antigravity, Cursor, dan ekosistem agen terbuka.",
          "Tetap netral meskipun anggota tim berganti editor atau model AI.",
          "Selalu diletakkan di root repositori."
        ],
        rightTitle: "CLAUDE.md",
        rightPath: "File bawaan Claude Code",
        rightPoints: [
          "Dibaca otomatis saat Claude Code dibuka di repositori.",
          "Cukup diisi ringkasan singkat yang merujuk ke AGENTS.md.",
          "Tambahkan pengaturan khusus Claude hanya bila benar-benar diperlukan."
        ]
      },
      {
        id: "skill-prompt",
        label: "Skills vs Prompt",
        verdict: "Prompt adalah perintah sekali pakai di chat. Skill adalah paket kapabilitas reusable yang memiliki metadata trigger, batasan, referensi, dan skrip pendukung.",
        leftTitle: "Prompt Biasa",
        leftPath: "Instruksi sementara di obrolan",
        leftPoints: [
          "Diketik ulang setiap sesi baru dan hilang saat chat ditutup.",
          "Sulit di-review, diuji, atau dibagikan secara konsisten ke tim.",
          "Umumnya tidak disertai templat atau skrip verifikasi."
        ],
        rightTitle: "Agent Skill (SKILL.md)",
        rightPath: "Paket prosedur terversi di Git",
        rightPoints: [
          "Tersimpan di skills/<domain>/<slug>/ dan terlacak di Git.",
          "Menggunakan progressive disclosure: hanya dimuat saat trigger cocok.",
          "Menyatukan SKILL.md bersama references/, rules/, scripts/, dan templates/."
        ]
      }
    ],

    skillsTitle: "Apa Itu Skills dan Apa Fungsi Aslinya?",
    skillsDesc:
      "Skill bukan sekadar kumpulan prompt yang disimpan ulang. Fungsi aslinya adalah membungkus prosedur kerja spesialis menjadi modul portabel yang dapat dipicu otomatis oleh agen AI di berbagai proyek.",
    skillsBento: {
      mainTitle: "Anatomi Sebuah Skill Modular",
      mainBody:
        "Host agen modern hanya membaca frontmatter YAML (name dan description) saat startup. Ketika permintaan pengguna cocok dengan cakupan skill, barulah agen membaca SKILL.md dan dokumen pendukungnya secara bertahap (progressive disclosure).",
      mainList: [
        "SKILL.md: metadata trigger, batasan utama, langkah eksekusi, dan gerbang verifikasi.",
        "rules/: aturan singkat do-and-don't yang langsung diterapkan.",
        "references/: panduan mendalam yang hanya dibuka untuk subtugas terkait.",
        "scripts/ & templates/: skrip deterministik dan templat siap pakai."
      ],
      sideTitle: "Skill Aktif di Repositori Ini",
      sidePath: "skills/design/orrerykit-ui-design & do-and-dos-desain",
      sideBody:
        "Repositori ini memuat dua skill desain aktif: orrerykit-ui-design (arahan visual, referensi, skrip, dan templat motion) serta do-and-dos-desain (aturan inti UI/UX)."
    },
    skillsGallery: {
      title: "Galeri Skills",
      desc: "Filter skill berdasarkan kategori. Klik kartu mana saja untuk melihat cara unduh atau halaman katalognya. Batch awal memuat 16 item (grid 4x4) lalu bertambah otomatis saat di-scroll.",
      categories: [
        { id: "all", label: "Semua" },
        { id: "design", label: "Design" },
        { id: "content", label: "Content" },
        { id: "code", label: "Code" },
        { id: "architecture", label: "Architecture" },
        { id: "finance", label: "Finance" },
        { id: "other", label: "Lainnya" }
      ],
      repoLabel: "Di Repo",
      storeLabel: "Katalog Agensi.io",
      downloadCta: "Cara Unduh",
      storeCta: "Buka di Agensi.io",
      showingText: "Menampilkan",
      ofText: "dari",
      endText: "Semua skill pada kategori ini sudah ditampilkan.",
      loadingText: "Scroll ke bawah untuk memuat skill lainnya",
      items: [
        { slug: "orrerykit-ui-design", category: "design", source: "repo", path: "skills/design/orrerykit-ui-design", summary: "Arahan visual, komposisi responsif, koreografi motion, dan QA antarmuka untuk produk web." },
        { slug: "do-and-dos-desain", category: "design", source: "repo", path: "skills/design/do-and-dos-desain", summary: "Aturan inti UI/UX: tanpa scrollbar atau kontrol native, tanpa badge berlebih, rasio bento, dan hierarki baca." },
        { slug: "anti-ai-slop-ui", category: "design", source: "store", summary: "Audit antarmuka terhadap pola generik, metrik palsu, navigasi ganda, dan masalah kontras." },
        { slug: "impeccable-ui-craft", category: "design", source: "store", summary: "Penyempurnaan hierarki layout, tipografi, skala jarak, dan interaksi mikro web serta mobile." },
        { slug: "cinematic-scroll-motion", category: "design", source: "store", summary: "Animasi berbasis scroll yang reversibel, bab sticky, dan fallback reduced-motion." },
        { slug: "bahasa-marketing-copy", category: "content", source: "store", summary: "Menulis copy pemasaran, landing page, dan naskah kampanye berbahasa Indonesia secara natural." },
        { slug: "seo-content-architect", category: "content", source: "store", summary: "Menyusun kerangka artikel SEO berbasis search intent, struktur heading, dan metadata." },
        { slug: "humanizer-editorial", category: "content", source: "store", summary: "Menyunting draf bantuan AI agar formal, ringkas, dan mengalir alami tanpa gaya robotik." },
        { slug: "product-positioning-kit", category: "content", source: "store", summary: "Merumuskan ICP, diferensiasi produk, pesan halaman harga, dan argumen nilai utama." },
        { slug: "atomic-delivery-code", category: "code", source: "store", summary: "Implementasi berbasis kontrak dalam potongan vertikal kecil dengan verifikasi tes terarah." },
        { slug: "clean-code-refactor", category: "code", source: "store", summary: "Menyederhanakan kompleksitas, merapikan error handling, dan menjaga keterbacaan kode." },
        { slug: "e2e-playwright-patterns", category: "code", source: "store", summary: "Pengujian end-to-end Playwright yang stabil dengan fixture deterministik dan cek visual." },
        { slug: "web-perf-vitals", category: "code", source: "store", summary: "Audit dan optimasi LCP, INP, CLS, anggaran frame animasi, serta kebocoran memori." },
        { slug: "software-architecture-lead", category: "architecture", source: "store", summary: "Pemetaan dependensi modul, perbandingan desain, dan rencana migrasi bertahap dengan rollback." },
        { slug: "api-contract-design", category: "architecture", source: "store", summary: "Perancangan kontrak REST dan GraphQL, paginasi, versioning, dan format error RFC 9457." },
        { slug: "postgres-schema-craft", category: "architecture", source: "store", summary: "Desain tabel PostgreSQL, indeks komposit, constraint, dan analisis rencana eksekusi query." },
        { slug: "cloudflare-workers-edge", category: "architecture", source: "store", summary: "Membangun dan men-deploy API edge, Durable Objects, dan web app di Cloudflare Workers." },
        { slug: "founder-cashflow-model", category: "finance", source: "store", summary: "Proyeksi arus kas mingguan berdasarkan jeda pencairan kanal, jatuh tempo supplier, dan biaya tetap." },
        { slug: "founder-pnl-clarity", category: "finance", source: "store", summary: "Membaca laporan laba rugi bulanan, komisi platform, dan margin secara jelas bagi pemilik usaha." },
        { slug: "pricing-strategy-lab", category: "finance", source: "store", summary: "Menentukan rentang harga jual per kanal berdasarkan margin dan sensitivitas pembeli." },
        { slug: "billing-stripe-ops", category: "finance", source: "store", summary: "Implementasi checkout Stripe idempoten, siklus langganan, webhook, dan rekonsiliasi." },
        { slug: "fresh-context-recovery", category: "other", source: "store", summary: "Memulihkan status tugas secara akurat dari file repositori dan riwayat git di sesi baru." },
        { slug: "delegation-scope-gate", category: "other", source: "store", summary: "Menilai kelayakan delegasi tugas terbatas ke subagent lengkap dengan kriteria verifikasi." },
        { slug: "security-audit-context", category: "other", source: "store", summary: "Memetakan batas kepercayaan, kebersihan rahasia, dan permukaan ancaman sebelum uji keamanan." }
      ]
    },
    skillExample: {
      label: "Struktur minimal SKILL.md (spesifikasi Agent Skills)",
      code: `---\nname: orrerykit-ui-design\ndescription: Merancang dan membangun situs web, landing page, dan dashboard secara konsisten.\n---\n\n# Orrerykit UI Design\n\n## Discovery\nPastikan tujuan pengunjung, aset penting, dan aksi utama sebelum menulis kode.\n\n## Komposisi & Motion\nTetapkan token visual, breakpoint responsif, serta fallback reduced-motion.\n\n## Verifikasi\nPeriksa tampilan desktop dan mobile 360px beserta navigasi keyboard.`
    },

    matrixTitle: "Matriks Tingkat Kewajiban & Opsionalitas",
    matrixDesc:
      "Tidak semua proyek membutuhkan seluruh file sejak hari pertama. Filter berdasarkan skala proyek untuk menentukan mana yang wajib, direkomendasikan, atau opsional.",
    matrixHeaders: ["File / Folder", "Lokasi Standar", "Kewajiban", "Kapan Digunakan"],
    matrixRows: [
      {
        file: "AGENTS.md",
        location: "Root (/AGENTS.md)",
        tierKey: "mandatory",
        tier: "Wajib",
        scales: ["prototype", "production", "team"],
        when: "Setiap repositori sejak hari pertama sebagai pintu masuk semua agen AI."
      },
      {
        file: "docs/prd.md",
        location: "docs/prd.md",
        tierKey: "mandatory",
        tier: "Wajib",
        scales: ["prototype", "production", "team"],
        when: "Setiap proyek web atau aplikasi baru sebelum menulis kode."
      },
      {
        file: ".agents/rules.md",
        location: ".agents/rules.md",
        tierKey: "recommended",
        tier: "Direkomendasikan",
        scales: ["production", "team"],
        when: "Aplikasi produksi atau repo dengan aturan keamanan dan arsitektur ketat."
      },
      {
        file: ".agents/workflow.md",
        location: ".agents/workflow.md",
        tierKey: "recommended",
        tier: "Direkomendasikan",
        scales: ["production", "team"],
        when: "Proyek dengan alur uji, review, dan deploy yang berulang."
      },
      {
        file: "docs/design.md",
        location: "docs/design.md atau /DESIGN.md",
        tierKey: "recommended",
        tier: "Direkomendasikan",
        scales: ["prototype", "production", "team"],
        when: "Semua proyek yang memiliki antarmuka pengguna (web, mobile, dashboard)."
      },
      {
        file: "docs/spec.md",
        location: "docs/spec.md",
        tierKey: "recommended",
        tier: "Direkomendasikan",
        scales: ["production", "team"],
        when: "Aplikasi dengan basis data, API, autentikasi, atau state kompleks."
      },
      {
        file: "docs/progress.md",
        location: "docs/progress.md",
        tierKey: "recommended",
        tier: "Direkomendasikan",
        scales: ["prototype", "production", "team"],
        when: "Pengerjaan lintas sesi agar agen langsung memahami progres terakhir."
      },
      {
        file: "skills/<domain>/<slug>/",
        location: "skills/ atau .agents/skills/",
        tierKey: "optional",
        tier: "Opsional",
        scales: ["production", "team"],
        when: "Saat Anda memiliki alur kerja spesialis yang sering dipakai berulang."
      },
      {
        file: "CLAUDE.md",
        location: "Root (/CLAUDE.md)",
        tierKey: "optional",
        tier: "Opsional",
        scales: ["team"],
        when: "Hanya jika tim memakai Claude Code; cukup jadikan penunjuk ke AGENTS.md."
      },
      {
        file: "plan.md / tasks.md",
        location: "docs/ atau branch kerja",
        tierKey: "optional",
        tier: "Opsional",
        scales: ["team"],
        when: "Refactor besar atau sprint panjang yang melampaui kapasitas docs/progress.md."
      }
    ],

    deployTitle: "Tahapan Deploy di GitHub",
    deployDesc:
      "Repositori ini sudah dihubungkan ke https://github.com/naufallariff/runbook-skills dan dilengkapi workflow GitHub Actions (.github/workflows/deploy-pages.yml) untuk publikasi otomatis.",
    deploySteps: [
      {
        num: "01",
        title: "Periksa remote dan status file",
        desc: "Pastikan remote origin mengarah ke repositori GitHub Anda dan folder archive/ tidak ikut terdeteksi Git.",
        codeLabel: "PowerShell / Terminal",
        code: `git remote -v\ngit status -s`
      },
      {
        num: "02",
        title: "Jalankan validasi lokal (opsional dengan Node.js 22+)",
        desc: "Pastikan struktur skill dan kebersihan file lolos validasi sebelum diunggah.",
        codeLabel: "Terminal",
        code: `node --test scripts/validate-skills.test.mjs\nnode scripts/validate-skills.mjs`
      },
      {
        num: "03",
        title: "Commit dan push ke branch main",
        desc: "Simpan seluruh perubahan dengan pesan Conventional Commit lalu unggah ke GitHub.",
        codeLabel: "Terminal",
        code: `git add .\ngit commit -m "feat: add agentic planning platform and clean skill catalog"\ngit push -u origin main`
      },
      {
        num: "04",
        title: "Aktifkan GitHub Pages melalui GitHub Actions",
        desc: "Di halaman GitHub, buka Settings -> Pages -> Build and deployment -> Source, lalu pilih 'GitHub Actions'. Setiap push ke main akan otomatis memublikasikan situs ke https://naufallariff.github.io/runbook-skills/.",
        codeLabel: "URL Publik",
        code: `https://naufallariff.github.io/runbook-skills/`
      }
    ],

    footerCopy: "Runbook Skills. Referensi struktur repositori Agentic AI dan skill desain modular."
  }
};
