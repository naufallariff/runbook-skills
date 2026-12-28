# Design System (`docs/design.md`)

Visual, typographic, layout, and motion specification for the Runbook Skills learning platform. Combines **Soft Apple Neobrutalism**, **Glossy Liquid Glass**, **Big Typography**, and floating borderless rounded surfaces.

## 1. Visual Direction

- **Surface Philosophy**: Borderless floating rounded surfaces (`border: 0`, `border-radius: 24px–32px`) elevated by a dual shadow system: a soft tactile offset floor shadow (`0 6px 0 rgba(15, 23, 42, 0.055)`) plus diffused ambient depth (`0 22px 48px -14px rgba(15, 23, 42, 0.11)`).
- **Glossy Glass Sheen**: Translucent glass panels (`backdrop-filter: saturate(200%) blur(28px)`) with a crisp top specular rim (`inset 0 1.5px 0 rgba(255, 255, 255, 0.92)`) and subtle pointer-tracking light reflection.
- **Ambient Canvas**: Pure white dotted canvas (`#ffffff`) in light mode and pure black dotted canvas (`#000000`) in dark mode, with whisper-thin radial glow behind liquid glass panels.
- **60 / 30 / 10 Color Ratio (Coolors Palette `#3A86FF` / `#8338EC` / `#FF006E` / `#FFBE0B` / `#FB5607`)**:
  - 60% Neutral Canvas (`#ffffff` / `#000000`) + Primary Ink (`#14151a` / `#f5f7fb`).
  - 30% Translucent Liquid Glass & Obsidian (`#18181b`) surfaces.
  - 10% Controlled Palette Weights: Blue `#3a86ff` (primary), Violet `#8338ec` (secondary), Pink `#ff006e` (mandatory/semantic), Yellow `#ffbe0b` (light accent), Orange `#fb5607` (minimal micro-accent).
- **Layout & Bento Ratios**: Golden Ratio (`1.618:1`) Hero Bento, 12-column grid tracks (`4:8` / `1:2` Explorer, `5:7` Sticky Planning, `8:4` / `2:1` Skills, `6:6` / `1:1` Comparisons) on an `8px` spatial rhythm.

## 2. Typography & Alignment

- **Display & UI**: Apple system font stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text"`) paired with `Source Sans 3` (weights `400, 500, 600, 700, 800`) and `font-variant-numeric: tabular-nums`.
- **Zero Monospace in UI**: File paths, labels, tables, and navigation strictly use the sans-serif UI typeface.
- **Terminal / Code Blocks Only**: `Fira Code` with ligatures (`"liga" 1`) is restricted exclusively to `<pre>` / `<code>` terminal specimens.
- **Big Typography Scale**:
  - Hero Display (H1): `clamp(2.85rem, 5.4vw, 4.65rem)`, line-height `1.03`
  - Section Heading (H2): `clamp(1.95rem, 3.2vw, 2.85rem)`, line-height `1.1`
  - Card Heading (H3): `1.2rem`, weight `700`
- **Alignment Rule**: Headings and labels are strictly left-aligned; all narrative paragraphs use justified alignment (`text-align: justify; text-justify: inter-word; hyphens: auto;`).

## 3. Spacing, Ratios & Layout

- **Generous Spacing**: `4px` base grid; section vertical rhythm `76px–92px`, card internal padding `28px–36px`, grid gaps `24px–28px`.
- **Floating Shell**:
  - Floating rounded frosted navbar (`margin: 14px 20px 0`, `border-radius: 22px`, `height: 60px`).
  - Floating rounded glass sidebar (`280px` width on desktop, spring drawer on `<1080px`, plus thumb-friendly floating mobile dock).
  - Main reading canvas (`max-width: 1060px`).
- **Bento Ratios**: `2:1`, `3:2`, and `1:1` grids with balanced internal proportions.

## 4. Motion & Interaction Architecture

- **Apple Deceleration Curve**: `cubic-bezier(0.22, 1, 0.36, 1)`
- **Tactile Spring Curve**: `cubic-bezier(0.18, 0.89, 0.32, 1.12)`
- **Interactive Motion**:
  - Pointer-following glossy specular sheen + bounded 3D magnetic tilt (`max 3deg`) on major floating cards (fine pointer only).
  - Staggered baseline reveal (`60ms` interval) via `IntersectionObserver`.
  - Sliding segmented pill indicators (language switch, scale filter, overlap tabs).
  - Keyboard-accessible Quick Jump command palette (`Ctrl+K` / `Cmd+K`).
  - Tactile soft-neobrutalist press sink (`translateY(2px)`) and hover lift (`translateY(-4px)`).
- **Reduced Motion & Hygiene**: Full `@media (prefers-reduced-motion: reduce)` fallback; zero native scrollbars; zero `transition: all` or `100vw`.
