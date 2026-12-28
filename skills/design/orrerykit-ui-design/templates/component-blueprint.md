# Component and scene blueprint

Complete this as a concise working specification before implementation. Keep it out of the interface. Preserve explicit user choices and omit irrelevant fields for small edits. Do not ask the user to fill it in.

## Capture the brief

- Known constraints and user wording, unresolved emotional need, one action that proves success.
- If direction is missing, ask once according to the main instructions. Record what the user explicitly gave and what you inferred. Stop asking after the first reply.
- Complete the sentence "A visitor arriving because ... should move from ... to ... when they see ... and can ...".
- Record image candidates and rights, display cuts and palette candidates. Give each choice a reason linked to this visitor.
- Previous subject, opening, control, story order and movement if known. Change at least four unconstrained dimensions for another proposal.

## Choose a direction

- Level and why this surface needs it. For full animation use level 5.
- Design constraints by scope. Fix brand assets and actions first, assign platform rules to controls, then choose page geometry and motion independently.
- Existing build only. List repeated silhouettes, actual phone motion and the one working task that must survive.

- Product, audience, first useful action, useful final state
- Available capabilities and actual output format
- Two competing first frames, each with subject, geometry, display face, palette and first change of viewpoint
- Chosen frame and why it serves the task
- Asset plan for the opener and supporting items, including crop and fallbacks
- Which common defaults would undermine this brief

## Compose the page

Use a row for every section, including navigation and the closing surface. Replace the sample content. An interactive page needs a state transition in place of each inapplicable scroll boundary.

| Section | Structure and content | Departure | Stable object | Arrival and completion |
| --- | --- | --- | --- | --- |
| Print workshop | Offset ink plates around a central specimen | Plates rotate outwards in the first 45% | Central registration mark | Its circular mask fills the stage by 85% |
| Material view | Enlarged paper texture with a short caption | Caption moves up behind the seam | Printed baseline | Baseline meets the collection edge |
| Collection | Variable-width specimens with individual labels | Track moves by measured overflow | Selection identity | Chosen specimen aligns with the editor |
| Editor | Ink and paper choices | Selected colours fold into one swatch | Chosen values | Swatch opens on the finished sheet |
| Result | Actual generated print with reset and export | No automatic exit | Print remains legible | Border resolves once, controls stay available |

## Assign every component family

| Family | Enter | Idle | Hover and focus | Press and commit | Scroll | Exit, reverse or cancel |
| --- | --- | --- | --- | --- | --- | --- |
| Navigation | Baseline extends | Still | Marker travels | Jump to real target | Current item changes | Return to prior item on Back |
| Specimen image | Corner wipe | Still | Crop moves within the frame | Show large view | Countermove against title | Restore the originating crop |
| Colour option | Appear with working panel | Still | Outline | Ring and live artwork update | Preserve selection | Cancel preview, keep saved value |
| Export | Resolve beside finished work | Still | Ink advances | Sink face and start real export | Stay reachable | Restore after error or completion |

## Bind to code

Trace the first 1200 ms once, then simulate scrolling at 200 ms into the opening. The scrubbed wrapper must already be in the correct pose. Keep the essential action usable immediately. For each level 5 boundary record its geometry at 0, 50 and 100%, identify a stable anchor, name the incoming and outgoing elements, and state the reverse, phone and reduced behaviour. Replace vague verbs such as "animate" with a change in a measurable property.

For instance, let the large image own a bottom clip from 0 to 44% between .12 and .86. Let the incoming label move from 32% to 0 inside the area below it. The heading exits horizontally through a clipped line while the action remains stationary. On a phone shorten the travel and preserve the exposed subject. With reduced motion place the destination in ordinary reading order.

For each effect identify its element, property owner, trigger, range or duration, origin, target bounds, interruption and reduced path. Place scroll, hover and press on separate layers when they would overwrite the same transform. Include at least one useful implementation check per scene.

Example handoff. Measure two boxes in viewport space before animating either. Reserve both endpoints. Move one inert visual proxy from the first centre to the second while interpolating scale. Hide the proxy at the final pose. A reverse uses the same geometry. The real control and its focus stay in the DOM.
