# Interaction patterns and accessible states

Search by widget. Begin with its useful action. Establish resting, focused, active, pending, committed, cancelled and failure states before selecting an effect.

## Controls, overlays and navigation

Use custom visuals over semantic controls. Style the actual input or a visible proxy bound to a labelled input. Keep keyboard, autofill, form submission and validation intact. Replace a select or date interface only with a complete accessible equivalent. Hiding an interactive field with display: none removes its focus path.

| Model | Behaviour |
| --- | --- |
| Disclosure | Button toggles aria-expanded and controls a panel |
| Tabs | One selected tab, roving focus, arrows, Home and End, associated panels |
| Radio group | One choice, labelled group, arrow navigation |
| Switch | Immediate binary setting with a stable label |
| Combobox | Text input, active option, arrow traversal, Enter commit, Escape dismiss |
| Modal | Move focus inside, constrain it, Escape close, restore opener |
| Navigation | Links with meaningful destinations and aria-current for current page |

Use an outer focus indicator for composite fields. Keep a visible focus cue when the pointer leaves. Give icon buttons accessible names and a comfortable 44 px target where possible. Prevent background scroll chaining inside long overlays with overscroll-behavior: contain.

When hiding native scrollbar chrome, use scrollbar-width: none plus hidden WebKit scrollbar and button pseudo-elements. Keep overflow: auto, keyboard access, an edge cue and alternative controls. Test with a mouse without a horizontal wheel. Avoid scroll locks that survive closing.

## Card types and surfaces

| Kind | Primary content | Interaction |
| --- | --- | --- |
| Specimen | Large crop and short caption | Open detail via a real link |
| Comparison | Shared rows and units | Select a variant |
| Metric | Value, period, basis of comparison | Drill into supporting data |
| Task | Current state and next action | Resolve with undo |
| Poster | Image, date and location | Inspect schedule |
| Expandable | Summary and disclosure | Preserve the trigger and reading position |
| Stack | Ordered stages with a visible next edge | Reveal the current stage |

Use cards for independent items. For shared attributes prefer aligned rows. Keep a single link around a simple card. For secondary buttons use siblings with distinct hit areas. Avoid nested interactive elements, decorative pills and panels within panels.

For concentric corners with an even inset use outer radius = inner radius + padding + border width. A 12 px image radius and 12 px inset with no border yield 24 px outside. For large or asymmetric insets judge the surfaces independently. Use light layered shadows for elevation and edges for boundaries. Retain an outline or border in forced colours.

Match SVG stroke weight to the nearby text, use currentColor and adjust asymmetric shapes inside their viewBox. Mirror directional arrows in RTL and preserve universal symbols. Use the card focus and expansion section below.

## Card focus, stacks and expansion

Keep one stable hit region. Put tilt on an inner plane, image zoom on its child and the focus outline on the outer control. This prevents one transform from cancelling another and avoids enter/leave feedback.

For a fine pointing device map local x and y to [-1,1]. Rotate Y by 4 degrees times x and X by -4 degrees times y. Move a restrained reflection in the opposite direction. Sample the outer bounds after resize. Reset on pointerleave, pointercancel and focus loss. For keyboard use an edge and visible action. For touch use direct activation.

For a deck, store natural card tops before translation. Choose a dock line plus index times a 12 or 16 px reveal. Translate by the difference between current and desired top, bounded by the stack end. Keep the active card on top. If a focused card would be covered, switch to an expanded list. Do not hide focusable actions behind transparent layers.

For a card opening into detail, preserve its stable identity. Measure before and after layout, invert the delta and play back to identity. Avoid stretching text by animating a frame and fading in detail separately. Restore focus and scroll position on close.

## Rails, sliders and carousels

A rail lets visitors browse freely. A carousel has a selected slide. A range slider edits a scalar. A comparison handle reveals a boundary. Pick the semantic model before implementing drag.

**Free rail**. Keep native horizontal overflow and touch inertia. Add mouse drag only after a small movement threshold. Measure travel as max(0, scrollWidth - clientWidth). Preserve links on ordinary clicks. Surface a partial next item and accessible previous and next controls when scrollbars are hidden. Focus should bring items into view.

**Carousel**. Derive the active item from the nearest measured centre after settling. Use stable identities across resize and filtering. Expose position, labelled controls and a pause button for autoplay. Suspend on focus and hover. Avoid focusable clones. Keep autoplay off until requested for reduced motion.

**Comparison**. Clip two identically cropped images. Use a styled range control with a clear label and a value in percent. Map the handle and clip to one value. Test 0, 50 and 100, arrows, Home and End. Offer both original views separately when comparison conveys information.

**Continuous ticker**. Measure one complete group including the seam gap. Duplicate inert visuals until the viewport and one extra cycle are covered. At 40 px/s a 1200 px period takes 30 s. Preserve phase when resizing. Pause offscreen and on request. Show a static wrapping list without motion.

## Pointer and keyboard state machines

Model idle, pending, dragging, settling and cancelled. Accept the primary pointer and intended button. Record pointerId, start coordinates and initial value. Ignore other contacts. For a custom horizontal gesture declare touch-action: pan-y pinch-zoom before contact. Keep native touch handling on an ordinary rail.

1. Wait for 8 px of movement. Yield to vertical intent. When horizontal intent wins, capture the pointer on a stable element.
2. Update only the latest coordinates during pointermove. Render at most once per frame. Keep a short timestamped velocity sample.
3. On release choose the nearest legal snap point or project inertia for free movement. Suppress only the click produced by an actual drag. Do not swallow keyboard activation.
4. On pointercancel, lostpointercapture, unmount or window blur clear transient state and return to a valid value. Make cleanup idempotent. Capture loss can follow a normal release.
5. Provide buttons or a direct value input for every drag action. For reorder, announce item and new position. Escape cancels a pending move.

For a cursor follower, keep the system cursor, set pointer-events: none on decoration, ignore coarse devices and stop rendering at rest. For a magnetic button move the visible face a few pixels inside an unchanged target.

## Shared layout and view transitions

For a tab indicator, measure the selected tab relative to the track. Update offset and width in the same frame. Recalculate on font load, resize and direction change. The selected state belongs to the tab even if the indicator is absent.

For a layout change, record the first rectangle F, commit the new layout and read the last rectangle L. Invert with translation (F.left-L.left, F.top-L.top) and scale (F.width/L.width, F.height/L.height). Set origin to the top left. Animate to identity. Skip zero dimensions. Batch reads and writes. Avoid distorting children with a separate overlay.

For a same-document snapshot transition, feature-detect document.startViewTransition. Commit the change exactly once inside its callback or immediately on the fallback path. Assign a unique view-transition-name to each participating pair. Exclude unrelated sticky chrome. Avoid duplicate names in a single snapshot. Move focus to the real destination and preserve history.

For interrupted asynchronous exits, invalidate prior callbacks with a revision counter. A cancelled Animation.finished promise may reject. A CSS transitionend may never arrive when the duration is zero. Functional state must settle independently of visual completion.

## Forms, validation and feedback

Group related choices with fieldset and legend. Bind visible labels by matching for and id. Use name for submitted data, autocomplete for purpose, inputmode for keyboard hints and type for semantics. A postal code can contain leading zeroes. A quantity needs numeric operations. A password should support paste and password managers.

- Use required, minlength, maxlength, min, max and step where supported. Set custom validity only when necessary and clear it when corrected. Disabled controls are generally excluded from form data. Readonly is only available for certain fields.
- For a failed submission, preserve values, connect inline messages with aria-describedby, mark invalid fields and focus the error summary or first problem. Do not announce every keystroke.
- For file selection, accept is a hint. Validate actual content and size in the proper service. Revoke preview object URLs when no longer used. Provide a picker alongside drop.
- For async submission, model editing, pending, succeeded and recoverable failure. Capture the submitted values before disabling controls. Prevent duplicate commits. Distinguish cancellation from failure. Report progress only when measurable.
- For custom menus, keep option identity independent of translated labels. Test pointer, keyboard, touch and composition input. Do not intercept Enter while the user is choosing an IME candidate.

## Adaptive tables and charts

Classify columns by the decision. Keep identity, decisive value and action visible. Move secondary fields into an accessible detail row before hiding essential comparisons. At 360 px, show name and amount with a disclosure for reference, status history and notes. Keep the same underlying data and stable row key.

Use a caption and scoped headers. Put sorting on a button in the header. Set aria-sort on the active header. Align comparable numbers at the inline end with tabular figures and explicit units. Preserve selected identities through sort and filter. Announce the result count after a settled query.

| Question | Chart | Guard |
| --- | --- | --- |
| Which is larger? | Sorted bars | Zero baseline |
| How did it change? | Line | Mark missing intervals |
| What is the spread? | Histogram or box plot | Explain bins or quartiles |
| Are measures related? | Scatter | Label axes and outliers |
| How is a whole divided? | Stacked bar | Consistent denominator |

Provide a textual takeaway and data alternative. Make tooltips available on focus and tap. Use direct labels or patterns alongside colour. A loading chart must not imply measured zeroes.

## UX language and interface writing

| Term | Design question |
| --- | --- |
| Mental model | Where would a first-time visitor look for this action? |
| Affordance | What action is actually possible? |
| Signifier | Which visible cue suggests that action? |
| Mapping | Does the direction of a control match its effect? |
| Information scent | Can someone predict the destination from the label? |
| Wayfinding | Where am I and how do I get back? |
| Cognitive load | Which facts must be remembered across screens? |
| Progressive disclosure | Which detail can wait until a choice is made? |
| Recognition | Can people identify a recent choice without recalling its name? |
| Feedback | How quickly is receipt of input visible? |
| Feedforward | Can the consequence be inspected before committing? |
| Error prevention | Can an invalid choice be prevented with an explanation? |
| Recoverability | Can users undo or correct an action without retyping? |
| Discoverability | Can a touch visitor find the same action? |
| Friction | Which step costs time and what risk does it reduce? |
| Journey | What happens before arrival and after confirmation? |
| Usability test | Can a representative visitor finish without hints? |

Use specific verbs and stable nouns. Connect the button “Save draft” to “Draft saved”. For empty results distinguish “No projects yet” from “No projects match these filters”. Offer creation or clear filters accordingly. For a failed upload name the file, explain the limit and retain the rest of the form. Never imply a successful write before confirmation.

## Accessible motion and input

Build a usable baseline first. Enhance only when the effect is allowed. Observe live preference changes in script. When motion is reduced, cancel active timelines, unpin scenes, remove spacer height, stop autoplay and inertia, reset transforms and expose the current state. Explicitly requested playback can remain controllable.

~~~css
@media (prefers-reduced-motion: reduce) {
  html, .rail { scroll-behavior: auto }
  .stage { position: static; transform: none }
  .chapter { min-block-size: 0; block-size: auto }
  .art { animation: none; transition: none; opacity: 1; transform: none }
}
~~~

Scope selectors to the actual component and check specificity. CSS alone cannot stop JavaScript frame loops. Preserve the chosen tab, active image and form data. Provide pause, stop or hide for prolonged automatic movement. Avoid flashes.

Walk the page with Tab and Shift+Tab. Test Enter, Space, arrows and Escape according to each widget. Ensure no sticky header obscures focus. Avoid overriding browser find, zoom, history or editing shortcuts. Test coarse input without hover, non-drag alternatives, forced colours, enlarged text and screen reader names. A duplicate visual layer must contain no duplicate IDs or reachable controls.
