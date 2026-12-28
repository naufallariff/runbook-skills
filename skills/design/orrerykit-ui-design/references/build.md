# Implement a complete surface

## Delivery

For HTML use one complete document with language, UTF-8, viewport, title, inline styles and script, real navigation, main, named sections and a meaningful ending. For React keep equivalent reading order in a single component, keep committed data in state, attach visual effects to refs and return the disposer from each effect. Use the available renderer and assets. A single file may reference permitted media when network access is allowed. Embed actual assets for explicit offline delivery.

## Mount a scene

Use [scene.js](../templates/scene.js) for reversible scroll geometry. Copy mountScene and just the selected factory into the implementation. Never import a private template path into the final site. Apply one factory per chapter. Keep the action and content in ordinary flow if any enhancement is unavailable.

- Use an unpadded chapter without borders. Its first child is the stage. Do not put other flow content inside the chapter. Style the stage with a stable block size that fits the viewport. Keep its ancestors free of clipping scroll containers. Clip only its inner visual layer. Measure sticky header height for the inset.
- **scatterScene** expects at least three decorative .fragment layers around a central focal object. Give each its own resting position. Use an inner child for independent artwork rotation, hover or press. Clip the artwork inside the stage. A visible final subject remains when the fragments clear.
- **apertureScene** expects one full-stage .mask above the background, with the uncropped image already covering the frame, and optional .line elements behind the moving edge. Use inert duplicate lettering for clipping. Keep the semantic heading in a readable place. Put scrolling transforms on separate wrappers from any photo tilt.
- **railScene** expects .viewport containing .rail with display flex, width max-content and non-shrinking items. Keep native overflow-x auto and provide labelled navigation alternatives. Put all gaps within the rail, without horizontal viewport padding. Keyboard focus releases the pin to native browsing. Use the native rail on small screens and in right-to-left layouts.
- The factories use independent translate and rotate properties. Keep the baseline if unsupported. Use a separate action handler to update the real selection. Scroll controls presentation only.

~~~js
function attachChapters(root) {
  if (!window.ResizeObserver || !window.matchMedia ||
      !window.CSS?.supports('translate', '1px') ||
      !CSS.supports('clip-path', 'polygon(0 0,100% 0,0 100%)')) return () => {}
  const header = root.querySelector('[data-fixed-header]')
  const inset = () => header?.offsetHeight || 0
  const disposers = []
  const factories = { photo: photoScene, fan: fanScene, scatter: scatterScene, aperture: apertureScene, rail: railScene }
  for (const section of root.querySelectorAll('[data-scene]')) {
    const factory = factories[section.dataset.scene]
    if (factory) disposers.push(mountScene(section, factory, { inset: factory === photoScene ? () => 0 : inset }))
  }
  return () => disposers.forEach(dispose => dispose())
}
~~~

Call attachChapters(document) after markup or return attachChapters(root.current) from a React effect after mount. Remove unused entries from the factory map if copying a subset. Reconnect after replacing stage nodes. Use a separate inner wrapper when the photo needs its own animation. Recheck geometry after a breakpoint or a font swap.

## Full-screen photo into a new surface

Use the following fragment for bottom entry. Replace every sample string, asset, colour and crop with a decision based on the actual picture. Put navigation over the image, reserve space inside the stage and leave the first photograph uncropped by any decorative shape. The fixed controls are siblings of moving layers. Keep the link legible on both surfaces. The foreground is a decorative preview of the next heading. Give the real destination the matching id and heading outside the pin. Never hide the only copy of important information.

~~~html
<section data-scene="photo">
  <div class="cover">
    <div data-foreground data-motion aria-hidden="true">Print editions</div>
    <div data-photo data-motion><img src="cover.webp" alt="Wet sheets hanging from a drying rack" fetchpriority="high"></div>
    <h1 data-heading data-motion><span><b>Fresh</b></span><span><b>ink</b></span></h1>
    <a href="#collection"><span>Explore prints</span></a>
  </div>
</section>
~~~

~~~css
body { margin: 0 }
.cover { position: relative; isolation: isolate; overflow: clip; min-height: 100vh; min-height: 100dvh;
  display: grid; align-content: center; box-sizing: border-box; padding: 96px 6vw 112px;
  color: #fff9ef; background: #172424 }
.cover [data-photo], .cover img { position: absolute; inset: 0; width: 100%; height: 100% }
.cover [data-photo] { z-index: -1; background: #182322; overflow: hidden }
.cover img { object-fit: cover; object-position: 56% 48%; transform-origin: 56% 48% }
.cover [data-foreground] { position: absolute; z-index: -2; inset: auto 6% 20% 6%;
  font: bold clamp(32px,7vw,112px)/1 sans-serif }
.cover h1 { margin: 0; width: fit-content; font: 900 clamp(64px,13vw,200px)/.96 sans-serif; letter-spacing: -.05em }
.cover h1 span { display: block; overflow: clip; padding: .06em .08em }
.cover b, .cover a span { display: block }
.cover a { position: absolute; left: 6%; bottom: max(32px, env(safe-area-inset-bottom));
  padding: 16px 24px; background: #fff9ef; color: #172424; font: bold 16px/1.25 sans-serif }
.cover a:focus-visible { outline: 4px solid currentColor; box-shadow: 0 0 0 8px #fff9ef }
@media (max-width: 719px) {
  .cover img { object-position: 68% 48%; transform-origin: 68% 48% }
  .cover h1 { font-size: 21vw }
}
@media (prefers-reduced-motion: no-preference) {
  .cover img { animation: settle 960ms cubic-bezier(.2,.7,.2,1) both }
  .cover b { animation: printIn 620ms cubic-bezier(.2,.8,.25,1) both }
  .cover span:nth-child(2) b { animation-delay: 72ms }
  .cover a span { transition: translate 160ms ease-out }
  .cover a:is(:hover,:focus-visible) span { translate: 4px }
  .cover a:active span { translate: 0 4px }
  @keyframes settle { from { transform: scale(1.065) } }
  @keyframes printIn { from { transform: translateY(108%) } }
}
~~~

Mount with mountScene(document.querySelector('[data-scene="photo"]'), photoScene) once. Add a directional contrast layer inside data-photo where required. Use the actual empty space, then test the most difficult frame. If the subject is right of centre, a left opening can work with data-edge="left" on the stage. Constrain the preview to the left 44% and move the action clear on wide screens. Return to bottom entry below 720 px. For a short viewport or large text the factory changes to normal-flow travel.

For a second exchange use data-scene="fan" on a chapter. Inside its first child arrange three or more decorative images side by side in their final positions. Add data-leaf and data-motion to each moving wrapper. Clip only the visual group. Use fanScene to open the fan into a straight line before the functional picker. Put the real options beside or below this scene, never under overlapping art. Pass { flow: true } as the third argument for a shorter, unpinned passage. Use other mechanisms when a fan would repeat the first shape.

## Combine mechanisms

For a layered opening, keep the subject still while surrounding pieces separate. Match the central subject to an enlarged crop at the same screen position. In the next chapter expand an aperture across that crop. Then allow a quiet reading interval before a rail takes over. Avoid a stack of full-height pins that delays the visitor's goal. To combine effects in one stage, write a single factory that measures both sets of bounds, drives each interval through its draw function and clears both. Never mount competing pins on one chapter.

## Mapping recipes to geometry

- **Dock a tool.** Measure a source and a reserved destination in the same coordinate system. Transform a non-interactive proxy from the source centre towards the destination centre. Scale by the ratio of widths. At the endpoint remove the proxy. Keep one actual control with an unchanged accessible name.
- **Horizontal track.** Travel equals max(0, track.scrollWidth - viewport.clientWidth). Set chapter height to stage height plus travel on resize. Set x to -p times travel for leftward motion. When travel vanishes remove pinning. If the track contains links, reveal the focused item or switch to ordinary scrolling. Never trap Tab behind a translated edge.
- **Docked deck.** Keep list and selection order stable. Older sheets move up by 12 px times their capped depth and shrink by .045 per level. Release the last sheet before the next heading. Use normal flow for interactive cards whose targets could be hidden.
- **Follow a path.** Let L be the SVG path length. For each p sample the position at pL and the tangent using points a short distance before and after. Use atan2 for angle and offset the object around its own centre. Keep SVG and path in the same viewBox.
- **Masked text.** Wrap lines only after font metrics settle. Keep a readable original. Avoid splitting connected scripts, links or live input. Recompute on width change. A title exiting through its baseline can reveal the next heading with the same mask direction.
- **Retarget.** For a trailing light approach the new target by a fraction 1 - exp(-dt/.08) with dt in seconds. Keep hit targets immediate. Stop near rest. For a release spring start with mass 1, stiffness 400 and damping 40. Preserve velocity on reversal.

## Exit criteria

A scene is complete when its first, middle and last poses are legible, a fast jump lands correctly, a reverse follows the same curve and the next section is reachable. Verify a deep link, back navigation and reloading halfway. Trigger the primary control twice rapidly. Stop animation while changing the motion preference. Check that no hidden content, residual blank chapter or stuck input remains.
