# Art direction, colour and typography

## Find a visual world

Sketch two contrasting colour relationships and two title treatments. Pair one with the shape of the subject. Choose a palette by its behaviour over the entire sequence. A bright field that looks good behind a black title may need an opaque caption area under a moving image.

Choose a distinctive display cut and test it against the actual title. When files are unavailable use a proportionally spaced fallback and original lettering. The families below describe visual possibilities. Use an exact face only if it is available and licensed for the intended use. Keep a fully drawn fallback. An unsupported font name alone adds no character.

## Lettering without font files

- For inline lettering draw a wide outline behind a smaller contrasting fill. Keep the real heading selectable and duplicate only a decorative outline.
- For heavy print offset a solid shadow by 4 or 8 px. Compress the shadow when the related action is pressed.
- For pixel forms draw a few distinctive initials on a square SVG grid with varied letter widths. Let the rest of the title use proportional bold sans.
- For a folded title split a decorative text copy along a diagonal and offset the two faces by one grid unit. Keep body text outside the effect.
- For an illuminated title draw a single bespoke initial with a broad stem and two flourishes. Keep the remaining words clean enough to read at phone size.

## Choose by subject

Start from the object. A soft product can use a sharp label. A precise instrument can use an unusually wide face. A ceremonial cover can use one luminous initial. Reject a neutral template with a single coloured word unless the brief demands it.

| Direction | Try | Make its shape matter |
| --- | --- | --- |
| Shaded | Bungee Shade | Align the printed shadow with the direction of the reveal |
| Proportional pixel | Jersey 10 | Set steps in the same unit as the visible glyph blocks |
| Inline | Bungee Inline | Continue one interior stroke into a route line |
| Wacky | Chicle | Use a rolling baseline on one short word |
| Tuscan or western | A licensed split-serif display, or original forked terminals | Pair with a scalloped die-cut silhouette |
| Medieval | UnifrakturCook | Limit to a short masthead, keep navigation readable |
| Art Nouveau | A decorative face such as Fascinate Inline or custom curved initials | Repeat the curve in a single illustrated border |
| Graffiti | Rubik Spray Paint | Use an irregular word shape over a precise rectangular field |
| Gravity and weight | Climate Crisis | Compress the bottom of a decorative copy against a baseline |
| Bubble | Rubik Bubbles | Echo a counter shape in an expanding circular aperture |
| Condensed | Anton | Let two lines become the edges of a photo window |
| High contrast | Bodoni Moda | Align a vertical stem with a fabric seam |

Never choose a monospace family. Test the actual title at 360 px and large size. For an expressive opener try a display cap of 10 to 20 percent of available width. Alternate dense print with deliberate clear space. Body copy and actions stay readable during movement.

## When artwork is missing

Use this fallback only when sourcing cannot serve the concept or the user specifically wants drawn work. Build a recognisable silhouette, credible construction and material cues. Vary viewpoint, action and evidence across the story. A single illustration in different poses rarely communicates a whole experience.

## Colour roles and contrast

Create semantic roles for canvas, raised surface, ink, muted text, border, accent, on-accent, focus, danger and success. Decide where the eye should land. Reserve high chroma for that decision. Preserve separate meanings for selection and errors.

| Exploration | Canvas | Ink | Accent | Material |
| --- | --- | --- | --- | --- |
| Printed programme | #fae7cc | #2b2e64 | #f71946 | Flat ink and paper |
| Workshop | #e7e8de | #0a1317 | #02614a | Cut stock |
| Event | #fff4ea | #1d1030 | #2e62f6 | Saturated light |
| Equipment | #333b43 | #f3f6f8 | #d3dde3 | Brushed metal |

These are palettes for exploration. Measure each actual foreground and background pair, including transparency, disabled neighbours, hover, focus and the brightest frame behind captions. Target at least 4.5:1 for ordinary text, 3:1 for qualifying large text and 3:1 for essential non-text boundaries against adjacent colours.

Use sRGB fallback values. OKLCH separates perceived lightness, chroma and hue. Reduce chroma when clipping occurs. color-mix can derive intermediate surfaces but cannot guarantee contrast. Design both light and dark mappings. In dark mode distinguish elevation with surface lightness and restrained edges. Pair status colour with text or an icon. Use gradients only where requested or integral to the material.

## Typography and text hierarchy

**Measure** is line length. Try 55 to 72 characters for body copy and shorter lines for leads. **Leading** is baseline spacing. Start near 1.5 for body and 1.05 for large display, then test accents and descenders. **Tracking** adjusts a run. **Kerning** adjusts pairs. **X-height** affects apparent size. **Cap height** helps align an icon with capitals. **Optical size** adjusts drawing for reading size where supported.

| Role | Size | Weight and treatment |
| --- | --- | --- |
| Utility | 14/20 px | Medium, sentence case |
| Body | 16/24 or 18/28 | Regular, ragged end |
| Lead | 20/28 to 28/36 | Moderate width |
| Section | 32/36 to 64/68 | Strong silhouette |
| Display | 48/52 to 112/108 | Check every breakpoint |

Express text in scalable units. Try clamp(2rem, 1.5rem + 3vw, 5rem) for a heading. Use text-wrap: balance for short headings and pretty for supported prose. Avoid hard breaks that fail with translated text. Use overflow-wrap: anywhere for long identifiers. Keep tabular numerals on the sans face for changing amounts. Test 200 percent zoom and increased text spacing.

## Font selection and loading

Pair by role, contrast and language coverage. One family with distinct widths can do more than several unrelated faces. Confirm licences and available files. These are candidates, never bundled assets.

| Voice | Display | Reading | Check |
| --- | --- | --- | --- |
| Dense poster | Hubot Sans | TikTok Sans | Available width axis and compact capitals |
| Tactile packaging | Climate Crisis | System sans | Counter openings at small sizes |
| Soft geometry | Gabarito | Instrument Sans | Similar apparent size at handover |
| Print feature | Savate | Source Serif 4 | Italics, punctuation and line spacing |
| Fashion | Playfair Display | Inter | Fine strokes over imagery |
| Technical | Space Grotesk | Geist | Numerals, slash and unit labels |
| Direct portfolio | Kanit | System sans | Script coverage and bold links |

Use WOFF2 where supplied. Declare only supported weights and styles. Choose a metric-compatible fallback and an appropriate font-display strategy. For a self-contained page embed only permitted font data when supplied. Check the fallback with all font files unavailable. Recompute split lines and masks when document.fonts.ready resolves.

Inspect the font's axes before using wght, wdth, opsz, slnt or ital. Prefer font-weight, font-stretch or font-optical-sizing where appropriate. Avoid fabricated axis values. Use real italic and bold faces when available.

## Layout families and reading order

| Pattern | Structure on twelve tracks | Narrow adaptation |
| --- | --- | --- |
| Split demonstration | 5 for copy, 7 for a working surface | Put the demonstration after its instruction |
| Offset editorial | 2 margin, 6 text, 1 gap track, 3 notes | Insert notes after their references |
| Asymmetric gallery | 8 lead, 4 supporting pair | One lead then a free strip |
| Comparison | Shared criteria column and equal value tracks | Keep criteria beside selected values |
| Sticky explanation | 5 for the figure, 7 for steps | Inline figure per step |
| Workbench | 3 tools, 6 canvas, 3 inspector | One task panel at a time |
| Index and detail | 4 results, 8 selected entity | Route to detail and restore list position |

Use grid for aligned rows and columns, flex for a single wrapping dimension, subgrid for shared card baselines and normal flow for prose. Multi-column text flows down before moving across. Avoid it when reading requires scrolling back upwards.

For a modular grid, pair 2:1 and 1:1, or use 3:2 with a 1:2 portrait. Budget the gap when calculating spans. Use minmax(0, 1fr) to let tracks shrink and min-inline-size: 0 on flexible children. Keep DOM order meaningful with all visual positioning removed.

## Spacing, insets and proportion

Follow a 4 px grid for authored spacing. Use a small set per surface. Keep type metrics and optical stroke widths separate.

| Relationship | Compact | Regular | Expansive |
| --- | --- | --- | --- |
| Icon to label | 4 | 8 | 12 |
| Label to field | 4 | 8 | 8 |
| Related rows | 8 | 12 | 16 |
| Card padding | 12 | 20 | 32 |
| Grid gap | 12 | 20 | 32 |
| Page gutter | 16 | 32 | 56 |
| Chapter interval | 48 | 80 | 128 |

Use padding for internal breathing room and target size. Use gap for sibling rhythm. Use margin-block for separation owned by an isolated block. Adjacent block margins can collapse. Avoid paying twice at a section boundary. Give the parent responsibility for repeated spacing.

For a 1440 px viewport, a 1320 px maximum content width leaves 60 px per side. With 11 gaps of 24 px the 12 tracks are 88 px each. A 7-track figure spans 760 px. A 4:5 frame at that width is 950 px tall. Check the first fold before choosing the ratio.

Use stepped tokens for strict grid alignment. Choose fluid values when the ratio between elements matters more than the exact step. A clamp with grid-aligned endpoints still interpolates off grid.

## Responsive composition

Start with content order and minimum useful width. A 288 px card with two 16 px gutters fits at 320 px. Two cards with a 16 px gap require 624 px including gutters. Derive the breakpoint from the actual container. Use container queries for embedded components and media queries for viewport conditions.

- Define the viewport with width=device-width and initial-scale=1. Keep zoom. Prefer inline-size: 100% inside constrained parents. Use svh for a stable first screen, dvh for a panel following browser chrome and min-block-size for expandable content.
- Let controls wrap before shrinking labels. Account for safe-area insets and the software keyboard. Test touch laptops where both hover and coarse input exist.
- Use picture for deliberate art direction, srcset and sizes for resource choice, explicit width and height for reservation and object-position for the focal point. Supply a portrait crop when a landscape image loses its subject.
- For video reserve aspect ratio and fit the player to its container. For charts reduce ticks and move the legend. Keep precise values accessible.
- At 320, 360, 768, 1024 and 1440 px inspect the spaces between breakpoints too. Rotate while a menu is open. Check RTL, long text, enlarged fonts and horizontal overflow. Fix the overflowing child before clipping a page.
