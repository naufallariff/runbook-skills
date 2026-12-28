# Motion by component state

Choose movements by target and geometry. A means arrival, H hover or focus, P press and commit, X exit and return, S a section bridge. The combinations in the examples are optional. Choose distinct responses for different purposes. Read only the rows you need. Each row describes a visible change and the recovery. Keep transforms on inner layers, the target and focus ring stationary. A component can share a material language with a scene without replaying the whole scene.

## A. Arrival

| Code | Motion | Settle |
| --- | --- | --- |
| A1 | Expose an image through a circle centred on a meaningful point over 650 ms | Radius reaches the farthest corner, remove the clip |
| A2 | Rotate quarter-circle tiles 90 degrees around alternating corners over 480 ms | Stop on the grid with 50 ms diagonal offsets |
| A3 | Reveal alternate strips from opposing edges over 420 ms | Swap decorative strips for the complete picture |
| A4 | Draw a route and light stops in path order over 800 ms | Leave its last marker aligned with the next action |
| A5 | Unroll a vertical mask while the texture moves half as far over 720 ms | Let a seam settle 8 px after the edge |
| A6 | Drop three sheets from offsets of 20, 28 and 36 px, turning 6 degrees in 500 ms | Keep only the top sheet straight |
| A7 | Swing a part around its actual pin from -28 degrees over 560 ms | Overshoot by 2 degrees once on decorative parts |
| A8 | Grow parts from their attachment points over 440 ms | Give the largest part the latest 80 ms beat |
| A9 | Start with the photograph covering every edge. Settle its scale from 1.065 to 1 over 960 ms. Reveal lines from their baselines, 72 ms apart | Let the action edge finish 120 ms later |
| A10 | Keep the still visible. Assemble type blocks alternately from left and right by one letter width over 520 ms | Print the final accent into the last counter |
| A11 | Trace a single detail with an open stroke over 680 ms as the caption pivots 4 degrees around the end | Retract the stroke towards the control |

Apply the same timing principle to text by meaning. A title can reveal one line at a time from a baseline. Keep the actual text intact. For first paint, place the final state in base styles. Never wait for an animation to enable an action.

## H. Hover and focus

| Code | Pointer entry | Leave and keyboard |
| --- | --- | --- |
| H1 | Draw an underline from the nearest edge in 180 ms and shift a small marker 4 px | Withdraw from the opposite edge, show a full line on focus |
| H2 | Rotate a small pointer towards the selected sector in 220 ms | Return along the shortest angle, focus points at the same sector |
| H3 | Expand a disc from the lower corner across the button in 260 ms | Reverse its radius, use a solid contrasting fill on focus |
| H4 | Move portrait crop 4% inwards while title moves 8 px outwards | Reset in 180 ms, focus exposes the full caption |
| H5 | Tilt an inner plane up to 4 degrees towards the pointer | Settle from current rotation, focus outlines the chosen finish |
| H6 | Move a narrow highlight along a seam or leaf vein over 300 ms | Fade the highlight, keep the visible label |
| H7 | Emit one expanding outline from the active stop over 420 ms | Cancel on leave, show a static double ring on focus |
| H8 | Place a magnifier on the nearest detail within a bounded region | Park it at a labelled point on focus, clear on blur |

Use hover visuals only on hover-capable inputs. On touch expose necessary information permanently or through an explicit action. Focus should never cause distant content to move unexpectedly.

## P. Press, release and commit

| Code | Down | Commit on activation |
| --- | --- | --- |
| P1 | Sink a hard-edged face 4 px into its offset shadow for 90 ms | Restore the shadow and set the cell fill |
| P2 | Compress the active edge by 4% for 110 ms | Slide an indicator to the measured selection and update text immediately |
| P3 | Darken the inner rim and bring the icon down 4 px | Open the picker or commit the choice, restore on cancel |
| P4 | Align a stamp to its target for 100 ms | Print at 1.08 to 1 scale in 170 ms and update the saved count |
| P5 | Surround the pressed swatch with a thin ring | Move the ring, update the material and expose its name |
| P6 | Brighten the grip and capture deliberate drag | Follow the value directly, settle only on release, support arrows |
| P7 | Bend the corner around its diagonal by 8 degrees | Toggle a permanent bookmark and announce the state |
| P8 | Squash the illustrated object to .96 height and 1.04 width | Add one item to its slot and recover over 180 ms |

Undo transient styling on release outside, pointercancel, lost capture, blur or Escape. Use the semantic click for button activation. Never also commit on pointerdown. Disable repeat submissions while pending. Keep rapid toggles reversible.

## X. Exit and return

| Code | Departure | Re-entry |
| --- | --- | --- |
| X1 | Close two masks towards a centre seam over 240 ms | Open from the stored seam |
| X2 | Retract 12 px towards the trigger while losing opacity over 150 ms | Restore the same item and focus |
| X3 | Pull a path and label back to the last active marker in 280 ms | Draw only the remaining segment |
| X4 | Collapse a lens to its source circle in 260 ms | Reopen at the last inspected point |
| X5 | Move a removed item into the collection edge, close its gap in 200 ms | Undo restores the original list position |
| X6 | Fold a decorative corner flat and clip towards the binding | Unfold the same edge, leave text undistorted |
| X7 | Rotate the proxy edge-on while the destination fades in | Start at the last selected angle |
| X8 | Wipe rows in reverse order with a 24 ms offset capped at 160 ms | Restore the finished picture without replaying an intro |

These durations are for time-driven changes. For scroll, map poses to intervals instead. On a reversed input, start at the current pose. Release obsolete animation handles. Never depend on transitionend alone to change application state.

## S. Alternative bridges between sections

Use one row to replace a familiar transition. Let p run from 0 to 1 across a measured chapter. Reverse by evaluating the same pose at the new p. Keep the final reading target visible after release.

| Code | Outgoing, 0 to .4 | Exchange, .3 to .75 | Incoming, .65 to 1 |
| --- | --- | --- | --- |
| S1 | Hero parts spread from one seam | Background circle fills the corners | Title lifts, next text inks in |
| S2 | Horizontal rules shrink to dots | Dots align to the next baseline | Rows extend from those dots |
| S3 | Loose sheets fly radially outward | Central print straightens | Index rises through the empty space |
| S4 | Type rows part vertically | Diamond opens onto a still photograph | Photo exits up behind a moving ribbon |
| S5 | Large tool shrinks down and left | Slab lifts while the icon stays compact | Lens descends through the next paragraph |
| S6 | Card holds at a dock line | Incoming card rises over it, older one dims | Stack releases after the last card |
| S7 | Vertical marker reaches the corner | Turn the viewing axis into a left-moving strip | Stop on the final complete image and release |
| S8 | Headline stays still | Copies fall apart in separate ink colours | Copies flatten into an image grid |
| S9 | Foreground peels from a spine | Hinge reveals a still back plate | Side notes align to the open margin |
| S10 | Picture moves into a smaller frame | Align its edge with a chart baseline | Values grow from that edge, labels stay still |
| S11 | Wide map narrows to a station | Its circle becomes a framed portrait | Portraits unfold into a row |
| S12 | Product parts separate on depth axes | Annotations anchor to the new positions | Reassemble into a working configurator |
| S13 | Full photograph holds as the headline departs left | The lower image edge rises, exposing a second surface | A large specimen settles against that edge |
| S14 | Masthead slips above its baseline | A diagonal sheet crosses the photo from a corner | The sheet edge becomes the first rule in a list |
| S15 | Trace retreats to the subject | A side mask isolates a vertical crop around that point | Adjacent frames fan into the cleared space |
| S16 | Keep the chosen item visible | A small duplicate follows a shallow arc to the summary | Show the chosen label and reveal its next action |
| S17 | Detail rows recede in reading order | The last underline becomes a full-width colour field | Place the closing action on it as the line straightens |
| S18 | Hold the last image along one edge | Its crop relaxes while a large outline letter slides behind it | Footer links align to the new margin |

## Transitions using existing imagery

| Code | Hold | Change of view | Arrival |
| --- | --- | --- | --- |
| S19 | Keep a horizon steady | Lift the foreground from below while the far field moves more slowly | Align its edge to the next panorama |
| S20 | Hold the eyes or focal feature | Lettering clears along the gaze and reveals an offset detail | A caption opens at the destination |
| S21 | Keep the identifying mark centred | Pull back from a macro to a matched wide image | Context fills the frame and a scale cue appears |
| S22 | Align two images | Move their shared seam sideways until the second view dominates | Keep the selected comparison and expose the next choice |
| S23 | Keep the ground stable | Follow a visible line across the frame with a crop and an extending stroke | Resolve into an actionable route or process |
| S24 | Hold the large arrangement | Independent detail crops lift out along different paths | Settle the details in a readable index |

## Worked sequence

For an exhibition index combine A6 with S3, let the reader browse ordinary text, then S7 into a print rail. Give index links H1, save buttons P4 and removed prints X5. At a halfway reversal the arch shrinks and stamps return without clearing bookmarks. At the end return a small arch in the footer. This is a coherent visual theme even if every chapter uses a different motion.

In reduced motion remove travel and pin heights, stop decorative loops, display a clean still image, retain selected and pressed states, and keep all controls usable. Provide pause for sustained automatic motion.

## Combining library parts

The library is a set of isolated mechanisms. Its 12 families share a normalised progress interface. Keep a record of the motion name, target, measured geometry, action it supports and small-screen substitute. Pick by media, not industry. Switch geometry on the next exchange. Start every new brief without preselecting the opening record.

- **Hero, word, idle.** Start with the strongest evidence. Isolate the heading and accent on separate layers. Use a single quiet idle response and stop it off screen. Keep the first useful action available throughout. The visitor should see an intelligible frame even before code or footage loads.
- **Deck, grid, reveal.** Keep focus order independent from visual order. Give interactive cards an outer target and an inner moving surface. A heading, comparison label or selected state should remain useful at rest. Offer explicit alternatives to dragging. Measure geometry for the actual number and size of items. A hovered or selected object must keep a valid exit path.
- **Bridge, story.** Use a chapter's own height minus its stage height for travel. Give the outgoing subject and incoming title independent offsets. Keep at least one fixed landmark while both views coexist. Pause on a readable pose, then release. Drive from native scroll, never cancel wheel input. Adapt sideways travel to a shorter vertical move if it compromises narrow layouts.
- **Film.** Sketch a still start, anticipation, peak and usable end. The image itself must contain the signature action. A label moving over static art cannot simulate a pour, splash, assembly or fabric transformation. Source a permitted clip or produce a deliberate sequence. Compare the first and last frames at desktop and portrait crops. Reserve space for the title in both. Make a separate portrait crop if necessary.
- **Field.** Use the projected canvas to understand depth, scale, camera position and occlusion. A decorative point cloud is not product evidence. A true model needs useful angles, correct material, lighting and a fallback image. Budget drawing resolution and stop inactive work.
- **Action, menu.** Bind the visual response to an actual state. Replace demonstration text with operative links and real outcomes. Ensure Escape, focus restoration and cancellation. Do not animate the pointer's hit area away from the user.

### Video implementation

The demo generates a short silent test clip locally with canvas and MediaRecorder. It also accepts a local clip. File inputs stay in the browser. Copied code contains a test generator and never contains the visitor's private blob URL. In production replace sampleClip with a stable permitted source. Preload metadata and use a poster, muted inline video and finite duration. Collapse bursts of scroll events into one paint per animation frame. Seek to a mapped fraction of duration. Keep only the latest pending time on slow decoders. Short keyframe intervals help seeking. If seek latency persists, use a bounded image sequence around the current frame. Check first, reversal, end and recovery after a slow load. Replace travel with a static representative frame for reduced motion.

### Transfer a pattern

Each record owns a pose function. Its input includes p for progress, u for remaining progress, range for a local interval, move for element-relative translation, rotation, scale and depth, and cut or mask for clipping. The stage factory defines element order. Replace demonstration layers with the matching real elements. Do not import the viewer UI, scheme, test copy, sample names or all 96 records. Connect hover and press on nested layers. Retain separate semantic HTML and real state. A single reusable driver may schedule several stages, each with its own local progress.

A continuous sequence can use the final edge of one image as the reference line for a different structure in the next chapter. Carry through one invariant such as gaze, baseline, material detail or selection. The next chapter should answer a different visitor question. Never add every effect merely because it exists.
