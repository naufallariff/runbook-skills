# Choreography across sections

Choose the sequence by the shape that should survive a change of scene. Use one continuous visual thread and let the other layers enter or leave around it. A chapter can span a fraction of the screen or several screens. Percentages describe travel inside a chapter. A visitor can stop, reverse or skip ahead.

| The visitor needs to | Keep visible | Sequence | Bridges |
| --- | --- | --- | --- |
| Explore several choices | A point of light | Expanding field and layered cards | S1, S6, S7 |
| Understand a process | A row of marks | Folding grid and expanding rows | S2, S8, S6 |
| Browse related work | A central object | Radial separation and lateral browsing | S3, S7 |
| Enter a broad landscape | A fixed focal point | Geometric aperture and direction change | S4, S7 |
| Learn a tool | A single control | Docking and guided inspection | S5, S10 |
| Assemble a result | A shared centre | Assembly and transformation | S3, S12 |

## Expanding field and layered cards

Use this for programmes, itineraries, collections and feature comparisons. Place a bold title over overlapping panels. Reserve one small shape as the origin of the next background.

1. **Gather.** Give each panel a distinct distance from the origin. Keep the title level. Use a subtle change of scale on one secondary object to signal that the field can expand.
2. **Clear.** During the first 40% move the panels along outward vectors. Expand the origin into a circle covering the entire field. Between 40 and 60% hold the title alone against the new colour.
3. **Transfer.** Move the title up. Reveal the opening sentence from below in reading order. Raise fact shapes to different heights. Align the final shape to the leading corner of the first card.
4. **Stack.** Each incoming card rises from below, reaches the same dock line and pushes older cards visually back. Keep only the front subject sharp. Let a thin edge of each preceding surface remain visible.
5. **Release.** Stop stacking. Open the final photograph into a wide figure. Let its crop resolve into upright portraits and then a lateral strip. Resume normal vertical flow on a solid field with the chosen items.
6. **Close.** Return a small version of the original circle beside the final action. Leave the result readable when all motion stops.

For a circle centred at (x,y) inside a W by H box, the minimum covering radius is hypot(max(x,W-x), max(y,H-y)). For each docked sheet, sum the arrival progress of later cards and cap at three. Per step raise the older card 8 to 16 px and reduce scale by .045. Darken with a veil whose opacity never exceeds .5.

Give a selectable point a single expanding ring on hover. A press moves the selection indicator to the chosen point and updates the itinerary. On reverse remove the veils before the cards move back down. With limited height use a list and ordinary figures. Never leave focusable actions behind another sheet.

## Folding grid and expanding rows

Use this for workshops, catalogues and process explainers. Start with four to eight strongly shaped cells and a short display line across the lower edge. Related shapes should share an edge radius or a construction angle.

1. **Wind up.** Turn quarter circles within the cells while three parallel bars extend outwards. Keep the grid edges still.
2. **Fold.** Let a rising sheet cover the bottom title first. During the next third of travel rotate the curved cells by a quarter turn and shorten each bar from its far end. A small group of dots remains.
3. **Introduce.** Hold the last visible strip of the mosaic at the upper edge. Reveal one sentence through horizontal masks below it. Align the sentence and a sample illustration to the original tracks.
4. **Expand.** Move the dots down the margin and use each one as the rounded start of a new row. Grow the rows in order. Reveal labels only when enough space exists to read them.
5. **Echo.** Let the last row fill the screen. Keep one large word in place while two decorative colour layers separate vertically. Flatten the layers into an image grid.
6. **Resolve.** Transform the most important dot into a process marker. Carry it down the selected steps and finish beside the visitor's chosen option.

For a capsule with width W and height H, animate the right inset between zero and max(0,W-H). Move decorative text layers by roughly .22 of their own height per layer. At hover turn the end icon 90 degrees while the row stays still. Pressing a row should change its actual options or details.

On reverse restore the same orientation and text alignment. On small screens keep two tracks, let labels wrap and remove decorative text copies. Use a single accessible heading in every mode.

## Radial separation and lateral browsing

Use this when a central object deserves a longer look than its surrounding details. A collection of specimens, prints or tools can grow from the same geometry.

1. **Frame.** Place secondary sheets or objects at varied angles around a primary silhouette. Direct fine lines towards a shared focal point. Keep the primary object on a stable centre axis.
2. **Disperse.** Lift the title and accelerate peripheral objects outwards. Alternate rotation direction. Make objects near the edges leave a little earlier. The centre piece straightens and grows while its surroundings disappear.
3. **Expose.** Scale the surrounding arch from its base to about 1.3. Let the centre piece approach 1.18. Lift the base last to create a clean field for an index.
4. **Read.** Introduce a two-column index followed by a large figure with a narrow reading column. Keep this passage still enough for reading.
5. **Turn.** Raise a contrasting field from below. Move alternating narrow descriptions and wide photographs horizontally across the stationary stage. End on the final complete item.
6. **Return.** Resume vertical flow. Repeat the arch contour around the closing form or saved collection. Let a broad field cover the bottom of the arch while the final title settles.

For each object compute its centre minus the focal point, divide by the vector length and multiply by travel. Keep a centred object stationary when length is zero. Move the track left by progress times max(0, scrollWidth minus clientWidth). Skip pinning when this is zero.

For solid print surfaces move the inner button face 4 px along both axes on press and remove its offset shadow. On release restore the shadow and leave the selected stamp. On reverse bring the central print back first. A visitor's saved items remain unchanged.

## Geometric aperture and direction change

Use this to reveal a landscape, a product detail or an illustrated world. Build two large text rows around a small opening. Keep the landscape and the mask on independent layers.

1. **Compose.** Centre a rotated square, polygon or arch on the subject. Reveal just enough of the subject to invite exploration.
2. **Open.** Part the text rows in opposite directions while enlarging the opening. Preserve the subject's focal point. The boundary moves faster than the picture.
3. **Hold.** Allow a short span of travel with a full picture and no overlapping type. Let the image travel up behind a narrow moving ribbon.
4. **Redirect.** Introduce a solid information panel below the ribbon. Align the next group of tall panels to its baseline, then move the group laterally.
5. **Countermove.** Move the picture inside each panel slightly against its heading. At centre both sit exactly on their intended alignment. After the last panel passes, resume vertical reading with a large statement and a compact schedule.
6. **Trace.** Draw a path connecting milestones. Resolve into a cropped gallery or a chart. Close with the opening headline proportions on a new image.

Start near one quarter of the shorter viewport dimension. For a centred diamond with vertices at the cardinal points, choose the final horizontal and vertical radii so every corner satisfies abs(dx)/rx + abs(dy)/ry <= 1. With equal radii use at least (W+H)/2. Give the opening about 110% of a viewport of travel when space allows.

For each poster normalise its horizontal centre offset to t in [-1,1]. Try a picture offset of -8t percent and a title offset of +24t px. Move the image inside an oversize crop to avoid exposed edges. Use a sweep across the active row on hover. Press to retain a choice. Reverse the window before restoring title overlap. For narrow screens use a swipe rail with equivalent controls.

## Docking and guided inspection

Use this when demonstrating a working tool. Keep a single recognisable action from the first frame through the final result.

1. **Enlarge.** Combine an oversized action with an icon on a large surface. Give the corner nearest the destination an exaggerated radius. Keep the heading at reading scale.
2. **Dock.** Shrink the icon and action together towards a measured corner. Tighten the corner radius as they approach it. Let the small action rest before lifting the large surface.
3. **Guide.** Continue the icon's circular outline as a lens moving across a paragraph. Enlarge only the text inside the lens. The underlying text remains still.
4. **Illuminate.** Carry the light into a grid. Brighten nearby tiles and gently dim distant ones. Leave the actual labels readable throughout.
5. **Demonstrate.** Open a working control from the same silhouette. Follow it with an example, a comparison and a choice. When the choice changes, slide the indicator and update values while columns keep their width.
6. **Land.** Let the comparison surface rise to reveal the next heading. Finish with a quiet, compact instance of the original action beside the result.

For progress p, sweep the lens horizontally with .5 - .5*cos(3*pi*p) while moving its vertical centre from .06 to .94 of the text height. Inset the horizontal travel by the lens radius. Offset a magnified visual copy inversely to keep the letters aligned. For tile distance d and positive light reach r use max(0,1-d/r).

A pointer can sweep a glint over the inner rim. Pressing the action depresses the face, then opens the real tool. On reverse restore the large control without resetting user input. Keep one focus target and remove duplicate visual layers from the accessibility tree.

## Assembly and transformation

Use this for configurators, ingredient builders and modular products. The centre of the arrangement becomes the container for the final result.

1. **Arrange.** Fill a tray with distinct pieces, a central label and a recognisable tool. Offset arrivals by distance from the centre.
2. **Clear.** Send nonessential pieces out along their own vectors. Hold the central label, then replace its outline with the container for the selected pieces.
3. **Choose.** Let a selected item settle into a measured slot. Update quantity and availability at activation. Offer remove and reset actions.
4. **Transform.** Rotate the tool around its grip. Blend or align the chosen pieces into the final silhouette. Drive pose from scroll and composition from selection.
5. **Resolve.** Turn a contour into a divider for the summary. Place the result and its exact settings beside a print or save action.

On hover give an ingredient a small tilt. Press briefly compresses its illustrated body while the target stays fixed. For an empty selection show an invitation in the container. Reversing scroll separates the chosen pieces without deleting them. In reduced motion render the current composition directly.

## Fit the sequence to the page

| Pattern | Starting layout | Timing cue |
| --- | --- | --- |
| Expanding field | 1400 px maximum, 16 to 56 px gutters, 3:4 and 4:5 frames | 80 to 120 ms between entry groups |
| Folding grid | 1320 px wrap, 80 to 168 px section padding, 16 to 24 px gaps | 70 ms between row starts |
| Radial separation | 1320 px maximum, 88 to 168 px section spacing, 64 px header | 60 to 90 ms between opening pieces |
| Geometric aperture | 16 to 64 px padding, 16 to 28 px gaps, square corners | 50 ms between title rows |
| Docking | 1240 px maximum, 20 to 72 px gutters, 96 to 176 px section spacing | 120 ms between comparison bars |
| Assembly | 12 to 24 px edge, 8 to 16 px gaps, central tray | 80 ms between ingredient arrivals |

Use millisecond values for triggered entrances and direct responses. For scroll-driven movement use progress intervals and release the stage as soon as the incoming content can stand on its own.
