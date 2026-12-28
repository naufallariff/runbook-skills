(() => {
  const DATA = window.RUNBOOK_CONTENT;
  if (!DATA) return;

  const inPages = window.location.pathname.replace(/\\/g, "/").includes("/pages/");
  const rootPrefix = inPages ? "../" : "";
  const pagesPrefix = inPages ? "" : "pages/";

  const PAGE_ORDER = [
    { id: "overview", file: `${rootPrefix}index.html`, num: "01" },
    { id: "explorer", file: `${pagesPrefix}explorer.html`, num: "02" },
    { id: "entrypoints", file: `${pagesPrefix}entrypoints.html`, num: "03" },
    { id: "planning", file: `${pagesPrefix}planning.html`, num: "04" },
    { id: "overlaps", file: `${pagesPrefix}overlaps.html`, num: "05" },
    { id: "skills", file: `${pagesPrefix}skills.html`, num: "06" },
    { id: "matrix", file: `${pagesPrefix}matrix.html`, num: "07" },
    { id: "deploy", file: `${pagesPrefix}deploy.html`, num: "08" }
  ];

  const PAGE_FILE_MAP = Object.fromEntries(PAGE_ORDER.map((p) => [p.id, p.file]));
  const currentPage = document.body.dataset.page || "overview";

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const urlParams = new URLSearchParams(window.location.search);
  const visitedSet = new Set(JSON.parse(localStorage.getItem("runbook-visited") || "[]"));
  visitedSet.add(currentPage);
  localStorage.setItem("runbook-visited", JSON.stringify([...visitedSet]));

  const state = {
    lang: localStorage.getItem("runbook-lang") === "id" ? "id" : "en",
    theme:
      localStorage.getItem("runbook-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    selectedNode: urlParams.get("node") || "agents-md",
    selectedOverlap: "prd-plan",
    selectedScale: "all",
    selectedSkillCat: "all",
    galleryLimit: 16,
    activePlanIdx: 0
  };

  const RAIL_ICONS = {
    overview: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M3.5 9.2L10 3.5L16.5 9.2V16.2C16.5 16.6 16.2 17 15.7 17H4.3C3.8 17 3.5 16.6 3.5 16.2V9.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    explorer: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M3 6.2C3 5.3 3.7 4.5 4.7 4.5H8.2L9.8 6.5H15.3C16.3 6.5 17 7.2 17 8.2V14.3C17 15.3 16.3 16 15.3 16H4.7C3.7 16 3 15.3 3 14.3V6.2Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`,
    entrypoints: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><rect x="4" y="3.5" width="12" height="13" rx="2.5" stroke="currentColor" stroke-width="1.65"/><path d="M7 7.5H13M7 10.5H13M7 13.5H10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    planning: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M4 5.5H16M4 10H12M4 14.5H15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="15.5" cy="10" r="1.5" fill="currentColor"/></svg>`,
    overlaps: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><circle cx="8" cy="10" r="4.5" stroke="currentColor" stroke-width="1.65"/><circle cx="12.5" cy="10" r="4.5" stroke="currentColor" stroke-width="1.65"/></svg>`,
    skills: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M10 3L12.1 7.6L17 8.2L13.3 11.6L14.3 16.5L10 14L5.7 16.5L6.7 11.6L3 8.2L7.9 7.6L10 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    matrix: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><rect x="3.5" y="4" width="13" height="12" rx="2.5" stroke="currentColor" stroke-width="1.65"/><path d="M3.5 8.5H16.5M8.5 8.5V16" stroke="currentColor" stroke-width="1.6"/></svg>`,
    deploy: `<svg width="19" height="19" viewBox="0 0 20 20" fill="none"><path d="M10 14V4.5M10 4.5L6.5 8M10 4.5L13.5 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15.5H16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTerminalBlock(label, code, copyLabel) {
    return `
      <div class="terminal-bar">
        <div class="terminal-left">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="code-label">${escapeHtml(label)}</span>
        </div>
        <button type="button" class="copy-btn" data-copy="${escapeHtml(code)}">
          <span>${escapeHtml(copyLabel)}</span>
        </button>
      </div>
      <pre><code>${escapeHtml(code)}</code></pre>
    `;
  }

  function mountShell() {
    document.body.innerHTML = `
      <a class="skip-link" href="#main-content" data-i18n="skipLink">Skip to content</a>

      <div class="ambient-bg" aria-hidden="true">
        <div class="ambient-orb orb-1" data-parallax="0.12"></div>
        <div class="ambient-orb orb-2" data-parallax="-0.09"></div>
        <div class="ambient-orb orb-3" data-parallax="0.07"></div>
      </div>

      <aside class="icon-rail" id="sidebar" aria-label="Documentation chapters">
        <a href="${PAGE_FILE_MAP.overview}" class="rail-brand" aria-label="Runbook Home">
          <svg width="36" height="36" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="18" class="brand-bg"/>
            <path d="M20 19C20 17.8954 20.8954 17 22 17H35C40.5228 17 45 21.4772 45 27C45 31.1169 42.5122 34.6531 38.9583 36.1852L45.5 47.4C45.95 48.1714 45.3934 49.14 44.5 49.14H39.8C39.2022 49.14 38.6508 48.8178 38.3578 48.2968L32.8 38.4H26.4V47.94C26.4 48.6027 25.8627 49.14 25.2 49.14H21.2C20.5373 49.14 20 48.6027 20 47.94V19Z" class="brand-letter"/>
            <path d="M26.4 23V32.4H34.6C37.251 32.4 39.2 30.52 39.2 27.7C39.2 24.88 37.251 23 34.6 23H26.4Z" class="brand-bg"/>
            <circle cx="48.5" cy="16.5" r="5" class="brand-dot"/>
          </svg>
        </a>
        <nav class="rail-capsule" id="rail-nav" aria-label="Primary pages"></nav>
        <div class="rail-bottom">
          <a href="https://agensi.io/creators/naufalarif" target="_blank" rel="noopener noreferrer" class="rail-circle-btn rail-store-btn" aria-label="Skills Marketplace on Agensi.io">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3.5 9.5L5.2 4.5H18.8L20.5 9.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M3.5 9.5C3.5 11.1 4.8 12.2 6.3 12.2C7.8 12.2 9.1 11.1 9.1 9.5C9.1 11.1 10.4 12.2 12 12.2C13.6 12.2 14.9 11.1 14.9 9.5C14.9 11.1 16.2 12.2 17.7 12.2C19.2 12.2 20.5 11.1 20.5 9.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.5 12.2V19.5H18.5V12.2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9.8 19.5V15.5H14.2V19.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="rail-tooltip">Skills Store</span>
          </a>
        </div>
      </aside>

      <div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>
      <aside class="mobile-drawer glass-surface" id="mobile-drawer" aria-label="Mobile chapters" hidden>
        <div class="drawer-head">
          <span class="drawer-title">Runbook</span>
          <button type="button" class="icon-btn" id="drawer-close-btn" aria-label="Close menu">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        <nav class="drawer-nav" id="sidebar-nav" aria-label="Chapters"></nav>
      </aside>

      <div class="workspace-shell">
        <header class="topbar-wrap" role="banner">
          <div class="topbar glass-surface">
            <div class="topbar-left">
              <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle navigation" aria-expanded="false" aria-controls="mobile-drawer">
                <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </button>
              <a href="${PAGE_FILE_MAP.overview}" class="topbar-title-group">
                <span class="topbar-brand">Runbook</span>
                <span class="topbar-sub" id="topbar-page-crumb"></span>
              </a>
            </div>

            <div class="topbar-right">
              <button type="button" class="search-pill" id="quick-jump-btn" aria-label="Quick search">
                <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.7"/>
                  <path d="M13.2 13.2L17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                </svg>
                <span class="search-pill-text" data-i18n="searchPlaceholder">Search chapters...</span>
                <span class="search-pill-key">Ctrl K</span>
              </button>

              <div class="segmented" id="lang-switch" role="group" aria-label="Language switcher">
                <div class="segmented-thumb" aria-hidden="true"></div>
                <button type="button" class="segmented-btn" data-lang="en" aria-pressed="true">EN</button>
                <button type="button" class="segmented-btn" data-lang="id" aria-pressed="false">ID</button>
              </div>

              <button type="button" class="icon-btn topbar-theme-btn" id="theme-toggle" aria-label="Toggle color theme">
                <svg class="icon-sun" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="3.6" stroke="currentColor" stroke-width="1.65"/>
                  <path d="M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>
                </svg>
                <svg class="icon-moon" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M15.9 12.6A6.5 6.5 0 0 1 7.4 4.1a6.5 6.5 0 1 0 8.5 8.5Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>
                </svg>
              </button>

              <a class="obsidian-pill-link" href="https://github.com/naufallariff/runbook-skills" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
                </svg>
                <span class="nav-github-label">GitHub</span>
              </a>
            </div>
            <div class="read-progress" aria-hidden="true">
              <div class="read-progress-bar" id="read-progress-bar"></div>
            </div>
          </div>
        </header>

        <main class="main" id="main-content" tabindex="-1">
          <div class="main-inner">
            <div id="page-root"></div>
            <footer class="footer glass-surface">
              <div class="footer-left"><span data-i18n="footerCopy"></span></div>
              <div class="footer-links">
                <a href="${rootPrefix}README.md">README</a>
                <a href="${rootPrefix}AGENTS.md">AGENTS.md</a>
                <a href="${rootPrefix}docs/prd.md">PRD</a>
                <a href="${rootPrefix}docs/design.md">Design</a>
                <a href="https://agensi.io/creators/naufalarif" target="_blank" rel="noopener noreferrer">Agensi.io Store</a>
                <a href="https://github.com/naufallariff/runbook-skills" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </footer>
          </div>
        </main>
      </div>

      <nav class="mobile-dock" aria-label="Quick mobile navigation">
        <a href="${PAGE_FILE_MAP.overview}" class="dock-item" data-target="overview">01</a>
        <a href="${PAGE_FILE_MAP.explorer}" class="dock-item" data-target="explorer">02</a>
        <a href="${PAGE_FILE_MAP.planning}" class="dock-item" data-target="planning">04</a>
        <a href="${PAGE_FILE_MAP.overlaps}" class="dock-item" data-target="overlaps">05</a>
        <a href="${PAGE_FILE_MAP.matrix}" class="dock-item" data-target="matrix">07</a>
        <button type="button" class="dock-item dock-menu-trigger" id="dock-menu-btn" aria-label="Open menu">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        </button>
      </nav>

      <div class="command-overlay" id="command-overlay" hidden>
        <div class="command-modal glass-surface" role="dialog" aria-modal="true" aria-label="Quick navigation">
          <div class="command-input-wrap">
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.7"/>
              <path d="M13.2 13.2L17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
            <input type="search" id="command-input" class="command-input" autocomplete="off" data-i18n-placeholder="searchPlaceholder" placeholder="Search chapters..." />
            <span class="search-pill-key">Esc</span>
          </div>
          <div class="command-results" id="command-results" role="listbox"></div>
        </div>
      </div>

      <div class="sr-only" aria-live="polite" id="live-region"></div>
    `;
  }

  mountShell();

  const els = {
    html: document.documentElement,
    pageRoot: document.getElementById("page-root"),
    topbarCrumb: document.getElementById("topbar-page-crumb"),
    railNav: document.getElementById("rail-nav"),
    sidebarNav: document.getElementById("sidebar-nav"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    drawerCloseBtn: document.getElementById("drawer-close-btn"),
    dockMenuBtn: document.getElementById("dock-menu-btn"),
    langSwitch: document.getElementById("lang-switch"),
    themeToggle: document.getElementById("theme-toggle"),
    readProgressBar: document.getElementById("read-progress-bar"),
    quickJumpBtn: document.getElementById("quick-jump-btn"),
    commandOverlay: document.getElementById("command-overlay"),
    commandInput: document.getElementById("command-input"),
    commandResults: document.getElementById("command-results"),
    liveRegion: document.getElementById("live-region")
  };

  function positionSegmentedThumb(container) {
    if (!container) return;
    const active = container.querySelector('.segmented-btn[aria-pressed="true"]');
    const thumb = container.querySelector(".segmented-thumb");
    if (!active || !thumb) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  function positionOverlapIndicator() {
    const tabsBar = document.getElementById("overlap-tabs");
    const indicator = document.getElementById("overlap-indicator");
    if (!tabsBar || !indicator) return;
    const active = tabsBar.querySelector('.tab-btn[aria-selected="true"]');
    if (!active) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft - 6}px)`;
  }

  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    localStorage.setItem("runbook-theme", theme);
  }

  function bindTiltCards() {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 4;
        const rotateX = (0.5 - y) * 4;
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      const reset = () => { card.style.transform = ""; };
      card.addEventListener("pointerleave", reset);
      card.addEventListener("pointercancel", reset);
    });
  }

  function getNavItemLabel(t, pageId) {
    for (const g of t.navGroups) {
      const found = g.items.find((i) => i.id === pageId);
      if (found) return found;
    }
    return { id: pageId, num: "01", label: pageId };
  }

  function renderNavs(t) {
    const allItems = t.navGroups.flatMap((g) => g.items);
    const currentItem = getNavItemLabel(t, currentPage);
    els.topbarCrumb.textContent = `${currentItem.num} ${currentItem.label}`;
    document.title = `${currentItem.label} | Runbook`;

    els.railNav.innerHTML = allItems
      .map(
        (item) => `
        <a
          href="${PAGE_FILE_MAP[item.id]}"
          class="rail-item"
          data-target="${item.id}"
          aria-label="${escapeHtml(item.label)}"
          ${currentPage === item.id ? 'aria-current="page"' : ""}
        >
          ${RAIL_ICONS[item.id] || ""}
          <span class="rail-tooltip">${escapeHtml(item.label)}</span>
        </a>
      `
      )
      .join("");

    els.sidebarNav.innerHTML = t.navGroups
      .map(
        (group) => `
        <div class="nav-group">
          <div class="nav-group-title">${escapeHtml(group.title)}</div>
          <ul class="nav-list">
            ${group.items
              .map(
                (item) => `
              <li>
                <a
                  href="${PAGE_FILE_MAP[item.id]}"
                  class="nav-link"
                  data-target="${item.id}"
                  ${currentPage === item.id ? 'aria-current="page"' : ""}
                >
                  <span>${escapeHtml(item.label)}</span>
                  <span class="nav-num">${item.num}</span>
                </a>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");

    document.querySelectorAll(".mobile-dock .dock-item[data-target]").forEach((link) => {
      if (link.dataset.target === currentPage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function renderOverviewPage(t) {
    const visitedPct = Math.round((visitedSet.size / PAGE_ORDER.length) * 100);
    const ringOffset = (113.1 * (1 - visitedPct / 100)).toFixed(1);
    const pillarLinks = [
      PAGE_FILE_MAP.entrypoints,
      PAGE_FILE_MAP.planning,
      PAGE_FILE_MAP.explorer,
      PAGE_FILE_MAP.skills
    ];
    const heroHtml =
      state.lang === "id"
        ? `Struktur Repo & <span class="hl-pill">Planning</span> Awal Era <span class="hl-pill hl-pill-mint">Agentic AI</span>`
        : `Repository Layout & <span class="hl-pill">Planning</span> for <span class="hl-pill hl-pill-mint">Agentic AI</span>`;
    const spotTitle = state.lang === "id" ? "Peta 4 Lapisan Repo" : "4-Layer Repo Map";
    const spotDesc =
      state.lang === "id"
        ? "Setiap modul kini dipisah menjadi halaman fokus tersendiri. Klik kartu mana saja atau gunakan bilah ikon di kiri untuk mempelajari tiap lapisan."
        : "Each module lives on its own focused page. Select any card or use the left icon rail to study each repository layer.";

    els.pageRoot.innerHTML = `
      <section class="section hero reveal is-visible">
        <div class="hero-bento">
          <div class="hero-left">
            <div class="hero-statement glass-surface tilt-card">
              <h1 class="hero-title">${heroHtml}</h1>
              <p class="hero-lead justify-text">${escapeHtml(t.heroLead)}</p>
              <div class="hero-actions">
                <a href="${PAGE_FILE_MAP.explorer}" class="btn-capsule btn-obsidian">
                  <span>${escapeHtml(t.heroCtaPrimary)}</span>
                  <span class="btn-arrow-circle" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                      <path d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                </a>
                <a href="${PAGE_FILE_MAP.matrix}" class="btn-capsule btn-soft">${escapeHtml(t.heroCtaSecondary)}</a>
              </div>
            </div>

            <div class="pillar-grid">
              ${t.pillars
                .map(
                  (p, idx) => `
                <a href="${pillarLinks[idx]}" class="pillar-card pillar-link tilt-card">
                  <div class="pillar-head">
                    <span class="pillar-index">${p.num}</span>
                    <span class="pillar-arrow" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </span>
                  </div>
                  <h3>${escapeHtml(p.title)}</h3>
                  <p class="justify-text">${escapeHtml(p.desc)}</p>
                </a>
              `
                )
                .join("")}
            </div>
          </div>

          <aside class="spotlight-card tilt-card" data-parallax="-0.03">
            <div class="spotlight-top">
              <span class="spotlight-kicker">Runbook Studio</span>
              <div class="progress-ring-wrap" aria-label="Visited modules progress">
                <svg class="progress-ring" width="44" height="44" viewBox="0 0 44 44">
                  <circle class="ring-track" cx="22" cy="22" r="18" />
                  <circle class="ring-fill" cx="22" cy="22" r="18" style="stroke-dashoffset: ${ringOffset}" />
                </svg>
                <span class="ring-pct">${visitedPct}%</span>
              </div>
            </div>

            <div class="spotlight-visual" aria-hidden="true">
              <svg viewBox="0 0 280 210" fill="none" class="arch-svg">
                <rect x="28" y="14" width="224" height="40" rx="14" class="layer-1"/>
                <circle cx="52" cy="34" r="7" fill="#18181b"/>
                <rect x="70" y="28" width="94" height="12" rx="6" fill="#18181b" fill-opacity="0.82"/>
                <rect x="196" y="28" width="38" height="12" rx="6" fill="#7c3aed" fill-opacity="0.45"/>
                <rect x="28" y="64" width="224" height="40" rx="14" class="layer-2"/>
                <circle cx="52" cy="84" r="7" fill="#ff7a3d"/>
                <rect x="70" y="78" width="114" height="12" rx="6" fill="#18181b" fill-opacity="0.72"/>
                <rect x="28" y="114" width="224" height="40" rx="14" class="layer-3"/>
                <circle cx="52" cy="134" r="7" fill="#00b876"/>
                <rect x="70" y="128" width="132" height="12" rx="6" fill="#18181b" fill-opacity="0.72"/>
                <rect x="28" y="164" width="224" height="36" rx="14" class="layer-4"/>
                <circle cx="52" cy="182" r="7" fill="#0066ff"/>
                <rect x="70" y="176" width="82" height="12" rx="6" fill="#ffffff" fill-opacity="0.85"/>
              </svg>
            </div>

            <div class="spotlight-body">
              <h2 class="spotlight-title">${escapeHtml(spotTitle)}</h2>
              <p class="spotlight-desc justify-text">${escapeHtml(spotDesc)}</p>
            </div>

            <div class="spotlight-stats">
              <div class="stat-tile">
                <span class="stat-num">${String(visitedSet.size).padStart(2, "0")}/08</span>
                <span class="stat-label">${state.lang === "id" ? "Modul Dibuka" : "Modules Read"}</span>
              </div>
              <div class="stat-tile">
                <span class="stat-num">02</span>
                <span class="stat-label">${state.lang === "id" ? "Skill Aktif" : "Active Skills"}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function renderExplorerPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.explorerTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.explorerDesc)}</p>
        </div>
        <div class="explorer-shell">
          <div class="explorer-tree" role="tree" id="repo-tree" aria-label="Repository structure"></div>
          <div class="explorer-detail-wrap" id="repo-detail" aria-live="polite"></div>
        </div>
      </section>
    `;

    const treeEl = document.getElementById("repo-tree");
    const detailEl = document.getElementById("repo-detail");

    const paintExplorer = () => {
      treeEl.innerHTML = t.treeNodes
        .map((node) => {
          if (node.type === "folder") {
            return `<div class="tree-folder" role="presentation">${escapeHtml(node.label)}</div>`;
          }
          const selected = node.id === state.selectedNode;
          return `
            <button type="button" role="treeitem" class="tree-item ${node.indent ? "indent" : ""}" data-node="${node.id}" aria-selected="${selected ? "true" : "false"}">
              <span>${escapeHtml(node.label)}</span>
              <span class="tree-tier-dot ${node.tierKey}" aria-hidden="true"></span>
            </button>
          `;
        })
        .join("");

      const active = t.treeNodes.find((n) => n.id === state.selectedNode) || t.treeNodes[1];
      detailEl.innerHTML = `
        <div class="explorer-detail glass-surface">
          <div class="detail-header">
            <span class="detail-path">${escapeHtml(active.location)}</span>
            <span class="detail-tier">${escapeHtml(active.tier)}</span>
          </div>
          <p class="detail-summary justify-text">${escapeHtml(active.summary)}</p>
          <div class="detail-meta-grid">
            <div>
              <div class="detail-meta-label">${escapeHtml(t.explorerLabels.aliases)}</div>
              <div class="detail-meta-value">${escapeHtml(active.aliases)}</div>
            </div>
            <div>
              <div class="detail-meta-label">${escapeHtml(t.explorerLabels.audience)}</div>
              <div class="detail-meta-value">${escapeHtml(active.audience)}</div>
            </div>
          </div>
        </div>
        <div class="terminal-window">
          ${renderTerminalBlock(active.exampleLabel, active.example, t.copy)}
        </div>
      `;
    };

    paintExplorer();
    treeEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tree-item");
      if (!btn || btn.dataset.node === state.selectedNode) return;
      state.selectedNode = btn.dataset.node;
      paintExplorer();
    });
  }

  function renderEntrypointsPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.entrypointsTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.entrypointsDesc)}</p>
        </div>
        <div class="two-col">
          ${t.entrypointsCards
            .map(
              (c, idx) => `
            <article class="info-panel ${idx === 0 ? "info-panel-dark" : "info-panel-lavender"} tilt-card">
              <h3>${escapeHtml(c.title)}</h3>
              <span class="panel-path">${escapeHtml(c.path)}</span>
              <p class="justify-text">${escapeHtml(c.body)}</p>
              <ul class="clean-list">
                ${c.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </article>
          `
            )
            .join("")}
        </div>
        <div class="terminal-window">
          ${renderTerminalBlock(t.agentsExample.label, t.agentsExample.code, t.copy)}
        </div>
      </section>
    `;
  }

  let planObserver = null;
  function renderPlanningPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.planningTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.planningDesc)}</p>
        </div>

        <div class="sticky-planning-layout">
          <div class="planning-sticky-stage">
            <div class="stage-card">
              <div class="stage-step-big" id="stage-step-big">01</div>
              <div class="stage-file-label" id="stage-file-label"></div>
              <h3 class="stage-heading" id="stage-heading"></h3>
              <div class="stage-bars" aria-hidden="true">
                <span class="stage-bar" data-stage-bar="0"></span>
                <span class="stage-bar" data-stage-bar="1"></span>
                <span class="stage-bar" data-stage-bar="2"></span>
                <span class="stage-bar" data-stage-bar="3"></span>
              </div>
            </div>
          </div>

          <ol class="sequence-stack" id="planning-sequence">
            ${t.planningSequence
              .map(
                (s, idx) => `
              <li class="sequence-item tilt-card" data-plan-idx="${idx}">
                <div class="seq-top">
                  <span class="seq-step">${escapeHtml(s.step)}</span>
                  <span class="seq-file">${escapeHtml(s.file)}</span>
                </div>
                <h3>${escapeHtml(s.title)}</h3>
                <p class="justify-text">${escapeHtml(s.desc)}</p>
              </li>
            `
              )
              .join("")}
          </ol>
        </div>

        <div class="design-location-box tilt-card">
          <h3>${escapeHtml(t.designLocationBox.title)}</h3>
          <p class="justify-text">${escapeHtml(t.designLocationBox.p1)}</p>
          <p class="justify-text">${escapeHtml(t.designLocationBox.p2)}</p>
        </div>
      </section>
    `;

    const updateStage = (idx) => {
      const step = t.planningSequence[idx] || t.planningSequence[0];
      state.activePlanIdx = idx;
      document.getElementById("stage-step-big").textContent = String(idx + 1).padStart(2, "0");
      document.getElementById("stage-file-label").textContent = step.file;
      document.getElementById("stage-heading").textContent = step.title;
      document.querySelectorAll("[data-stage-bar]").forEach((bar) => {
        bar.classList.toggle("is-active", Number(bar.dataset.stageBar) <= idx);
      });
      document.querySelectorAll(".sequence-item").forEach((item, i) => {
        item.classList.toggle("is-current", i === idx);
      });
    };

    updateStage(state.activePlanIdx);
    if (planObserver) planObserver.disconnect();
    planObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-plan-idx"));
            if (!Number.isNaN(idx)) updateStage(idx);
          }
        });
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: 0.1 }
    );
    document.querySelectorAll(".sequence-item").forEach((el) => planObserver.observe(el));
  }

  function renderOverlapsPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.overlapsTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.overlapsDesc)}</p>
        </div>
        <div class="tabs-bar" id="overlap-tabs" role="tablist" aria-label="Concept comparisons">
          <div class="tabs-indicator" id="overlap-indicator" aria-hidden="true"></div>
        </div>
        <div class="overlap-panel" id="overlap-panel" role="tabpanel"></div>
      </section>
    `;

    const tabsEl = document.getElementById("overlap-tabs");
    const panelEl = document.getElementById("overlap-panel");

    const paintOverlaps = () => {
      tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.remove());
      t.overlaps.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn";
        btn.setAttribute("role", "tab");
        btn.dataset.overlap = item.id;
        btn.setAttribute("aria-selected", item.id === state.selectedOverlap ? "true" : "false");
        btn.textContent = item.label;
        tabsEl.appendChild(btn);
      });

      const active = t.overlaps.find((o) => o.id === state.selectedOverlap) || t.overlaps[0];
      panelEl.innerHTML = `
        <p class="overlap-verdict justify-text">${escapeHtml(active.verdict)}</p>
        <div class="two-col">
          <article class="info-panel info-panel-lavender tilt-card">
            <h3>${escapeHtml(active.leftTitle)}</h3>
            <span class="panel-path">${escapeHtml(active.leftPath)}</span>
            <ul class="clean-list">
              ${active.leftPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
          </article>
          <article class="info-panel info-panel-mint tilt-card">
            <h3>${escapeHtml(active.rightTitle)}</h3>
            <span class="panel-path">${escapeHtml(active.rightPath)}</span>
            <ul class="clean-list">
              ${active.rightPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
          </article>
        </div>
      `;
      bindTiltCards();
      requestAnimationFrame(positionOverlapIndicator);
    };

    paintOverlaps();
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn || btn.dataset.overlap === state.selectedOverlap) return;
      state.selectedOverlap = btn.dataset.overlap;
      paintOverlaps();
    });
  }

  let galleryObserver = null;
  function renderSkillsPage(t) {
    const g = t.skillsGallery;
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.skillsTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.skillsDesc)}</p>
        </div>

        <div class="bento-skills">
          <article class="info-panel glass-surface tilt-card">
            <h3>${escapeHtml(t.skillsBento.mainTitle)}</h3>
            <p class="justify-text">${escapeHtml(t.skillsBento.mainBody)}</p>
            <ul class="clean-list">
              ${t.skillsBento.mainList.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}
            </ul>
          </article>
          <article class="info-panel info-panel-dark tilt-card">
            <h3>${escapeHtml(t.skillsBento.sideTitle)}</h3>
            <span class="panel-path">${escapeHtml(t.skillsBento.sidePath)}</span>
            <p class="justify-text">${escapeHtml(t.skillsBento.sideBody)}</p>
          </article>
        </div>

        <div class="gallery-block">
          <div class="section-head gallery-head">
            <h2>${escapeHtml(g.title)}</h2>
            <p class="section-desc justify-text">${escapeHtml(g.desc)}</p>
          </div>

          <div class="tabs-bar gallery-tabs" id="gallery-tabs" role="tablist" aria-label="Skill categories">
            <div class="tabs-indicator" id="gallery-indicator" aria-hidden="true"></div>
          </div>

          <div class="gallery-grid" id="gallery-grid"></div>
          <div class="gallery-status" id="gallery-status"></div>
          <div class="gallery-sentinel" id="gallery-sentinel" aria-hidden="true"></div>
        </div>

        <div class="terminal-window">
          ${renderTerminalBlock(t.skillExample.label, t.skillExample.code, t.copy)}
        </div>
      </section>

      <div class="command-overlay" id="skill-modal-overlay" hidden>
        <div class="command-modal skill-modal glass-surface" role="dialog" aria-modal="true" aria-label="Skill download guide">
          <div class="skill-modal-head">
            <div>
              <h3 class="skill-modal-title" id="skill-modal-title"></h3>
              <span class="skill-modal-meta" id="skill-modal-meta"></span>
            </div>
            <button type="button" class="icon-btn" id="skill-modal-close" aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="skill-modal-body" id="skill-modal-body"></div>
        </div>
      </div>
    `;

    const tabsEl = document.getElementById("gallery-tabs");
    const indicatorEl = document.getElementById("gallery-indicator");
    const gridEl = document.getElementById("gallery-grid");
    const statusEl = document.getElementById("gallery-status");
    const sentinelEl = document.getElementById("gallery-sentinel");
    const modalOverlay = document.getElementById("skill-modal-overlay");
    const modalTitle = document.getElementById("skill-modal-title");
    const modalMeta = document.getElementById("skill-modal-meta");
    const modalBody = document.getElementById("skill-modal-body");
    const modalClose = document.getElementById("skill-modal-close");
    let lastTrigger = null;

    const positionGalleryIndicator = () => {
      const active = tabsEl.querySelector('.tab-btn[aria-selected="true"]');
      if (!active || !indicatorEl) return;
      indicatorEl.style.width = `${active.offsetWidth}px`;
      indicatorEl.style.transform = `translateX(${active.offsetLeft - 6}px)`;
    };

    const getFiltered = () =>
      state.selectedSkillCat === "all"
        ? g.items
        : g.items.filter((it) => it.category === state.selectedSkillCat);

    const openSkillModal = (item, trigger) => {
      lastTrigger = trigger;
      modalTitle.textContent = item.slug;
      const catObj = g.categories.find((c) => c.id === item.category);
      modalMeta.textContent = `${catObj ? catObj.label : item.category} / ${item.source === "repo" ? g.repoLabel : g.storeLabel}`;

      if (item.source === "repo") {
        const cliCmd = `npx skills add naufallariff/runbook-skills --skill ${item.slug}`;
        const sparseCmd = `git clone --filter=blob:none --sparse https://github.com/naufallariff/runbook-skills.git\ncd runbook-skills\ngit sparse-checkout set ${item.path}`;
        modalBody.innerHTML = `
          <p class="justify-text">${escapeHtml(item.summary)}</p>
          <div class="terminal-window">
            ${renderTerminalBlock("Skills CLI", cliCmd, t.copy)}
          </div>
          <div class="terminal-window">
            ${renderTerminalBlock("Git Sparse Download", sparseCmd, t.copy)}
          </div>
        `;
      } else {
        modalBody.innerHTML = `
          <p class="justify-text">${escapeHtml(item.summary)}</p>
          <div class="skill-modal-actions">
            <a href="https://agensi.io/creators/naufalarif" target="_blank" rel="noopener noreferrer" class="btn-capsule btn-obsidian">
              <span>${escapeHtml(g.storeCta)}</span>
              <span class="btn-arrow-circle" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </a>
          </div>
        `;
      }
      modalOverlay.hidden = false;
      requestAnimationFrame(() => modalClose.focus());
    };

    const closeSkillModal = () => {
      modalOverlay.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    };

    const paintGrid = () => {
      const filtered = getFiltered();
      const visible = filtered.slice(0, state.galleryLimit);

      gridEl.innerHTML = visible
        .map((item) => {
          const catObj = g.categories.find((c) => c.id === item.category);
          const isRepo = item.source === "repo";
          return `
            <button type="button" class="skill-card glass-surface tilt-card cat-${item.category}" data-slug="${escapeHtml(item.slug)}">
              <div class="skill-card-top">
                <span class="skill-cat-label"><span class="skill-dot dot-${item.category}" aria-hidden="true"></span>${escapeHtml(catObj ? catObj.label : item.category)}</span>
                <span class="skill-source-text ${isRepo ? "is-repo" : ""}">${escapeHtml(isRepo ? g.repoLabel : g.storeLabel)}</span>
              </div>
              <h3 class="skill-card-title">${escapeHtml(item.slug)}</h3>
              <p class="skill-card-desc justify-text">${escapeHtml(item.summary)}</p>
              <span class="skill-card-action">${escapeHtml(isRepo ? g.downloadCta : g.storeCta)}</span>
            </button>
          `;
        })
        .join("");

      const hasMore = visible.length < filtered.length;
      statusEl.textContent = hasMore
        ? `${g.showingText} ${visible.length} ${g.ofText} ${filtered.length} (${g.loadingText})`
        : `${g.showingText} ${visible.length} ${g.ofText} ${filtered.length}. ${g.endText}`;
      bindTiltCards();
    };

    const paintTabs = () => {
      tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.remove());
      g.categories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn";
        btn.setAttribute("role", "tab");
        btn.dataset.cat = cat.id;
        btn.setAttribute("aria-selected", cat.id === state.selectedSkillCat ? "true" : "false");
        btn.textContent = cat.label;
        tabsEl.appendChild(btn);
      });
      requestAnimationFrame(positionGalleryIndicator);
    };

    paintTabs();
    paintGrid();

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn || btn.dataset.cat === state.selectedSkillCat) return;
      state.selectedSkillCat = btn.dataset.cat;
      state.galleryLimit = 16;
      paintTabs();
      paintGrid();
    });

    gridEl.addEventListener("click", (e) => {
      const card = e.target.closest(".skill-card");
      if (!card) return;
      const item = g.items.find((it) => it.slug === card.dataset.slug);
      if (item) openSkillModal(item, card);
    });

    modalClose.addEventListener("click", closeSkillModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeSkillModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalOverlay.hidden) closeSkillModal();
    });

    if (galleryObserver) galleryObserver.disconnect();
    galleryObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const filtered = getFiltered();
          if (state.galleryLimit < filtered.length) {
            state.galleryLimit = Math.min(filtered.length, state.galleryLimit + 8);
            paintGrid();
          }
        });
      },
      { rootMargin: "120px 0px" }
    );
    galleryObserver.observe(sentinelEl);
  }

  function renderMatrixPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.matrixTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.matrixDesc)}</p>
        </div>
        <div class="segmented scale-filter" id="scale-filter" role="group" aria-label="Project scale filter">
          <div class="segmented-thumb" aria-hidden="true"></div>
          <button type="button" class="segmented-btn" data-scale="all" aria-pressed="${state.selectedScale === "all"}">${escapeHtml(t.scaleAll)}</button>
          <button type="button" class="segmented-btn" data-scale="prototype" aria-pressed="${state.selectedScale === "prototype"}">${escapeHtml(t.scalePrototype)}</button>
          <button type="button" class="segmented-btn" data-scale="production" aria-pressed="${state.selectedScale === "production"}">${escapeHtml(t.scaleProduction)}</button>
          <button type="button" class="segmented-btn" data-scale="team" aria-pressed="${state.selectedScale === "team"}">${escapeHtml(t.scaleTeam)}</button>
        </div>
        <div class="table-wrap glass-surface">
          <table class="matrix-table" id="matrix-table"></table>
        </div>
      </section>
    `;

    const filterEl = document.getElementById("scale-filter");
    const tableEl = document.getElementById("matrix-table");
    const [hFile, hLoc, hTier, hWhen] = t.matrixHeaders;

    const paintTable = () => {
      tableEl.innerHTML = `
        <thead>
          <tr>
            <th scope="col">${escapeHtml(hFile)}</th>
            <th scope="col">${escapeHtml(hLoc)}</th>
            <th scope="col">${escapeHtml(hTier)}</th>
            <th scope="col" class="col-when">${escapeHtml(hWhen)}</th>
          </tr>
        </thead>
        <tbody>
          ${t.matrixRows
            .map((row) => {
              const match = state.selectedScale === "all" || row.scales.includes(state.selectedScale);
              return `
                <tr class="${match ? "" : "is-dimmed"}">
                  <td><span class="matrix-file">${escapeHtml(row.file)}</span></td>
                  <td>${escapeHtml(row.location)}</td>
                  <td><span class="tier-text-${row.tierKey}">${escapeHtml(row.tier)}</span></td>
                  <td class="col-when">${escapeHtml(row.when)}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      `;
    };

    paintTable();
    requestAnimationFrame(() => positionSegmentedThumb(filterEl));
    filterEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".segmented-btn");
      if (!btn || btn.dataset.scale === state.selectedScale) return;
      state.selectedScale = btn.dataset.scale;
      filterEl.querySelectorAll(".segmented-btn").forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.scale === state.selectedScale ? "true" : "false");
      });
      positionSegmentedThumb(filterEl);
      paintTable();
    });
  }

  function renderDeployPage(t) {
    els.pageRoot.innerHTML = `
      <section class="section page-section reveal is-visible">
        <div class="section-head">
          <h1>${escapeHtml(t.deployTitle)}</h1>
          <p class="section-desc justify-text">${escapeHtml(t.deployDesc)}</p>
        </div>
        <ol class="deploy-grid">
          ${t.deploySteps
            .map(
              (s) => `
            <li class="deploy-step">
              <div>
                <div class="deploy-step-head">
                  <span class="deploy-num">${s.num}</span>
                  <h3>${escapeHtml(s.title)}</h3>
                </div>
                <p class="justify-text">${escapeHtml(s.desc)}</p>
              </div>
              <div class="terminal-window">
                ${renderTerminalBlock(s.codeLabel, s.code, t.copy)}
              </div>
            </li>
          `
            )
            .join("")}
        </ol>
      </section>
    `;
  }

  function renderCommandResults(query = "") {
    const t = DATA[state.lang];
    const q = query.trim().toLowerCase();
    const items = [];

    t.navGroups.forEach((g) => {
      g.items.forEach((it) => {
        if (!q || it.label.toLowerCase().includes(q) || g.title.toLowerCase().includes(q)) {
          items.push({ href: PAGE_FILE_MAP[it.id], label: it.label, meta: `${it.num} ${g.title}` });
        }
      });
    });

    t.treeNodes.forEach((n) => {
      if (n.type === "folder") return;
      if (!q || n.label.toLowerCase().includes(q) || n.location.toLowerCase().includes(q)) {
        items.push({ href: `${PAGE_FILE_MAP.explorer}?node=${encodeURIComponent(n.id)}`, label: n.label, meta: n.location });
      }
    });

    els.commandResults.innerHTML = items
      .map(
        (item) => `
        <a href="${item.href}" class="command-item" role="option">
          <span>${escapeHtml(item.label)}</span>
          <span class="command-item-meta">${escapeHtml(item.meta)}</span>
        </a>
      `
      )
      .join("");
  }

  function renderAll() {
    const t = DATA[state.lang];
    els.html.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (t[key] !== undefined) node.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) node.setAttribute("placeholder", t[key]);
    });

    els.langSwitch.querySelectorAll(".segmented-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    renderNavs(t);

    const renderers = {
      overview: renderOverviewPage,
      explorer: renderExplorerPage,
      entrypoints: renderEntrypointsPage,
      planning: renderPlanningPage,
      overlaps: renderOverlapsPage,
      skills: renderSkillsPage,
      matrix: renderMatrixPage,
      deploy: renderDeployPage
    };
    (renderers[currentPage] || renderOverviewPage)(t);

    renderCommandResults("");
    bindTiltCards();

    requestAnimationFrame(() => {
      positionSegmentedThumb(els.langSwitch);
      positionSegmentedThumb(document.getElementById("scale-filter"));
      positionOverlapIndicator();
    });
  }

  function setupScrollAndParallax() {
    let ticking = false;
    const onFrame = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      els.readProgressBar.style.width = `${pct}%`;

      if (!prefersReducedMotion() && window.innerWidth > 1120) {
        document.querySelectorAll("[data-parallax]").forEach((node) => {
          const speed = Number(node.getAttribute("data-parallax")) || 0;
          const offset = Math.max(-72, Math.min(72, scrollY * speed));
          node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      }
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onFrame);
        }
      },
      { passive: true }
    );
    onFrame();
  }

  function setupEvents() {
    els.langSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest(".segmented-btn");
      if (!btn || btn.dataset.lang === state.lang) return;
      state.lang = btn.dataset.lang;
      localStorage.setItem("runbook-lang", state.lang);
      renderAll();
    });

    const toggleTheme = (e) => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      const btn = els.themeToggle;
      const rect = btn ? btn.getBoundingClientRect() : null;
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
      const y = rect ? rect.top + rect.height / 2 : 48;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      if (prefersReducedMotion() || typeof document.startViewTransition !== "function") {
        applyTheme(nextTheme);
        return;
      }

      // Soft radial light pulse ring emanating from the toggle
      const pulse = document.createElement("div");
      pulse.className = "theme-light-pulse";
      pulse.style.left = `${x}px`;
      pulse.style.top = `${y}px`;
      pulse.style.width = `${endRadius * 2}px`;
      pulse.style.height = `${endRadius * 2}px`;
      pulse.style.background =
        nextTheme === "light"
          ? "radial-gradient(circle, rgba(255,255,255,0) 64%, rgba(255,248,214,0.55) 86%, rgba(167,139,250,0.28) 100%)"
          : "radial-gradient(circle, rgba(0,0,0,0) 64%, rgba(139,92,246,0.38) 88%, rgba(59,130,246,0.22) 100%)";
      document.body.appendChild(pulse);
      pulse
        .animate(
          [
            { transform: "translate(-50%, -50%) scale(0)", opacity: 0.78 },
            { transform: "translate(-50%, -50%) scale(1.04)", opacity: 0 }
          ],
          { duration: 820, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        )
        .finished.finally(() => pulse.remove());

      const transition = document.startViewTransition(() => {
        applyTheme(nextTheme);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 780,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      });
    };
    els.themeToggle.addEventListener("click", toggleTheme);

    const openDrawer = () => {
      els.mobileDrawer.hidden = false;
      els.sidebarBackdrop.hidden = false;
      els.mobileMenuBtn.setAttribute("aria-expanded", "true");
    };
    const closeDrawer = () => {
      els.mobileDrawer.hidden = true;
      els.sidebarBackdrop.hidden = true;
      els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    };
    const toggleDrawer = () => (els.mobileDrawer.hidden ? openDrawer() : closeDrawer());

    els.mobileMenuBtn.addEventListener("click", toggleDrawer);
    els.dockMenuBtn.addEventListener("click", toggleDrawer);
    els.drawerCloseBtn.addEventListener("click", closeDrawer);
    els.sidebarBackdrop.addEventListener("click", closeDrawer);

    const openCmd = () => {
      els.commandOverlay.hidden = false;
      els.commandInput.value = "";
      renderCommandResults("");
      requestAnimationFrame(() => els.commandInput.focus());
    };
    const closeCmd = () => {
      els.commandOverlay.hidden = true;
      els.quickJumpBtn.focus();
    };

    els.quickJumpBtn.addEventListener("click", openCmd);
    els.commandOverlay.addEventListener("click", (e) => {
      if (e.target === els.commandOverlay) closeCmd();
    });
    els.commandInput.addEventListener("input", (e) => renderCommandResults(e.target.value));

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.commandOverlay.hidden) openCmd();
        else closeCmd();
      } else if (e.key === "Escape") {
        if (!els.commandOverlay.hidden) closeCmd();
        else if (!els.mobileDrawer.hidden) closeDrawer();
      }
    });

    document.addEventListener("click", async (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      const text = btn.getAttribute("data-copy") || "";
      const t = DATA[state.lang];
      try {
        await navigator.clipboard.writeText(text);
        const span = btn.querySelector("span");
        if (span) span.textContent = t.copied;
        els.liveRegion.textContent = t.copied;
        setTimeout(() => {
          if (span) span.textContent = DATA[state.lang].copy;
        }, 1600);
      } catch {
        // Clipboard unavailable
      }
    });

    window.addEventListener("resize", () => {
      positionSegmentedThumb(els.langSwitch);
      positionSegmentedThumb(document.getElementById("scale-filter"));
      positionOverlapIndicator();
      if (window.innerWidth > 1120 && !els.mobileDrawer.hidden) closeDrawer();
    });
  }

  applyTheme(state.theme);
  renderAll();
  setupEvents();
  setupScrollAndParallax();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      positionSegmentedThumb(els.langSwitch);
      positionSegmentedThumb(document.getElementById("scale-filter"));
      positionOverlapIndicator();
    });
  }
})();
