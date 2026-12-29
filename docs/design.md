# Design Guide

Visual, layout, and motion standards for the `runbook-skills` dashboard.

## 1. Layout & Responsiveness

- **Typography**: System UI font stack (`16px` body), `tabular-nums`, left-aligned paragraphs capped at `72ch`, and monospace restricted to code blocks.
- **Desktop (`> 980px`)**: Floating left navigation rail, `80px` top header (brand, search, language, theme), hero + progress row, three lesson cards, and up to two skill previews on Home. Lesson pages pair a flexible reader with a narrower syllabus.
- **Tablet & Mobile (`<= 980px`)**: Remove the secondary syllabus rail. At `<= 860px`, move navigation to a centered three-item bottom dock (`Home`, `Modules`, `Saved`) and hide desktop-only external links. At `<= 640px`, switch lesson cards to compact rows.
- **Requirements Matrix**: Uses container width — full 4-column table above `820px`, compact inline priority at `481–820px`, and stacked disclosure rows below `481px`.

## 2. Visual Identity & Color

- **Brand**: Lavender smiling book icon (`assets/favicon.svg`) in the header and browser tab; full wordmark (`assets/logo.svg`) in `README.md`.
- **Color Separation**: Page surface (`--paper`, `--panel`, `--ink`) adapts to light/dark themes independently from the dark ink (`--card-ink`) used on pastel cards (`--purple`, `--apricot`, `--mint`, `--rose`, `--sky`, `--lemon`).
- **Clean Surfaces**: Flat solid navigation accents, subtle dotted canvas, visible high-contrast focus rings, `44px` minimum touch targets, no decorative badges, no card-in-card nesting, and no visible native scrollbars.

## 3. Task-Based Module Layouts

| Module | Layout |
| --- | --- |
| Repository Layout | Interactive file tree + `AGENTS.md` / host instruction comparison |
| Project Planning | Step-by-step timeline + concept comparison columns |
| Requirements | Responsive 10-row table / disclosure list with stage filters |
| GitHub Deployment | Sequential disclosure steps with copyable commands |
| Agentic Management | Topic switcher (architecture, delegation, memory, optional vision) |
| Skills Gallery | Standalone view with local search, task filter, and per-skill install guide |

## 4. Motion Contract

- **First Paint**: Keep headings and actions immediately readable; apply a short stagger and single settle on illustrations.
- **Navigation**: Slide the active rail dot; transition content smoothly and restore scroll position on history return.
- **Theme Switch**: Reveal the new theme from the toggle button using View Transitions (fallback to instant switch if unsupported); a newer click cancels the previous transition.
- **Language Switch**: Fade/nudge updated text slightly in place without losing the active route or selection.
- **Pointer & Scroll**: Subtle tilt on card artwork for fine pointers; native scrolling drives step highlights without auto-completing lessons.
- **Reduced Motion**: `prefers-reduced-motion: reduce` disables travel and transitions while keeping all features functional.
