# Dashboard design

## Layout

- At 1920 × 1080 reserve the left edge for a floating rail. Use 16 px body text, an 80 px header and a hero title capped at 55.2 px. The second row shows three lessons and file shortcuts. Home previews up to two repository skills and links to the full catalog when more are available.
- Pair a flexible reader with a narrower syllabus. Cap paragraphs at 72ch. Below 981 px remove the secondary rail. At 860 px place navigation with accessible icon names at the bottom. At 640 px use compact lesson rows with illustration, title and bookmark.
- Use system UI fonts and local SVG illustrations with fixed dimensions. Keep monospace confined to code. Use left-aligned body text, no decorative badges and no persistent scrollbar chrome.

## Identity and navigation

Use the lavender smiling book with mint pages and an orange ribbon for the favicon and header. Use the full Runbook Skills wordmark on the README. A localized browser title identifies each view.

Keep the header for the brand, search, language and theme. Add 8 px to the normal section gap below it. Use a curved floating rail in the panel color. The center Modules button stays purple in light mode and outlined in dark mode. A dot travels between Home, Modules and Saved to indicate the current page. Anchor the circular GitHub and apricot shop links at the lower left. Use one continuous SVG contour for the desktop rail. At 860 px and below hide both external links and center only Home, Modules and Saved. Give the mobile header at least 14 px of horizontal padding. Allow for the bottom safe area.

## Navigation by task

Home gives learning the largest surface and a dark action. A named gallery link sits beside it. A mint action opens the same destination beside two skill previews. At desktop widths let the lesson row fill spare vertical space and retain the standard bottom inset. Use solid navigation accents without inset gloss or glow. Give icon-only copy buttons accessible names and 44 px targets.

| Lesson | Presentation |
| --- | --- |
| Repository layout | File explorer and agent instruction comparison |
| Project planning | Timeline and concept comparisons |
| Requirements | Wide table or expandable list with document, priority and scope always visible |
| GitHub deployment | Connected disclosure steps with copyable commands |
| Agentic management | Architecture, delegation, context and memory, optional vision examples |

The gallery has its own search and filter button. Hide the global rail on gallery and detail routes. Keep a visible return link. Show installation commands only after selection.

Choose the requirements layout by container width. Above 820 px show all four columns. At 481–820 px put priority beside the filename. Below that, put priority under the name. Use green for mandatory, purple for recommended and gray for optional. A check or minus indicates stage applicability separately. Out-of-scope details remain available for comparison.

## Color and background

Pair the page ink and paper independently from the dark ink on pastel cards. Keep both palettes in `assets/styles.css`. The dotted canvas moves at a fraction of scroll speed without taking input. Use a contrasting focus ring and a separate selection indicator.

## Motion contract

| Event | Stable element | Change and recovery |
|---|---|---|
| First paint | Readable heading and live actions | Short stagger, then a single settling movement on the illustration |
| Navigation | Header and links | Slide the measured marker. Wipe the old inert layer over the new page. Reverse on return and restore reading position. |
| Search | Trigger | Expand on hover and focus the modal on activation. Move the highlight with the selection. Preview on wide screens and prioritize results on phones. Blur the backdrop and restore focus on dismissal. |
| Language | Current lesson and choices | Animate visible translated text up 5 px into place. Keep text readable throughout. |
| Theme | Text and layout geometry | Reveal the selected palette from the pressed control. A newer choice cancels the previous reveal. |
| Pointer | Card link and bookmark targets | Tilt the inner artwork on fine pointers and reset on leave. |
| Scrolling | Native vertical input | Update reading position and planning step in either direction. No automatic completion. |

Use shorter movements on phones. Reduced motion removes travel and effects while keeping all controls functional.
