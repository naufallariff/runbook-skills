---
name: do-and-dos-desain
description: "Core UI/UX design rules for ShelfUI and all products: concise visual-first interfaces, zero native browser controls or scrollbars, no eyebrows or badge pills, minimal borders/gradients, free continuous pointer scrolling, Priority+ adaptive tables, precision bento grid ratios, and human reading-pattern psychology."
---

# Do and Don'ts Design Standard

Follow these rules whenever designing, building, or reviewing any web interface, landing page, or dashboard.

## Layout, Hierarchy & Visuals

DO:
- Structure every landing page with at least 5 to 6 distinct, well-paced sections (or more) so the narrative flows completely from hero to closing action.
- Keep copy short, clear, and to the point; replace long paragraphs with diagrams, charts, visual comparisons, and concise labels.
- Use floating elevation, soft layered shadows, and generous whitespace (`4px` grid multiples: `4, 8, 12, 16, 24, 32, 48, 64`) to separate sections.
- Design around human reading patterns (F-pattern, Z-pattern, visual chunking, and progressive disclosure) so the eye knows where to land first.
- Use precision Bento Grid ratios (`2:1`, `3:2`, `1:1`, `1:2` on a clean 12-column track) so modules align with mathematical balance.
- Build rich, interactive modules with real filtering, live state updates, and view switching.

Don'ts:
- Don't add eyebrow text above headings (no small uppercase kicker lines).
- Don't use decorative badge pills or status chips on cards and headers.
- Don't stack card inside card (avoid card-on-card nesting unless the top card itself is the primary interactive content).
- Don't overuse hairline dividers, `<hr>` lines, boxes, or borders (unless the product explicitly uses a boxed editorial style).
- Don't use gradients unless the design reference or user explicitly asks for them, or the gradient is essential to the visual system.

## Controls, Inputs & Tables

DO:
- Build 100% custom UI controls (custom dropdowns, switches, checkboxes, date/time pickers) styled to match the product palette.
- Hide all scrollbars completely across the page and inside every scroll container (`scrollbar-width: none; -ms-overflow-style: none;` and `::-webkit-scrollbar, ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }`).
- Use free continuous horizontal scrolling with pointer grab/drag and smooth momentum inertia instead of rigid pagination.
- Style searchbars and dropdowns with clean surfaces that match the theme, and place focus indicators cleanly on the outer container (`:focus-visible`) rather than harsh inner input borders.
- Use **Priority+ adaptive responsive tables** so table columns, density, and layout reshape cleanly across desktop, tablet, and `360px` mobile screens.

Don'ts:
- Don't leave any native browser UI controls exposed (`<select>`, native checkboxes/radios, `<input type="date">`, `datetime-local`, or OS scrollbar arrows/tracks).
- Don't show any visible scrollbar anywhere in the interface.
- Don't use dull grey backgrounds on searchbars or dropdowns, and don't put harsh `onfocus` outlines inside text inputs.
- Don't use pagination buttons where free continuous horizontal scrolling works better.

## Motion & Craft

DO:
- Use subtle, smooth micro-interactions (hover lift, spring settling, state transitions) as the baseline for utility products.
- Use rich, expressive, and interactive animations (3D depth, scroll-scrubbing, clip-path morphs, kinetic typography, interactive decks) for colorful and creative websites.
- Always provide `@media (prefers-reduced-motion: reduce)` fallbacks.

Don'ts:
- Don't ship static, lifeless pages without tactile pointer feedback.
- Don't use `transition: all`, `100vw`, or monospace fonts on UI labels (use `font-variant-numeric: tabular-nums` on the sans face).
