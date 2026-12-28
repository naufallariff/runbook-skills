# Depth, optics and rendering

Use a single section for the chosen technique. Plan one fallback pose for each interactive view.

## CSS 3D planes and perspective

Use CSS depth for planar media with real text. A perspective on the parent gives siblings a shared vanishing point. A perspective() transform affects one element. A shorter viewing distance exaggerates the near edge. Start near 1000 px for a 320 px wide card.

~~~css
.scene { perspective: 1000px }
.plane { transform-style: preserve-3d }
.face { backface-visibility: hidden }
.back { transform: rotateY(180deg) }
@media (prefers-reduced-motion: no-preference) {
  .plane { transition: transform 400ms cubic-bezier(.2,0,0,1) }
}
.plane[data-side="back"] { transform: rotateY(180deg) }
~~~

Stack faces in the same grid area. Mark the inactive face inert and hide it from assistive technology after moving focus safely. For reduced motion prefer ordinary content replacement. A hidden backface alone does not disable controls.

Keep clipping, opacity groups and filters outside the chain that must preserve depth. Use nested wrappers for independent rotation, translation and crop. Changing transform order changes the orbit. Test at 90 degrees for flicker and at 180 for mirrored labels. Use real geometry for curved silhouettes or changing occlusion.

## Interactive 3D direction

Start with one object and the decision it supports. A clasp needs an opening pivot, a shoe needs heel and sole views, a room needs clearance cues. Sketch front, detail and return poses. Choose a poster with the same crop and provide equivalent labelled views.

**Camera**. A perspective camera shows convergence. An orthographic camera preserves relative scale for diagrams. For a centred planar height H and vertical field of view f in radians, distance = H / (2*tan(f/2)). Check horizontal fit against aspect ratio too. Leave a safety margin for rotation. Keep near and far planes tight without clipping.

**Orbit**. Place the pivot at the intended centre of mass. Convert drag to azimuth and bounded elevation. Preserve the initial radius. Clamp zoom, offer reset and discrete views, and yield vertical page scrolling outside deliberate inspection. Use quaternion interpolation for compound poses. Store angles separately for deliberate full revolutions.

**Dolly and zoom**. Moving the camera changes perspective. Narrowing the field changes framing. To hold subject height during a dolly, keep distance times tan(f/2) constant. Lock the target and protect the near plane. Avoid repeated camera rushes.

**Scroll tour**. Map each chapter to a position, look target, object pose and annotation. Interpolate the camera along a smooth path with stable up direction. Project hotspots after updating matrices. Hide occluded or offscreen labels. Return to an ordered set of still views on small devices or reduced motion.

## Materials, light and shaders

| Subject | Surface cues | Motion test |
| --- | --- | --- |
| Brushed metal | Broad reflected strips, directional grain, rough edges | Highlight sweeps across bevels |
| Frosted glass | Soft transmission, thicker rim, restrained tint | Text remains legible over the darkest and brightest content |
| Uncoated paper | Diffuse light, fibre, small contact shadow | Page lifts around the binding |
| Glazed ceramic | Broad body colour, tight glaze highlight | Silhouette separates from ground through rotation |
| Cloth | Weave scale, soft grazing light, folds at tension points | Anchors remain fixed under pull |

Use a key for shape, a weaker fill for shadow detail and a rim only when the silhouette needs separation. Match floor contact and shadow softness to the light size. Treat colour textures as colour data and normal, roughness and metallic maps as linear data. Confirm renderer output conversion once.

A vertex shader changes geometry. A fragment shader changes pixel appearance. A uniform carries scene-wide values such as time or pointer position. UV coordinates address texture space. For a ripple, correct the aspect of distance from the pointer, apply a decaying radial wave and sample a bounded displacement. Fade displacement at the edges. Avoid warping text. Reduce resolution or remove extra passes first when GPU time rises.

## Canvas, SVG and render loops

SVG suits scalable shapes and a small number of addressable marks. Canvas 2D suits dense drawing or image sequences. A GPU scene earns its cost when lighting, occlusion or geometry matters. Retain DOM labels, controls and a poster or table alongside the visual.

- Size the canvas in CSS pixels. Set its backing dimensions to rounded CSS size times a capped pixel ratio. Reset the drawing transform after changing dimensions. Doubling both axes quadruples pixel count.
- Draw a path with beginPath, moveTo, lineTo or bezierCurveTo, then fill or stroke. Scope transforms and clipping with save and restore. Begin new paths explicitly. For SVG line drawing measure getTotalLength and reduce stroke-dashoffset from that length to zero.
- For N frames select round(p*(N-1)). Decode the current frame and a bounded neighbourhood biased towards travel. Retain the last good frame. Ignore stale decodes after a jump. A 1920 by 1080 RGBA frame uses about 7.9 MiB before overhead.
- For video, wait for metadata and a finite duration. Coalesce seeks. Avoid piling work onto a pending seek. Provide controls, captions where needed and a poster if playback fails.
- Render on demand. Suspend outside the viewport and when hidden. On context loss fall back to the poster. On restoration rebuild resources from retained descriptions. On teardown cancel frames, detach observers and release owned textures, buffers and programs. Avoid disposing resources shared with another scene.

## Springs, smoothing and inertia

A spring accelerates towards its target. With displacement x from equilibrium and velocity v, acceleration is (-k*x - c*v)/m. Increase stiffness k for a faster return. Increase damping c to remove oscillation. Critical damping is 2*sqrt(k*m). Start at mass 1, stiffness 400 and damping 40 for a quiet settle. Library duration and bounce parameters may use different models.

For an interactive simulation, integrate velocity before position in small fixed steps, cap elapsed time after a suspended tab, and stop when speed and distance are both negligible. Preserve velocity on retarget. Snap exactly to the destination when resting. Avoid springing opacity or informational numbers.

For a trailing highlight, interpolate by 1 - exp(-dt/tau), with dt and tau in seconds. At tau .08 the highlight closes about 63 percent of the gap in 80 ms. A fixed interpolation fraction per frame changes feel at 120 Hz. Never smooth the actual hit target.

For free inertia with exponential decay, project stopping position as position + velocity * tau. Clamp to bounds. On renewed contact stop inertia immediately. A pager instead chooses one legal destination and settles there.

## Performance and review protocol

At 60 Hz a frame spans about 16.7 ms, at 120 Hz about 8.3 ms. The browser needs part of that time. Profile actual traces and separate scripting, style, layout, paint, raster and composition.

| Symptom | Investigate | First experiment |
| --- | --- | --- |
| First scroll jumps | Late media, font swap, stale trigger geometry | Reserve dimensions and refresh once ready |
| Pointer movement stalls | Synchronous layout reads after writes | Cache bounds and batch writes |
| Large blur stutters | Paint area and intermediate textures | Shrink the surface or use a still image |
| Memory rises with navigation | Retained observers, clones, frames, GPU assets | Count allocations across three mount cycles |
| Typing lags | Broad rerenders or heavy parsing | Isolate input and defer derived work |
| Background burns power | Permanent loops or hidden players | Pause on visibility and render only when dirty |

Load the first meaningful visual promptly. Lazy-load secondary embeds and heavy scenes. Use will-change only after identifying a concrete compositing issue and release it afterwards. Check loading, interaction and layout stability with representative data.

Review a normal playback, a slow replay and a reversal halfway through. Freeze at start, middle and finish. Check corners, crop, focus and handoff alignment. Repeat with missing media, delayed fonts and reduced motion. Report observed defect, affected task, proposed change and retest. Separate verified behaviour from assumptions.
