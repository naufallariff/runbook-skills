# Frontend implementation by stack

Open the section for the chosen language. Prefer widely supported features and progressive enhancement. When capabilities are unknown, choose a working baseline and guard optional features.

## Semantic document architecture

Start with standards mode, the correct language and encoding, a viewport that permits zoom and a unique title. Provide a skip link before repeated navigation. Keep reading order coherent before adding layout.

~~~html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Material samples</title>
</head>
<body>
  <a href="#samples">Skip to samples</a>
  <main id="samples">
    <h1>Material samples</h1>
    <section aria-labelledby="finish">
      <h2 id="finish">Surface finish</h2>
      <details>
        <summary>How to compare reflections</summary>
        <p>Turn each sample towards the same light.</p>
      </details>
    </section>
  </main>
</body>
</html>
~~~

| Meaning | Element choice |
| --- | --- |
| Major destinations | nav with links, distinct names for multiple regions |
| Independent item | article with its own heading |
| Thematic chapter | section with a heading |
| Ancillary explanation | aside |
| Illustration and caption | figure and figcaption |
| Term and definition | dl, dt, dd |
| Ordered procedure | ol and li |
| Date | time with a machine-readable datetime |
| Bounded measurement | meter |
| Task completion | progress, omit value while indeterminate |
| Calculation | output associated with inputs |
| Directionally isolated name | bdi |
| Reusable inert markup | template, clone its content |
| Media variants | picture, source, final img with appropriate alt |

Use div and span for grouping without additional meaning. Distinguish a real href for navigation from a button with type="button" for an action. Avoid interactive descendants inside another interactive control. Test parsing in the rendered DOM because browsers repair invalid nesting.

## Cascade, values and selectors

Establish reset, tokens, base, components and overrides in explicit layers when compatible with existing styles. For ordinary author rules unlayered styles outrank layered rules. Important declarations reverse layer precedence. Inspect the winning declaration before adding specificity.

| Intent | Syntax | Constraint |
| --- | --- | --- |
| Immediate child | .rail > li | Excludes deeper lists |
| Following neighbour | input + label | Requires adjacency |
| Later siblings | h2 ~ p | Same parent |
| Zero specificity grouping | :where(article, aside) | Useful for overridable defaults |
| Shared alternatives | :is(h2, h3) | Most specific argument counts |
| Parent state | .field:has(:invalid) | Scope to a small subtree |
| Keyboard focus | :focus-visible | Preserve visible fallback |
| Composite focus | :focus-within | Includes descendants |
| Marker | li::marker | Limited styling |
| Modal backdrop | dialog::backdrop | Requires top layer |

Use rem for scalable sizes, em for local proportions, ch as an approximate measure, fr for remaining track space, cqi for container-relative sizing and percentages only after identifying the reference box. At a 16 px reference, 20 px equals 1.25 em. Nested em values compound.

Use calc for mixed lengths, min to cap, max for floors and clamp for a bounded range. Set custom property fallbacks for missing tokens. Register a typed custom property with @property when interpolation matters. Check syntax, inheritance and initial value. Treat a mask as alpha or luminance coverage and clip-path as a hard geometric boundary. Neither replaces semantic hiding.

## Progressive CSS animation

Keep final content visible by default. Enable the animation only when the timeline and motion preference allow it. Assign animation-timeline after the shorthand because the shorthand resets it.

~~~css
@keyframes reveal-plate {
  from { transform: translateY(16px); opacity: .65 }
  to { transform: translateY(0); opacity: 1 }
}
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) and (animation-range: entry 0% cover 30%) {
    .plate-art {
      animation: reveal-plate auto linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 30%;
    }
  }
}
~~~

Use a decorative layer without focus targets. For scroll progress across a scroller use scroll() with the intended axis. A named timeline must be in scope of the consumer. For multiple nested scrollers verify which one drives the effect.

For state changes list only the changing properties. Use @starting-style for supported first-render transitions and transition-behavior: allow-discrete only with a tested fallback. Check interpolation type. Matching numeric dimensions can interpolate, discrete values switch and arbitrary strings in unregistered custom properties do not tween as numbers. A clip or blur may still require expensive paint. Profile the largest visible area.

## JavaScript for dynamic interfaces

| Need | Vocabulary | Failure to prevent |
| --- | --- | --- |
| Transform results | map, filter, flatMap, reduce | Returning undefined from a mapper |
| One match or predicate | find, findIndex, some, every | Treating index 0 as missing |
| Preserve inputs | spread, slice, toSorted, toSpliced, with | Mutating shared state or assuming deep copy |
| Identity | Map, Set, WeakMap | Using translated labels as IDs |
| Optional data | optional chaining, nullish coalescing | Losing legitimate zeroes or false |
| Formatting | Intl.NumberFormat, DateTimeFormat, RelativeTimeFormat, ListFormat | Hard-coded separators or time zones |
| Unicode | normalize, Intl.Segmenter | Splitting combining sequences |
| Async group | Promise.all, allSettled, any, race | Expecting losing operations to cancel |
| Stream | async iterator, for await...of | Reading an entire large response unnecessarily |
| Encapsulation | closures, ESM imports and exports | Shared mutable state across instances |

Use a pure state transition for the decision and a small rendering function for DOM updates. Keep item identity separate from its visible index. Model the empty list before computing a modulo. Derive filtered data from query and source. Cache only after measuring a cost.

Promises schedule microtasks. A long chain can delay paint. Use requestAnimationFrame for visual writes, debounce expensive work after a pause and throttle work that needs a maximum frequency. A timer is a wake-up request. Compute deadlines from timestamps to survive inactive tabs.

## DOM lifecycle and event handling

Use children for element navigation and childNodes when whitespace or text matters. querySelectorAll returns a static collection. A live collection can change during removal. Use closest for delegation and verify containment. Across a shadow boundary inspect composedPath when appropriate.

~~~js
function bindRail(root, select) {
  const scope = new AbortController()
  root.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return
    const item = event.target.closest('button[data-item]')
    if (!item || item.closest('[data-rail]') !== root) return
    select(item.dataset.item)
  }, { signal: scope.signal })
  return () => scope.abort()
}
~~~

The root carries data-rail. Each item is a labelled button with a unique data-item. A click on its nested SVG must select once. A nested rail must remain independent. After disposal, clicking must have no effect.

Use input for ongoing edits, change for a committed value, submit for the form, keydown for shortcuts and click for semantic activation. Avoid duplicating native Enter and Space behaviour. Capture travels inward. Bubbling travels outward. preventDefault cancels a cancelable default action. stopPropagation affects delivery. Passive listeners cannot cancel scrolling.

Disconnect observers, clear timers, cancel pending frames and remove long-lived subscriptions. Use textContent for untrusted text. Do not compose HTML from user input. Keep data attributes for behaviour separate from styling classes.

## Strict TypeScript vocabulary

Use unknown at untrusted boundaries. Validate shape and values before narrowing. A type assertion emits no runtime check. Model mutually exclusive states as a discriminated union so a failed view cannot accidentally display a successful payload.

~~~ts
type Load<T> =
  | { kind: "idle" }
  | { kind: "pending"; requestId: number }
  | { kind: "ready"; items: readonly T[] }
  | { kind: "failed"; message: string }

function summary<T>(state: Load<T>): string {
  switch (state.kind) {
    case "idle": return "Choose a collection"
    case "pending": return "Loading"
    case "ready": return String(state.items.length)
    case "failed": return state.message
    default: {
      const missing: never = state
      return missing
    }
  }
}
~~~

| Construct | Use |
| --- | --- |
| keyof T and T[K] | Constrain a column and derive its value type |
| typeof and as const | Derive literal options from a constant |
| satisfies | Validate a token map while retaining inference |
| Record, Pick, Omit | Map keys or project a public shape |
| Partial, Required, Readonly | Shallow update, completeness and mutability contracts |
| Exclude, Extract, NonNullable | Filter a union |
| Parameters, ReturnType, Awaited | Derive a boundary from a function |
| Conditional types and infer | Capture a nested shape |
| Mapped and template literal types | Construct constrained key families |
| Tuple and readonly tuple | Preserve coordinate order |
| Type predicate | Connect a real runtime check to narrowing |

When a compiler configuration is available, check its target, libraries and module resolution. A library definition can make an unavailable browser API type-check. Use import type for type-only dependencies. Keep business logic pure and browser types at the boundary. Test missing keys, stale responses, empty arrays and null refs.

## React rendering and interaction

Use a single exported component with ordinary hooks and scoped styles when no version is specified. If runtime details are available, check the renderer and the packages that will actually run the component. Type declarations alone cannot establish runtime support.

| Concern | Starting point |
| --- | --- |
| Selected identity | useState with a stable item key |
| Related transitions | useReducer with explicit actions |
| Derived list | Compute during render, memoise only meaningful cost |
| Mutable animation handle | useRef without rendering each frame |
| Browser subscription | useEffect with symmetric cleanup |
| Pre-paint measurement | useLayoutEffect only for a visible positioning error |
| Shared external snapshot | useSyncExternalStore |
| Linked labels | useId, separate from list keys |
| Responsive typing | Keep the input urgent, defer expensive consumers with useDeferredValue |
| Non-urgent state | startTransition or useTransition |

Keep render pure. Use event handlers for user commands. Effects synchronise external resources. Setup, cleanup and setup again should leave one active subscription. Stop every animation and disconnect every observer on teardown. Keep stable keys when reordering. Use a changed key deliberately to reset state.

Use specialised features such as useActionState, useOptimistic, useEffectEvent, Activity or ViewTransition only when the target runtime supports them. Keep form actions usable with ordinary state and event handlers. Scheduling a React update and animating a visual transition are separate jobs.

Profile the frequently updated subtree first. Inspect provider identity, expensive row work, stale closures, missing error recovery and unsafe markup. Verify server and client initial markup match. Keep browser measurements out of server rendering.

## URLs, localisation and network boundaries

Use UTF-8 for documents. Set lang to a valid language tag such as en-GB or id-ID. A region alone does not identify a language. Use dir for writing direction and bdi around user-supplied names. Escape text in the correct context. HTML character references, CSS escapes and URL encoding have different grammars.

Use URL for resolution and URLSearchParams for query fields. Encode an individual path segment once. Keep fragment identifiers stable. Preserve unrelated filters and back navigation. Never put credentials or private form values in a shareable URL.

| Method | Intended operation |
| --- | --- |
| GET / HEAD | Retrieve a representation or its headers |
| POST | Submit a command or create under a collection |
| PUT | Replace at a known address |
| PATCH | Apply a partial modification |
| DELETE | Request removal |
| OPTIONS | Inspect communication options |

Distinguish 200 success, 201 created, 202 accepted for later processing, 204 without a body and 304 cache validation. Handle 400 invalid input, 401 authentication, 403 refusal, 404 missing, 409 conflict, 422 semantic validation, 429 rate limiting and 5xx server failure separately. A resolved fetch can still carry an error status. Check status before parsing. Honour Retry-After where applicable.

Separate browser interaction from Node.js tools and server handlers. Keep request code in an adapter. Cancel obsolete reads and check a request identity before committing the result. Cancelling the client does not undo a server write. Reconcile uncertain commits before retrying.
