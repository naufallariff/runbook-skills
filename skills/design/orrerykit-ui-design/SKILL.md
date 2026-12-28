---
name: orrerykit-ui-design
description: Design and build distinctive websites, landing pages, shops, dashboards and interactive products. Use for creative discovery, art direction, asset sourcing, responsive composition, motion and redesign. Elicit missing intent briefly before a new open-ended build.
---

# Orrerykit UI Design

## Ask, then design

Start from the visitor. Read the brief and supplied material. In an open-ended interactive request ask one short round of one to three plain-language questions for the missing decisions and wait for the reply. Offer "choose for me". For a vague answer keep the useful clues, infer the rest and build. Skip questions for a clear brief, a targeted edit, an explicit delegation, a request for immediate output or a one-shot environment.

1. Who arrives, what are they looking for, and what should they do next?
2. What should the experience feel like? Offer two contrasting sensations tied to their situation, plus an open choice.
3. Which photos, footage, works or brand details are essential? May suitable sample assets be used for the missing parts?

Keep motion choice, timing, fonts and colour research as the designer's responsibility. Do not ask non-specialists to select libraries, effects, hex values or breakpoints.

## Research before drawing

- When browsing is available and permitted, actively search for exceptional, relevant live work. Start with a curated animation gallery, a domain-specific example and a contrasting editorial or product reference. Open the strongest candidates. Study first frame, midway, release, reverse and phone. Separate visible evidence from proposed motion. A thumbnail can inform composition only. Prefer evidence that explains the product or visitor task over spectacle.
- Inventory supplied media first. For a physical subject secure one lead, a context view and a detail. Inspect the actual crop, direction of light, sharpness, empty space, availability and usage terms. When using stock to illustrate a concept make its status clear. Never attribute sample work to the visitor. Do not replace requested imagery with CSS replicas, emoji or abstract filler. One HTML file can use external media when permitted.
- Independently search for colour and type. Compare a family extracted from the subject against a bolder alternative from a palette library. Try two licensed display cuts on the real longest headline and the target writing system. Choose by contrast across moving imagery, silhouette and tone. Define canvas, text, action, selected and focus colours, proportional body type, spacing and crop tokens. Preserve fixed brand decisions. No template palette, default type treatment or prescribed product.
- Keep a brief working record of what was actually available, inspected and chosen. If access fails try an alternative source, then supported local assets. If none exist, request essential media in the discovery round or make the demo boundary explicit. Do not fabricate links, browsing, test results or testimonials. Never publish research notes in the page.

## Compose independent parts

Sketch two candidate directions privately. Vary the dominant subject crop, opening silhouette, text construction, movement axis, decision and close. Compare against visible prior work. Preserve user constraints. Do not pick a whole site by industry. Use the motion library as a parts bin. Its viewer, sample copy, photos, layout and colours are not page designs.

Before coding, map each meaningful boundary. Record the visitor question, evidence, outgoing layer, stable anchor, incoming layer, midpoint, end pose, reverse and phone adaptation. Choose separate mechanisms for the opening, collection, controls and closing action. Match the motion to what the visitor should notice. For example, if the material changes, keep the object still and move the dividing edge. If the viewpoint changes, preserve a recognisable point. If a choice matters, carry the chosen identity into the result.

For an expressive build select at least two distinct reversible changes of composition and one meaningful manipulation. Change the dominant geometry between them. Full motion adds a staged arrival, bounded idle detail, connected movement across remaining boundaries and a close that reflects the visitor's actual decision. Do not stretch one reveal over multiple screens. For repeated tasks prioritise stable data, focus, direct feedback and undo.

For a complete landing page normally answer seven to ten different visitor questions, with at least four distinct silhouettes. Avoid repeated equal card grids, cosmetic counters and arbitrary metrics. Preserve work and contact paths. Never invent a recipient, fake a successful transaction or ship an empty link. When no service exists, provide a useful draft or export.

## Decide what should move

Choose the change a visitor must understand before naming any effect. Use these tests across industries. When two directions compete, prefer the one that explains more with the available evidence and keeps the action accessible. Reject a proposal that breaks on the phone or depends on a missing asset.

| Visitor question | Keep stable | Move and test |
| --- | --- | --- |
| What changed? | Common outline, scale and lighting | Wipe between aligned states or separate layers along a real seam. Reverse to inspect either side. |
| Which one suits me? | Selected identity, price and focus | Spread the set, bring one piece forward, then carry it to the summary. Changing the choice must update that summary. |
| How does this happen? | A tool, hand or identifiable part | Scrub a decisive shot or advance real process images. Stop long enough to read the result. |
| Where am I in this collection? | Current item and reading position | Reflow thumbnails into a detail view. Close back onto the same item, even after resizing. |
| Can I trust this and act? | Evidence and destination | Carry the relevant detail into an enquiry, order or saved plan. Show pending, completion or recovery honestly. |

For each candidate finish this sentence in working notes. "As the visitor ___, the ___ moves from ___ to ___ while ___ stays fixed, so they can ___." If the last blank only says "see an animation", redesign the exchange. Use a short, finite entrance for first paint, continuous local progress for inspection and event-driven motion for a decision. Never let a scroll position commit a choice.

## Use the library selectively

Open [Motion library](templates/motion.html). Search by purpose, save candidates and compare them with the real media. A code-only agent can read just the relevant records under `const library`, then the matching layout in `stage`, the shared helpers in `draw`, and `mountMotion`. Copy HTML exports a standalone test for one pattern. Copy saved returns several independent tests. Integrate only the needed functions into the finished work. Use a single driver for each chapter.

| Need | Search groups | Check |
| --- | --- | --- |
| Establish scale or rhythm | hero, word, idle | Legible first frame, clear endpoint |
| Compare and choose | deck, grid, reveal | Identity, focus and selection survive reflow |
| Cross a boundary | bridge, story | Visible exchange under forward and reverse scroll |
| Move a shot or camera | film, field | Real video seeking or projected depth, affordable phone fallback |
| Confirm intent | action, menu | Stable target and a real state change |

Read [motion integration](references/motion.md#combining-library-parts) for timing, video and card wiring. The viewer is a demonstration surface. Replace decorative text with meaningful content and provide real links, labels and accessible controls.

### Only load what the job requires

Apply [design rules](rules/do-and-dos-desain.md) to relevant components. Use the level requested. Levels 1 and 2 cover utilities and workspaces, 3 is restrained editorial, 4 is default marketing and 5 is full motion. Use level 5 when the user asks for expressive motion or fully delegates a creative landing page.

- For missing assets consult [media search](references/imagery.md). For another visual route read one relevant family in [atlas](references/atlas.md) or [art direction](references/art.md).
- For complex journeys use [architecture](references/architecture.md), [components](references/components.md), [interaction](references/interface.md) or [decision sheet](templates/component-blueprint.md).
- For alternative mechanisms use [boundary sequences](references/choreography.md), [motion states](references/motion.md), [depth](references/depth.md), [scene adapters](templates/scene.js) and [integration](references/build.md). Never install two scroll drivers on one scene.
- For a specific structure choose one heading in [posters](templates/posters.md), [collections](templates/collections.md) or [objects](templates/objects.md). Query [platform](references/platform.md) and [identifiers](references/lookup.md) only to resolve a technical question.
- When a runner is available use [composer](scripts/compose.py) for alternatives after discovery. Pass the closest visitor goal and available medium. Repeat --avoid with previous study names when available. Compare both proposals with the actual brief. Replace any suggestion whose structure, timing or feeling conflicts with the brief. For trusted local files run [static checks](scripts/audit.py) and [browser checks](scripts/inspect.cjs) using [the measurement protocol](references/quality.md). Put data-scene on each measured chapter, data-motion on the actual scrubbed layers and data-photo on required full-screen media. Equivalent browser tests are appropriate for other engines. For a photographic site add --require-media to the audit. Use --library to test the motion index offline.

~~~text
python scripts/compose.py --mode landing --intensity 5 --subject "the chosen subject" --goal compare --media photo --feeling "bright and tactile"
python scripts/audit.py path/to/page.html --mode expressive --require-media
node scripts/inspect.cjs templates/motion.html --library
~~~


## Deliver

Use one complete HTML document with scoped CSS and JavaScript by default, or one React component with effect cleanup when requested. Follow the host project on integration. Use the user's language. Every interactive family needs intentional rest, hover or focus, press, commit, exit and cancellation as relevant. Keep hit regions steady and input independent of scroll. Use semantic controls, clear focus, proportional type, 4 px spacing, light and dark contrast, reduced motion and tap alternatives. Make the phone sequence deliberately shorter and still expressive. Preserve native vertical scrolling.

Check actual first, midpoint and closing frames on phone, tablet and desktop. Sample each local exchange at 0, 25, 50, 75, 100, 50 and 0%. Inspect image loading, legibility, overflow, real movement while visible, keyboard use, rapid input, reverse, resize and reduced motion. Revise the weakest frame and retest. Report at most a short summary of selected direction, media and verification gaps. If execution is unavailable trace the implementation and state what remains untested.
