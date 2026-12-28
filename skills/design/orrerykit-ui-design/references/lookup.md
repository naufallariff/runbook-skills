# Identifier lookup only

Search this file for a specific term or interface. Read only the matching line. Never use this file as initial design context. A name in an index is a lead for verification. Confirm the exact receiver, event spelling, syntax, release and target support before coding. Feature records can use descriptive names, such as next-sibling for the + combinator and data_attributes for data-*.

CSS grammar uses angle brackets for placeholders, | for alternatives, ? for optional values and # for comma-separated repetition. JSX names may include legacy or type-only symbols. Check the runtime before using an export.

## CSS grammar finder

- at-rules | `charset container counter-style font-face font-feature-values font-palette-values function import keyframes layer media namespace page position-try property scope starting-style supports`
- at-rules | `view-transition`
- selectors | `active active-view-transition active-view-transition-type after any-link attribute autofill backdrop before buffering checked checkmark child class cue default defined descendant details-content`
- selectors | `dir disabled empty enabled file-selector-button first first-child first-letter first-line first-of-type focus focus-visible focus-within fullscreen future grammar-error has has-slotted heading`
- selectors | `highlight host hostfunction hover id in-range indeterminate invalid is lang last-child last-of-type left link list marker modal muted namespace nesting next-sibling not nth-child nth-last-child`
- selectors | `nth-last-of-type nth-of-type only-child only-of-type open optional out-of-range part past paused picker picker-icon picture-in-picture placeholder placeholder-shown playing popover-open read-only`
- selectors | `read-write required right root scope seeking selection slotted spelling-error stalled state subsequent-sibling target target-text type universal user-invalid user-valid valid view-transition`
- selectors | `view-transition-group view-transition-image-pair view-transition-new view-transition-old visited volume-locked where`
- types | `abs acos anchor anchor-size angle angle-percentage asin atan atan2 attr basic-shape blend-mode calc calc-keyword clamp color corner-shape-value cos counter counters dashed-function dimension`
- types | `easing-function env exp filter-function flex global_keywords gradient hypot ident if image integer length length-percentage line-style line-width log max min mod number overflow percentage`
- types | `position pow progress random ratio ray rem resolution round sibling-count sibling-index sign sin sqrt string superellipse tan text-edge time timeline-range-name transform-function type url`
- types | `var`
- Values and functions under anchor | `is_animatable`
- Values and functions under anchor-size | `inset_margin is_animatable`
- Values and functions under angle | `deg grad rad turn`
- Values and functions under attr | `attr-name_accepts_namespaces declaration-value fallback raw-string type_function`
- Values and functions under basic-shape | `circle ellipse inset path polygon rect shape xywh`
- Values and functions under calc | `color_component gradient_color_stops nested number_values typed_division_produces_unitless_number`
- Values and functions under calc-keyword | `NaN e infinity pi`
- Values and functions under color | `alpha color color-mix contrast-color currentcolor from_currentcolor hsl hsla hwb lab lch light-dark named-color oklab oklch rgb rgb_hexadecimal_notation system-color transparent`
- Values and functions under corner-shape-value | `bevel notch round scoop square squircle superellipse`
- Values and functions under easing-function | `cubic-bezier linear-function steps`
- Values and functions under env | `safe-area-inset-bottom safe-area-inset-left safe-area-inset-right safe-area-inset-top titlebar-area-height titlebar-area-width titlebar-area-x titlebar-area-y`
- Values and functions under filter-function | `blur brightness contrast drop-shadow grayscale hue-rotate invert opacity saturate sepia`
- Values and functions under global_keywords | `inherit initial revert revert-layer revert-rule unset`
- Values and functions under gradient | `conic-gradient linear-gradient radial-gradient repeating-conic-gradient repeating-linear-gradient repeating-radial-gradient`
- Values and functions under if | `style`
- Values and functions under image | `cross-fade filter image-set paint`
- Values and functions under length | `Q cap ch container_query_length_units em ex ic lh rcap rch rem rex ric rlh vb vh vi viewport_percentage_units_dynamic viewport_percentage_units_large viewport_percentage_units_small vmax`
- Values and functions under length | `vmin vw`
- Values and functions under mod | `mixed_type_parameters`
- Values and functions under number | `scientific_notation`
- Values and functions under overflow | `clip`
- Values and functions under position | `four_value_syntax keyword_value_syntax`
- Values and functions under random | `auto dashed-ident element-scoped fixed property-index-scoped property-scoped step`
- Values and functions under ray | `position size`
- Values and functions under rem | `mixed_type_parameters`
- Values and functions under resolution | `dpcm dpi dppx x`
- Values and functions under round | `mixed_type_parameters`
- Values and functions under sign | `typed_division_produces_unitless_number`
- Values and functions under string | `unicode_escaped_characters`
- Values and functions under text-edge | `alphabetic cap ex text`
- Values and functions under timeline-range-name | `scroll`
- Values and functions under transform-function | `matrix matrix3d perspective rotate rotate3d rotateX rotateY rotateZ scale scale3d scaleX scaleY scaleZ skew skewX skewY translate translate3d translateX translateY translateZ`
- Values and functions under url | `cross-origin referrer-policy`
- Values and functions under var | `nested_references`

## Documents, layout and controls

- Window | `afterprint_event alert appinstalled_event beforeinstallprompt_event beforeprint_event beforeunload_event blur_event browser cancelAnimationFrame cancelIdleCallback close closed confirm cookieStore`
- Window | `customElements devicePixelRatio devicemotion_event deviceorientation_event deviceorientationabsolute_event document documentPictureInPicture error_event focus focus_event frameElement frames`
- Window | `gamepadconnected_event gamepaddisconnected_event getComputedStyle getSelection hashchange_event history innerHeight innerWidth languagechange_event length load_event localStorage location`
- Window | `locationbar matchMedia menubar message_event messageerror_event moveBy moveTo name navigation navigator offline_event online_event open opener originAgentCluster outerHeight outerWidth pagehide_event`
- Window | `pagereveal_event pageshow_event pageswap_event parent personalbar popstate_event postMessage print prompt pushManager rejectionhandled_event requestAnimationFrame requestIdleCallback resizeBy`
- Window | `resizeTo resize_event screen screenLeft screenTop screenX screenY scroll scrollBy scrollTo scrollX scrollY scrollbars self sessionStorage setResizable speechSynthesis statusbar stop storage_event`
- Window | `toolbar top unhandledrejection_event unload_event visualViewport window`
- Document | `DOMContentLoaded_event Document URL activeElement activeViewTransition adoptNode adoptedStyleSheets append ariaNotify body caretPositionFromPoint characterSet childElementCount children close`
- Document | `compatMode contentType cookie createAttribute createAttributeNS createCDATASection createComment createDocumentFragment createElement createElementNS createExpression createNodeIterator createProcessingInstruction`
- Document | `createRange createTextNode createTreeWalker currentScript customElementRegistry defaultView designMode dir doctype documentElement documentURI elementFromPoint elementsFromPoint embeds evaluate`
- Document | `exitFullscreen exitPictureInPicture exitPointerLock firstElementChild fonts forms fragmentDirective fullscreenElement fullscreenEnabled fullscreenchange_event fullscreenerror_event getAnimations`
- Document | `getElementById getElementsByClassName getElementsByName getElementsByTagName getElementsByTagNameNS getSelection hasFocus hasStorageAccess hasUnpartitionedCookieAccess head hidden images`
- Document | `implementation importNode lastElementChild lastModified links location moveBefore open parseHTMLUnsafe_static parseHTML_static pictureInPictureElement pictureInPictureEnabled plugins pointerLockElement`
- Document | `pointerlockchange_event pointerlockerror_event prepend querySelector querySelectorAll readyState readystatechange_event referrer replaceChildren requestStorageAccess scripts scroll_event`
- Document | `scrollend_event scrollingElement securitypolicyviolation_event selectionchange_event startViewTransition styleSheets timeline title visibilityState visibilitychange_event`
- Node | `appendChild baseURI childNodes cloneNode compareDocumentPosition contains firstChild getRootNode hasChildNodes insertBefore isConnected isDefaultNamespace isEqualNode isSameNode lastChild`
- Node | `lookupNamespaceURI lookupPrefix nextSibling nodeName nodeType nodeValue normalize ownerDocument parentElement parentNode previousSibling removeChild replaceChild selectstart_event textContent`
- Element | `after animate animationcancel_event animationend_event animationiteration_event animationstart_event append ariaActiveDescendantElement ariaAtomic ariaAutoComplete ariaBrailleLabel ariaBrailleRoleDescription`
- Element | `ariaBusy ariaChecked ariaColCount ariaColIndex ariaColIndexText ariaColSpan ariaControlsElements ariaCurrent ariaDescribedByElements ariaDescription ariaDetailsElements ariaDisabled ariaErrorMessageElements`
- Element | `ariaExpanded ariaFlowToElements ariaHasPopup ariaHidden ariaInvalid ariaKeyShortcuts ariaLabel ariaLabelledByElements ariaLevel ariaLive ariaModal ariaMultiLine ariaMultiSelectable ariaNotify`
- Element | `ariaOrientation ariaOwnsElements ariaPlaceholder ariaPosInSet ariaPressed ariaReadOnly ariaRequired ariaRoleDescription ariaRowCount ariaRowIndex ariaRowIndexText ariaRowSpan ariaSelected`
- Element | `ariaSetSize ariaSort ariaValueMax ariaValueMin ariaValueNow ariaValueText assignedSlot attachShadow attributes auxclick_event before beforeinput_event beforematch_event blur_event checkVisibility`
- Element | `childElementCount children classList className click_event clientHeight clientLeft clientTop clientWidth closest compositionend_event compositionstart_event compositionupdate_event computedStyleMap`
- Element | `contentvisibilityautostatechange_event contextmenu_event copy_event currentCSSZoom customElementRegistry cut_event dblclick_event firstElementChild focus_event focusin_event focusout_event`
- Element | `fullscreenchange_event fullscreenerror_event getAnimations getAttribute getAttributeNS getAttributeNames getAttributeNode getAttributeNodeNS getBoundingClientRect getClientRects getElementsByClassName`
- Element | `getElementsByTagName getElementsByTagNameNS getHTML gotpointercapture_event hasAttribute hasAttributeNS hasAttributes hasPointerCapture id innerHTML input_event insertAdjacentElement insertAdjacentHTML`
- Element | `insertAdjacentText keydown_event keyup_event lastElementChild localName lostpointercapture_event matches mousedown_event mouseenter_event mouseleave_event mousemove_event mouseout_event mouseover_event`
- Element | `mouseup_event moveBefore namespaceURI nextElementSibling outerHTML part paste_event pointercancel_event pointerdown_event pointerenter_event pointerleave_event pointermove_event pointerout_event`
- Element | `pointerover_event pointerrawupdate_event pointerup_event prefix prepend previousElementSibling querySelector querySelectorAll releasePointerCapture remove removeAttribute removeAttributeNS`
- Element | `removeAttributeNode replaceChildren replaceWith requestFullscreen requestPointerLock role scroll scrollBy scrollHeight scrollIntoView scrollLeft scrollTo scrollTop scrollWidth scroll_event`
- Element | `scrollend_event securitypolicyviolation_event setAttribute setAttributeNS setAttributeNode setAttributeNodeNS setHTML setHTMLUnsafe setPointerCapture shadowRoot slot tagName toggleAttribute`
- Element | `touchcancel_event touchend_event touchmove_event touchstart_event transitioncancel_event transitionend_event transitionrun_event transitionstart_event wheel_event`
- HTMLElement | `HTMLElement accessKey accessKeyLabel attachInternals attributeStyleMap autocapitalize autocorrect autofocus beforetoggle_event blur change_event click command_event contentEditable dataset`
- HTMLElement | `dir drag_event dragend_event dragenter_event draggable dragleave_event dragover_event dragstart_event drop_event enterKeyHint error_event focus headingOffset headingReset hidden hidePopover`
- HTMLElement | `inert innerText inputMode isContentEditable lang load_event nonce offsetHeight offsetLeft offsetParent offsetTop offsetWidth outerText popover showPopover spellcheck style tabIndex title`
- HTMLElement | `togglePopover toggle_event translate writingSuggestions`
- DocumentFragment | `DocumentFragment append childElementCount children firstElementChild getElementById lastElementChild moveBefore prepend querySelector querySelectorAll replaceChildren`
- ShadowRoot | `activeElement adoptedStyleSheets clonable customElementRegistry delegatesFocus fullscreenElement getAnimations getHTML host innerHTML mode pictureInPictureElement pointerLockElement serializable`
- ShadowRoot | `setHTML setHTMLUnsafe slotAssignment styleSheets`
- DOMTokenList | `@@iterator add contains entries forEach item keys length remove remove_duplicates replace supports toString toggle trim_whitespace value values`
- CSSStyleDeclaration | `@@iterator cssText getPropertyPriority getPropertyValue item length parentRule removeProperty setProperty`
- HTMLInputElement | `HTMLInputElement accept alt autocomplete cancel_event capture checkValidity checked colorSpace defaultChecked defaultValue dirName disabled files form formAction formEnctype formMethod formNoValidate`
- HTMLInputElement | `formTarget height indeterminate invalid_event labels list max maxLength min minLength multiple name pattern placeholder popoverTargetAction popoverTargetElement readOnly reportValidity required`
- HTMLInputElement | `select select_event selectionDirection selectionEnd selectionStart selectionchange_event setCustomValidity setRangeText setSelectionRange showPicker size src step stepDown stepUp type validationMessage`
- HTMLInputElement | `validity value valueAsDate valueAsNumber webkitEntries webkitdirectory width willValidate`
- HTMLFormElement | `HTMLFormElement acceptCharset action autocomplete checkValidity elements encoding enctype formdata_event length method name noValidate rel relList reportValidity requestSubmit reset reset_event`
- HTMLFormElement | `submit submit_event target`
- HTMLDialogElement | `HTMLDialogElement cancel_event close close_event closedBy open requestClose returnValue show showModal`
- HTMLButtonElement | `HTMLButtonElement checkValidity command commandForElement disabled form formAction formEnctype formMethod formNoValidate formTarget labels name popoverTargetAction popoverTargetElement reportValidity`
- HTMLButtonElement | `setCustomValidity type validationMessage validity value willValidate`
- HTMLSelectElement | `HTMLSelectElement add autocomplete checkValidity disabled form item labels length multiple name namedItem options remove reportValidity required selectedIndex selectedOptions setCustomValidity`
- HTMLSelectElement | `showPicker size type validationMessage validity value willValidate`
- HTMLDetailsElement | `HTMLDetailsElement name open`
- HTMLTemplateElement | `HTMLTemplateElement content shadowRootClonable shadowRootCustomElementRegistry shadowRootDelegatesFocus shadowRootMode shadowRootSerializable shadowRootSlotAssignment`
- HTMLImageElement | `HTMLImageElement Image alt complete crossOrigin currentSrc decode decoding fetchPriority height isMap loading naturalHeight naturalWidth referrerPolicy sizes src srcset useMap width x y`
- HTMLAnchorElement | `HTMLAnchorElement attributionSourceId download hash host hostname href hreflang origin password pathname ping port protocol referrerPolicy rel relList search target text toString type username`
- HTMLSlotElement | `HTMLSlotElement assign assignedElements assignedNodes name slotchange_event`
- Range | `Range cloneContents cloneRange collapse collapsed commonAncestorContainer compareBoundaryPoints comparePoint createContextualFragment deleteContents endContainer endOffset extractContents`
- Range | `getBoundingClientRect getClientRects insertNode intersectsNode isPointInRange selectNode selectNodeContents setEnd setEndAfter setEndBefore setStart setStartAfter setStartBefore startContainer`
- Range | `startOffset surroundContents toString`
- Selection | `addRange anchorNode anchorOffset collapse collapseToEnd collapseToStart containsNode deleteFromDocument direction empty extend focusNode focusOffset getComposedRanges getRangeAt isCollapsed`
- Selection | `modify rangeCount removeAllRanges removeRange selectAllChildren setBaseAndExtent setPosition toString type`
- TreeWalker | `currentNode filter firstChild lastChild nextNode nextSibling parentNode previousNode previousSibling root whatToShow`
- CustomElementRegistry | `CustomElementRegistry builtin_element_support define get getName initialize upgrade whenDefined`
- MutationObserver | `MutationObserver disconnect observe takeRecords`
- ResizeObserver | `ResizeObserver disconnect observe unobserve`
- ResizeObserverEntry | `borderBoxSize contentBoxSize contentRect devicePixelContentBoxSize target`
- IntersectionObserver | `IntersectionObserver delay disconnect observe root rootMargin scrollMargin takeRecords thresholds unobserve`
- IntersectionObserverEntry | `boundingClientRect intersectionRatio intersectionRect isIntersecting rootBounds target time`
- MediaQueryList | `EventTarget_inheritance change_event matches media`
- VisualViewport | `height offsetLeft offsetTop pageLeft pageTop resize_event scale scroll_event scrollend_event width`
- Screen | `availHeight availWidth colorDepth height orientation pixelDepth width`
- History | `back forward go length pushState replaceState scrollRestoration state`
- Location | `ancestorOrigins assign hash host hostname href origin pathname port protocol reload replace search toString`
- Navigation | `activation back canGoBack canGoForward currentEntry currententrychange_event entries forward navigate navigate_event navigateerror_event navigatesuccess_event reload transition traverseTo`
- Navigation | `updateCurrentEntry`
- URL | `URL canParse_static createObjectURL_static hash host hostname href origin parse_static password pathname port protocol revokeObjectURL_static search searchParams toJSON toString username`
- URLSearchParams | `@@iterator URLSearchParams append delete entries forEach get getAll has keys set size sort toString values`
- FormData | `@@iterator FormData append delete entries forEach get getAll has keys set values worker_support`
- ValidityState | `badInput customError patternMismatch rangeOverflow rangeUnderflow stepMismatch tooLong tooShort typeMismatch valid valueMissing`

## HTML elements and attributes

- Global attributes | `accesskey autocapitalize autocorrect autofocus class contenteditable data_attributes dir draggable enterkeyhint exportparts headingoffset headingreset hidden id inert inputmode is lang nonce`
- Global attributes | `part popover slot spellcheck style tabindex title translate writingsuggestions`
- Elements | `a abbr address area article aside audio b base bdi bdo blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset`
- Elements | `figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option`
- Elements | `output p picture pre progress q rp rt ruby s samp script search section select selectedcontent slot small source span strong style sub summary sup table tbody td template textarea tfoot th`
- Elements | `thead time title tr track u ul var video wbr`
- a | `download href hreflang implicit_noopener ping referrerpolicy rel target text_fragments type`
- area | `alt coords download href implicit_noopener ping referrerpolicy rel shape target`
- audio | `autoplay controls controlslist crossorigin disableremoteplayback loop muted preload src`
- base | `href target`
- blockquote | `cite`
- button | `command commandfor disabled form formaction formenctype formmethod formnovalidate formtarget name popovertarget popovertargetaction type value`
- canvas | `height width`
- col | `span`
- colgroup | `span`
- data | `value`
- datalist | `input_type_color input_type_date input_type_email input_type_number input_type_range input_type_search input_type_tel input_type_text input_type_time input_type_url`
- del | `cite datetime`
- details | `name open search_match_opens`
- dialog | `closedby open`
- embed | `height src type width`
- fieldset | `disabled form name`
- form | `accept-charset action autocomplete enctype method name novalidate rel target`
- h1 | `no_ua_styles_in_article_aside_nav_section`
- hgroup | `implicit_group_role`
- hr | `hr_in_select`
- iframe | `allow allowfullscreen height loading name referrerpolicy sandbox src srcdoc width`
- img | `alt aspect_ratio_computed_from_attributes crossorigin decoding fetchpriority height ismap loading referrerpolicy sizes src srcset usemap width`
- input | `accept alt autocomplete capture checked dirname disabled form formaction formenctype formmethod formnovalidate formtarget max maxlength min minlength multiple name pattern placeholder popovertarget`
- input | `popovertargetaction readonly required size src step type_button type_checkbox type_color type_date type_datetime-local type_email type_file type_hidden type_image type_month type_number type_password`
- input | `type_radio type_range type_reset type_search type_submit type_tel type_text type_time type_url type_week webkitdirectory`
- ins | `cite datetime`
- label | `for`
- li | `value`
- link | `as blocking crossorigin disabled fetchpriority href hreflang imagesizes imagesrcset integrity media referrerpolicy rel sizes type`
- map | `name`
- meta | `charset content http-equiv name`
- meter | `high low max min optimum value`
- object | `data form height name type width`
- ol | `reversed start type`
- optgroup | `disabled label`
- option | `disabled label selected value`
- output | `for form name`
- progress | `max value`
- q | `cite`
- script | `async blocking crossorigin defer fetchpriority integrity nomodule referrerpolicy src type`
- select | `autocomplete disabled form hr_in_select multiple name required size`
- slot | `name`
- source | `height media sizes src srcset type width`
- style | `blocking media`
- summary | `display_list_item`
- td | `colspan headers rowspan`
- template | `shadowrootclonable shadowrootcustomelementregistry shadowrootdelegatesfocus shadowrootmode shadowrootserializable`
- textarea | `autocomplete cols dirname disabled form maxlength minlength name placeholder readonly required rows wrap`
- th | `abbr colspan headers rowspan scope`
- time | `datetime`
- track | `default kind label src srclang`
- video | `aspect_ratio_computed_from_attributes autoplay controls controlslist crossorigin disablepictureinpicture disableremoteplayback height loop muted playsinline poster preload src width`

## Event names by target

- AbortSignal | `abort`
- Animation | `cancel finish remove`
- AudioDecoder | `dequeue`
- AudioEncoder | `dequeue`
- AudioScheduledSourceNode | `ended`
- AudioTrackList | `addtrack change removetrack`
- AudioWorkletNode | `processorerror`
- BaseAudioContext | `statechange`
- BatteryManager | `chargingchange chargingtimechange dischargingtimechange levelchange`
- BroadcastChannel | `message messageerror`
- CloseWatcher | `cancel close`
- CookieStore | `change`
- DedicatedWorkerGlobalScope | `message messageerror rtctransform`
- Document | `DOMContentLoaded fullscreenchange fullscreenerror pointerlockchange pointerlockerror readystatechange scroll scrollend securitypolicyviolation selectionchange visibilitychange`
- DocumentPictureInPicture | `enter`
- Element | `animationcancel animationend animationiteration animationstart auxclick beforeinput beforematch blur click compositionend compositionstart compositionupdate contentvisibilityautostatechange`
- Element | `contextmenu copy cut dblclick focus focusin focusout fullscreenchange fullscreenerror gotpointercapture input keydown keyup lostpointercapture mousedown mouseenter mouseleave mousemove mouseout`
- Element | `mouseover mouseup paste pointercancel pointerdown pointerenter pointerleave pointermove pointerout pointerover pointerrawupdate pointerup scroll scrollend securitypolicyviolation touchcancel`
- Element | `touchend touchmove touchstart transitioncancel transitionend transitionrun transitionstart wheel`
- EventSource | `error message open`
- FileReader | `abort error load loadend loadstart progress`
- FontFaceSet | `loading loadingdone loadingerror`
- GPUDevice | `uncapturederror`
- HTMLCanvasElement | `contextlost contextrestored webglcontextcreationerror webglcontextlost webglcontextrestored`
- HTMLDialogElement | `cancel close`
- HTMLElement | `beforetoggle change command drag dragend dragenter dragleave dragover dragstart drop error load toggle`
- HTMLFormElement | `formdata reset submit`
- HTMLInputElement | `cancel invalid select selectionchange`
- HTMLMediaElement | `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate`
- HTMLMediaElement | `volumechange waiting waitingforkey`
- HTMLSlotElement | `slotchange`
- HTMLTextAreaElement | `select selectionchange`
- HTMLTrackElement | `cuechange`
- HTMLVideoElement | `enterpictureinpicture leavepictureinpicture resize`
- IDBDatabase | `abort close versionchange`
- IDBOpenDBRequest | `blocked upgradeneeded`
- IDBRequest | `error success`
- IDBTransaction | `abort complete error`
- LanguageModel | `contextoverflow`
- MIDIAccess | `statechange`
- MIDIInput | `midimessage`
- MIDIPort | `statechange`
- MediaDevices | `devicechange`
- MediaKeySession | `keystatuseschange message`
- MediaQueryList | `change`
- MediaRecorder | `dataavailable error pause resume start stop`
- MediaSource | `sourceclose sourceended sourceopen`
- MediaStream | `addtrack removetrack`
- MediaStreamTrack | `ended mute unmute`
- MessagePort | `message messageerror`
- Navigation | `currententrychange navigate navigateerror navigatesuccess`
- NavigationHistoryEntry | `dispose`
- NetworkInformation | `change`
- Node | `selectstart`
- Notification | `click close error show`
- OfflineAudioContext | `complete`
- OffscreenCanvas | `contextlost contextrestored`
- PaymentRequest | `paymentmethodchange`
- PaymentResponse | `payerdetailchange`
- Performance | `resourcetimingbufferfull`
- PermissionStatus | `change`
- PictureInPictureWindow | `resize`
- RTCDTMFSender | `tonechange`
- RTCDataChannel | `bufferedamountlow close closing error message open`
- RTCDtlsTransport | `error statechange`
- RTCIceTransport | `gatheringstatechange selectedcandidatepairchange statechange`
- RTCPeerConnection | `connectionstatechange datachannel icecandidate icecandidateerror iceconnectionstatechange icegatheringstatechange negotiationneeded signalingstatechange track`
- RTCSctpTransport | `statechange`
- RemotePlayback | `connect connecting disconnect`
- SVGAnimationElement | `beginEvent endEvent repeatEvent`
- SVGElement | `error load`
- ScreenOrientation | `change`
- Sensor | `activate error reading`
- SerialPort | `connect disconnect`
- ServiceWorker | `error statechange`
- ServiceWorkerContainer | `controllerchange message messageerror`
- ServiceWorkerGlobalScope | `activate cookiechange fetch install message messageerror notificationclick notificationclose push pushsubscriptionchange sync`
- ServiceWorkerRegistration | `updatefound`
- SharedWorker | `error`
- SharedWorkerGlobalScope | `connect`
- SourceBuffer | `abort error update updateend updatestart`
- SourceBufferList | `addsourcebuffer removesourcebuffer`
- SpeechRecognition | `audioend audiostart end error nomatch result soundend soundstart speechend speechstart start`
- SpeechSynthesis | `voiceschanged`
- SpeechSynthesisUtterance | `boundary end error mark pause resume start`
- TaskSignal | `prioritychange`
- TextTrack | `cuechange`
- TextTrackCue | `enter exit`
- TextTrackList | `addtrack change removetrack`
- VideoDecoder | `dequeue`
- VideoEncoder | `dequeue`
- VideoTrackList | `addtrack change removetrack`
- VisualViewport | `resize scroll scrollend`
- WakeLockSentinel | `release`
- WebSocket | `close error message open`
- Window | `afterprint appinstalled beforeinstallprompt beforeprint beforeunload blur devicemotion deviceorientation deviceorientationabsolute error focus gamepadconnected gamepaddisconnected hashchange`
- Window | `languagechange load message messageerror offline online pagehide pagereveal pageshow pageswap popstate rejectionhandled resize storage unhandledrejection unload`
- Worker | `error message messageerror`
- WorkerGlobalScope | `error languagechange offline online rejectionhandled securitypolicyviolation unhandledrejection`
- XMLHttpRequest | `abort error load loadend loadstart progress readystatechange timeout`
- XMLHttpRequestUpload | `abort error load loadend loadstart progress timeout`
- XRReferenceSpace | `reset`

## CSS functions by family

### CSS Box Sizing

- `fit-content()`   `fit-content( <length-percentage [0,∞]> )`


### CSS Cascading and Inheritance

- `layer()`   `layer( <layer-name> )`


### CSS Color

- `alpha()`   `alpha( from <color> / [ <alpha-value> | none ] )`
- `color()`   `color( [ from <color> ]? <colorspace-params> [ / [ <alpha-value> | none ] ]? )`
- `color-mix()`   `color-mix( <color-interpolation-method> , [ <color> && <percentage [0,100]>? ]#{2})`
- `hsl()`   `hsl( <hue>, <percentage>, <percentage>, <alpha-value>? ) | hsl( [ <hue> | none ] [ <percentage> | <number> | none ] [ <percentage> | <number> | none ] [ / [ <alpha-value> | none ] ]? )`
- `hwb()`   `hwb( [ <hue> | none ] [ <percentage> | <number> | none ] [ <percentage> | <number> | none ] [ / [ <alpha-value> | none ] ]? )`
- `lab()`   `lab( [<percentage> | <number> | none] [ <percentage> | <number> | none] [ <percentage> | <number> | none] [ / [<alpha-value> | none] ]? )`
- `lch()`   `lch( [<percentage> | <number> | none] [ <percentage> | <number> | none] [ <hue> | none] [ / [<alpha-value> | none] ]? )`
- `light-dark()`   `light-dark( <color>, <color> )`
- `oklab()`   `oklab( [ <percentage> | <number> | none] [ <percentage> | <number> | none] [ <percentage> | <number> | none] [ / [<alpha-value> | none] ]? )`
- `oklch()`   `oklch( [ <percentage> | <number> | none] [ <percentage> | <number> | none] [ <hue> | none] [ / [<alpha-value> | none] ]? )`
- `rgb()`   `rgb( <percentage>#{3} , <alpha-value>? ) | rgb( <number>#{3} , <alpha-value>? ) | rgb( [ <number> | <percentage> | none ]{3} [ / [ <alpha-value> | none ] ]? )`


### CSS Counter Styles

- `symbols()`   `symbols( <symbols-type>? [ <string> | <image> ]+ )`


### CSS Custom Properties for Cascading Variables

- `var()`   `var( <custom-property-name> , <declaration-value>? )`


### CSS Easing Functions

- `cubic-bezier()`   `cubic-bezier( [ <number [0,1]>, <number> ]#{2} )`
- `linear()`   `linear( [ <number> && <percentage>{0,2} ]# )`
- `steps()`   `steps( <integer>, <step-position>? )`


### CSS Environment Variables

- `env()`   `env( <custom-ident> , <declaration-value>? )`


### CSS Fonts

- `palette-mix()`   `palette-mix(<color-interpolation-method> , [ [normal | light | dark | <palette-identifier> | <palette-mix()> ] && <percentage [0,100]>? ]#{2})`


### CSS Houdini

- `paint()`   `paint( <ident>, <declaration-value>? )`


### CSS Images

- `conic-gradient()`   `conic-gradient( [ <conic-gradient-syntax> ] )`
- `cross-fade()`   `cross-fade( <cf-mixing-image> , <cf-final-image>? )`
- `image()`   `image( <image-tags>? [ <image-src>? , <color>? ]! )`
- `image-set()`   `image-set( <image-set-option># )`
- `linear-gradient()`   `linear-gradient( [ <linear-gradient-syntax> ] )`
- `radial-gradient()`   `radial-gradient( [ <radial-gradient-syntax> ] )`
- `repeating-conic-gradient()`   `repeating-conic-gradient( [ <conic-gradient-syntax> ] )`
- `repeating-linear-gradient()`   `repeating-linear-gradient( [ <linear-gradient-syntax> ] )`
- `repeating-radial-gradient()`   `repeating-radial-gradient( [ <radial-gradient-syntax> ] )`


### CSS Lists and Counters

- `counter()`   `counter( <counter-name>, <counter-style>? )`
- `counters()`   `counters( <counter-name>, <string>, <counter-style>? )`


### CSS Shapes

- `circle()`   `circle( <radial-size>? [ at <position> ]? )`
- `ellipse()`   `ellipse( <radial-size>? [ at <position> ]? )`
- `inset()`   `inset( <length-percentage>{1,4} [ round <'border-radius'> ]? )`
- `path()`   `path( <'fill-rule'>? , <string> )`
- `polygon()`   `polygon( <'fill-rule'>? , [ <length-percentage> <length-percentage> ]# )`
- `rect()`   `rect( [ <length-percentage> | auto ]{4} [ round <'border-radius'> ]? )`
- `xywh()`   `xywh( <length-percentage>{2} <length-percentage [0,∞]>{2} [ round <'border-radius'> ]? )`


### CSS Transforms

- `matrix()`   `matrix( <number>#{6} )`
- `matrix3d()`   `matrix3d( <number>#{16} )`
- `perspective()`   `perspective( [ <length [0,∞]> | none ] )`
- `rotate()`   `rotate( [ <angle> | <zero> ] )`
- `rotate3d()`   `rotate3d( <number> , <number> , <number> , [ <angle> | <zero> ] )`
- `rotateX()`   `rotateX( [ <angle> | <zero> ] )`
- `rotateY()`   `rotateY( [ <angle> | <zero> ] )`
- `rotateZ()`   `rotateZ( [ <angle> | <zero> ] )`
- `scale()`   `scale( [ <number> | <percentage> ]#{1,2} )`
- `scale3d()`   `scale3d( [ <number> | <percentage> ]#{3} )`
- `scaleX()`   `scaleX( [ <number> | <percentage> ] )`
- `scaleY()`   `scaleY( [ <number> | <percentage> ] )`
- `scaleZ()`   `scaleZ( [ <number> | <percentage> ] )`
- `skew()`   `skew( [ <angle> | <zero> ] , [ <angle> | <zero> ]? )`
- `skewX()`   `skewX( [ <angle> | <zero> ] )`
- `skewY()`   `skewY( [ <angle> | <zero> ] )`
- `translate()`   `translate( <length-percentage> , <length-percentage>? )`
- `translate3d()`   `translate3d( <length-percentage> , <length-percentage> , <length> )`
- `translateX()`   `translateX( <length-percentage> )`
- `translateY()`   `translateY( <length-percentage> )`
- `translateZ()`   `translateZ( <length> )`


### CSS Values and Units

- `abs()`   `abs( <calc-sum> )`
- `acos()`   `acos( <calc-sum> )`
- `asin()`   `asin( <calc-sum> )`
- `atan()`   `atan( <calc-sum> )`
- `atan2()`   `atan2( <calc-sum>, <calc-sum> )`
- `attr()`   `attr( <attr-name> <attr-type>? , <declaration-value>? )`
- `calc()`   `calc( <calc-sum> )`
- `clamp()`   `clamp( <calc-sum>#{3} )`
- `cos()`   `cos( <calc-sum> )`
- `exp()`   `exp( <calc-sum> )`
- `hypot()`   `hypot( <calc-sum># )`
- `inherit()`   `inherit( <custom-property-name>, <declaration-value>? )`
- `log()`   `log( <calc-sum>, <calc-sum>? )`
- `max()`   `max( <calc-sum># )`
- `min()`   `min( <calc-sum># )`
- `minmax()`   `minmax( [ <length-percentage> | min-content | max-content | auto ] , [ <length-percentage> | <flex> | min-content | max-content | auto ] )`
- `mod()`   `mod( <calc-sum>, <calc-sum> )`
- `param()`   `mod( <dashed-ident>, <declaration-value>? )`
- `pow()`   `pow( <calc-sum>, <calc-sum> )`
- `random()`   `random( <random-key>? , <calc-sum> , <calc-sum> , <calc-sum>? )`
- `random-item()`   `random-item( <random-key> , [ <declaration-value>? ]# )`
- `rem()`   `rem( <calc-sum>, <calc-sum> )`
- `round()`   `round( <rounding-strategy>?, <calc-sum>, <calc-sum> )`
- `sign()`   `sign( <calc-sum> )`
- `sin()`   `sin( <calc-sum> )`
- `sqrt()`   `sqrt( <calc-sum> )`
- `tan()`   `tan( <calc-sum> )`


### Filter Effects

- `blur()`   `blur( <length>? )`
- `brightness()`   `brightness( [ <number> | <percentage> ]? )`
- `contrast()`   `contrast( [ <number> | <percentage> ]? )`
- `drop-shadow()`   `drop-shadow( [ <color>? && <length>{2,3} ] )`
- `grayscale()`   `grayscale( [ <number> | <percentage> ]? )`
- `hue-rotate()`   `hue-rotate( [ <angle> | <zero> ]? )`
- `invert()`   `invert( [ <number> | <percentage> ]? )`
- `opacity()`   `opacity( [ <number> | <percentage> ]? )`
- `saturate()`   `saturate( [ <number> | <percentage> ]? )`
- `sepia()`   `sepia( [ <number> | <percentage> ]? )`


### Motion Path

- `ray()`   `ray( <angle> && <ray-size>? && contain? && [at <position>]? )`


## CSS selectors by family

### CSS Form Control Styling

- `::checkmark`   `::checkmark`
- `::picker-icon`   `::picker-icon`
- `::picker()`   `::picker( <form-control-identifier>+ )`


### CSS Namespaces

- `Namespace separator`   `A | B`


### CSS Nesting

- `Nesting selector`   `.item { &:focus-visible { outline: 2px solid currentColor } }`


### CSS Paged Media

- `:first`   `:first`
- `:left`   `:left`
- `:right`   `:right`


### CSS Pseudo-Elements

- `::after`   `::after`
- `::backdrop`   `::backdrop`
- `::before`   `::before`
- `::details-content`   `::details-content`
- `::file-selector-button`   `::file-selector-button`
- `::first-letter`   `::first-letter`
- `::first-line`   `::first-line`
- `::grammar-error`   `::grammar-error`
- `::highlight()`   `::highlight( <custom-ident> )`
- `::marker`   `::marker`
- `::placeholder`   `::placeholder`
- `::selection`   `::selection`
- `::spelling-error`   `::spelling-error`
- `::target-text`   `::target-text`


### CSS Scoping

- `:has-slotted`   `:has-slotted`
- `:host`   `:host`
- `:host()`   `:host( <compound-selector> )`
- `:host-context()`   `:host-context( <compound-selector> )`
- `::slotted()`   `::slotted( <compound-selector> )`


### CSS Shadow Parts

- `::part()`   `::part( <ident>+ )`


### CSS View Transitions

- `:active-view-transition`   `:active-view-transition`
- `:active-view-transition-type()`   `:active-view-transition-type( <custom-ident># )`
- `::view-transition`   `::view-transition`
- `::view-transition-group()`   `::view-transition-group([ '*' | <custom-ident> ])`
- `::view-transition-image-pair()`   `::view-transition-image-pair([ '*' | <custom-ident> ])`
- `::view-transition-new()`   `::view-transition-new([ '*' | <custom-ident> ])`
- `::view-transition-old()`   `::view-transition-old([ '*' | <custom-ident> ])`


### Selectors

- `Type selectors`   `element`
- `Class selectors`   `.class`
- `ID selectors`   `#id`
- `Universal selectors`   `*`
- `Attribute selectors`   `[attr=value]`
- `Selector list`   `,`
- `Next-sibling combinator`   `A + B`
- `Subsequent-sibling combinator`   `A ~ B`
- `Child combinator`   `A > B`
- `Descendant combinator`   `A B`
- `Column combinator`   `A || B`
- `Pseudo-classes`   `:`
- `Pseudo-elements`   `::`
- `:active`   `:active`
- `:any-link`   `:any-link`
- `:autofill`   `:autofill`
- `:buffering`   `:buffering`
- `:checked`   `:checked`
- `:default`   `:default`
- `:defined`   `:defined`
- `:dir()`   `:dir( [ ltr | rtl ] )`
- `:disabled`   `:disabled`
- `:empty`   `:empty`
- `:enabled`   `:enabled`
- `:first-child`   `:first-child`
- `:first-of-type`   `:first-of-type`
- `:focus`   `:focus`
- `:focus-visible`   `:focus-visible`
- `:focus-within`   `:focus-within`
- `:fullscreen`   `:fullscreen`
- `:future`   `:future`
- `:has()`   `:has( <forgiving-relative-selector-list> )`
- `:hover`   `:hover`
- `:in-range`   `:in-range`
- `:indeterminate`   `:indeterminate`
- `:invalid`   `:invalid`
- `:is()`   `:is( <forgiving-selector-list> )`
- `:lang()`   `:lang( <language-code> )`
- `:last-child`   `:last-child`
- `:last-of-type`   `:last-of-type`
- `:link`   `:link`
- `:modal`   `:modal`
- `:muted`   `:muted`
- `:not()`   `:not( <complex-selector-list> )`
- `:nth-child()`   `:nth-child( <an+b> [ of <complex-selector-list> ]? )`
- `:nth-last-child()`   `:nth-last-child( <an+b> [ of <complex-selector-list> ]? )`
- `:nth-last-of-type()`   `:nth-last-of-type( <an+b> )`
- `:nth-of-type()`   `:nth-of-type( <an+b> )`
- `:only-child`   `:only-child`
- `:only-of-type`   `:only-of-type`
- `:open`   `:open`
- `:optional`   `:optional`
- `:out-of-range`   `:out-of-range`
- `:past`   `:past`
- `:paused`   `:paused`
- `:picture-in-picture`   `:picture-in-picture`
- `:placeholder-shown`   `:placeholder-shown`
- `:playing`   `:playing`
- `:popover-open`   `:popover-open`
- `:read-only`   `:read-only`
- `:read-write`   `:read-write`
- `:required`   `:required`
- `:root`   `:root`
- `:scope`   `:scope`
- `:seeking`   `:seeking`
- `:stalled`   `:stalled`
- `:state()`   `:state( <custom-ident> )`
- `:target`   `:target`
- `:user-invalid`   `:user-invalid`
- `:user-valid`   `:user-valid`
- `:valid`   `:valid`
- `:visited`   `:visited`
- `:volume-locked`   `:volume-locked`
- `:where()`   `:where( <complex-selector-list> )`


### WebVTT

- `::cue`   `::cue`
- `::cue()`   `::cue( <selector> )`


## GPU rendering and work distribution

- WebGLRenderingContext | `activeTexture attachShader bindAttribLocation bindBuffer bindFramebuffer bindRenderbuffer bindTexture blendColor blendEquation blendEquationSeparate blendFunc blendFuncSeparate bufferData`
- WebGLRenderingContext | `bufferSubData canvas checkFramebufferStatus clear clearColor clearDepth clearStencil colorMask compileShader compressedTexImage2D compressedTexSubImage2D copyTexImage2D copyTexSubImage2D`
- WebGLRenderingContext | `createBuffer createFramebuffer createProgram createRenderbuffer createShader createTexture cullFace deleteBuffer deleteFramebuffer deleteProgram deleteRenderbuffer deleteShader deleteTexture`
- WebGLRenderingContext | `depthFunc depthMask depthRange detachShader disable disableVertexAttribArray drawArrays drawElements drawingBufferColorSpace drawingBufferHeight drawingBufferWidth enable enableVertexAttribArray`
- WebGLRenderingContext | `finish flush framebufferRenderbuffer framebufferTexture2D frontFace generateMipmap getActiveAttrib getActiveUniform getAttachedShaders getAttribLocation getBufferParameter getContextAttributes`
- WebGLRenderingContext | `getError getExtension getFramebufferAttachmentParameter getParameter getProgramInfoLog getProgramParameter getRenderbufferParameter getShaderInfoLog getShaderParameter getShaderPrecisionFormat`
- WebGLRenderingContext | `getShaderSource getSupportedExtensions getTexParameter getUniform getUniformLocation getVertexAttrib getVertexAttribOffset hint isBuffer isContextLost isEnabled isFramebuffer isProgram isRenderbuffer`
- WebGLRenderingContext | `isShader isTexture lineWidth linkProgram makeXRCompatible pixelStorei polygonOffset readPixels renderbufferStorage sampleCoverage scissor shaderSource stencilFunc stencilFuncSeparate stencilMask`
- WebGLRenderingContext | `stencilMaskSeparate stencilOp stencilOpSeparate texImage2D texParameterf texParameteri texSubImage2D uniform1f uniform1fv uniform1i uniform1iv uniform2f uniform2fv uniform2i uniform2iv uniform3f`
- WebGLRenderingContext | `uniform3fv uniform3i uniform3iv uniform4f uniform4fv uniform4i uniform4iv uniformMatrix2fv uniformMatrix3fv uniformMatrix4fv unpackColorSpace useProgram validateProgram vertexAttrib1f vertexAttrib1fv`
- WebGLRenderingContext | `vertexAttrib2f vertexAttrib2fv vertexAttrib3f vertexAttrib3fv vertexAttrib4f vertexAttrib4fv vertexAttribPointer viewport`
- WebGL2RenderingContext | `activeTexture attachShader beginQuery beginTransformFeedback bindAttribLocation bindBuffer bindBufferBase bindBufferRange bindFramebuffer bindRenderbuffer bindSampler bindTexture bindTransformFeedback`
- WebGL2RenderingContext | `bindVertexArray blendColor blendEquation blendEquationSeparate blendFunc blendFuncSeparate blitFramebuffer bufferData bufferSubData canvas checkFramebufferStatus clear clearBufferfi clearBufferfv`
- WebGL2RenderingContext | `clearBufferiv clearBufferuiv clearColor clearDepth clearStencil clientWaitSync colorMask compileShader compressedTexImage2D compressedTexImage3D compressedTexSubImage2D compressedTexSubImage3D`
- WebGL2RenderingContext | `copyBufferSubData copyTexImage2D copyTexSubImage2D copyTexSubImage3D createBuffer createFramebuffer createProgram createQuery createRenderbuffer createSampler createShader createTexture createTransformFeedback`
- WebGL2RenderingContext | `createVertexArray cullFace deleteBuffer deleteFramebuffer deleteProgram deleteQuery deleteRenderbuffer deleteSampler deleteShader deleteSync deleteTexture deleteTransformFeedback deleteVertexArray`
- WebGL2RenderingContext | `depthFunc depthMask depthRange detachShader disable disableVertexAttribArray drawArrays drawArraysInstanced drawBuffers drawElements drawElementsInstanced drawRangeElements drawingBufferColorSpace`
- WebGL2RenderingContext | `drawingBufferHeight drawingBufferWidth enable enableVertexAttribArray endQuery endTransformFeedback fenceSync finish flush framebufferRenderbuffer framebufferTexture2D framebufferTextureLayer`
- WebGL2RenderingContext | `frontFace generateMipmap getActiveAttrib getActiveUniform getActiveUniformBlockName getActiveUniformBlockParameter getActiveUniforms getAttachedShaders getAttribLocation getBufferParameter`
- WebGL2RenderingContext | `getBufferSubData getContextAttributes getError getExtension getFragDataLocation getFramebufferAttachmentParameter getIndexedParameter getInternalformatParameter getParameter getProgramInfoLog`
- WebGL2RenderingContext | `getProgramParameter getQuery getQueryParameter getRenderbufferParameter getSamplerParameter getShaderInfoLog getShaderParameter getShaderPrecisionFormat getShaderSource getSupportedExtensions`
- WebGL2RenderingContext | `getSyncParameter getTexParameter getTransformFeedbackVarying getUniform getUniformBlockIndex getUniformIndices getUniformLocation getVertexAttrib getVertexAttribOffset hint invalidateFramebuffer`
- WebGL2RenderingContext | `invalidateSubFramebuffer isBuffer isContextLost isEnabled isFramebuffer isProgram isQuery isRenderbuffer isSampler isShader isSync isTexture isTransformFeedback isVertexArray lineWidth linkProgram`
- WebGL2RenderingContext | `makeXRCompatible pauseTransformFeedback pixelStorei polygonOffset readBuffer readPixels renderbufferStorage renderbufferStorageMultisample resumeTransformFeedback sampleCoverage samplerParameterf`
- WebGL2RenderingContext | `samplerParameteri scissor shaderSource stencilFunc stencilFuncSeparate stencilMask stencilMaskSeparate stencilOp stencilOpSeparate texImage2D texImage3D texParameterf texParameteri texStorage2D`
- WebGL2RenderingContext | `texStorage3D texSubImage2D texSubImage3D transformFeedbackVaryings uniform1f uniform1fv uniform1i uniform1iv uniform1ui uniform1uiv uniform2f uniform2fv uniform2i uniform2iv uniform2ui uniform2uiv`
- WebGL2RenderingContext | `uniform3f uniform3fv uniform3i uniform3iv uniform3ui uniform3uiv uniform4f uniform4fv uniform4i uniform4iv uniform4ui uniform4uiv uniformBlockBinding uniformMatrix2fv uniformMatrix2x3fv uniformMatrix2x4fv`
- WebGL2RenderingContext | `uniformMatrix3fv uniformMatrix3x2fv uniformMatrix3x4fv uniformMatrix4fv uniformMatrix4x2fv uniformMatrix4x3fv unpackColorSpace useProgram validateProgram vertexAttrib1f vertexAttrib1fv vertexAttrib2f`
- WebGL2RenderingContext | `vertexAttrib2fv vertexAttrib3f vertexAttrib3fv vertexAttrib4f vertexAttrib4fv vertexAttribDivisor vertexAttribI4i vertexAttribI4iv vertexAttribI4ui vertexAttribI4uiv vertexAttribIPointer`
- WebGL2RenderingContext | `vertexAttribPointer viewport waitSync`
- GPU | `getPreferredCanvasFormat requestAdapter wgslLanguageFeatures`
- GPUAdapter | `features info limits requestDevice`
- GPUDevice | `adapterInfo createBindGroup createBindGroupLayout createBuffer createCommandEncoder createComputePipeline createComputePipelineAsync createPipelineLayout createQuerySet createRenderBundleEncoder`
- GPUDevice | `createRenderPipeline createRenderPipelineAsync createSampler createShaderModule createTexture destroy features importExternalTexture label limits lost popErrorScope pushErrorScope queue uncapturederror_event`
- GPUCanvasContext | `canvas configure getConfiguration getCurrentTexture unconfigure`
- GPUQueue | `copyExternalImageToTexture label onSubmittedWorkDone submit writeBuffer writeTexture`
- GPUCommandEncoder | `beginComputePass beginRenderPass clearBuffer copyBufferToBuffer copyBufferToTexture copyTextureToBuffer copyTextureToTexture finish insertDebugMarker label popDebugGroup pushDebugGroup resolveQuerySet`
- GPURenderPassEncoder | `beginOcclusionQuery draw drawIndexed drawIndexedIndirect drawIndirect end endOcclusionQuery executeBundles insertDebugMarker label popDebugGroup pushDebugGroup setBindGroup setBlendConstant`
- GPURenderPassEncoder | `setIndexBuffer setPipeline setScissorRect setStencilReference setVertexBuffer setViewport`
- GPUBuffer | `destroy getMappedRange label mapAsync mapState size unmap usage`
- GPUTexture | `createView depthOrArrayLayers destroy dimension format height label mipLevelCount sampleCount textureBindingViewDimension usage width`
- Worker | `Worker error_event message_event messageerror_event postMessage terminate worker_support`
- MessagePort | `close message_event messageerror_event postMessage start worker_support`
- Performance | `clearMarks clearMeasures clearResourceTimings eventCounts getEntries getEntriesByName getEntriesByType interactionCount mark measure now resourcetimingbufferfull_event setResourceTimingBufferSize`
- Performance | `timeOrigin toJSON`
- PerformanceObserver | `PerformanceObserver disconnect observe supportedEntryTypes_static takeRecords worker_support`
- PerformanceEntry | `duration entryType name startTime toJSON worker_support`

## React and JSX type lookup

- Hooks | `use useActionState useCallback useContext useDebugValue useDeferredValue useEffect useEffectEvent useId useImperativeHandle useInsertionEffect useLayoutEffect useMemo useOptimistic useReducer`
- Hooks | `useRef useState useSyncExternalStore useTransition`
- Element and ref types | `AllHTMLAttributes AnchorHTMLAttributes AreaHTMLAttributes AriaAttributes Attributes AudioHTMLAttributes AwaitedReactNode BaseHTMLAttributes BlockquoteHTMLAttributes ButtonHTMLAttributes CElement`
- Element and ref types | `CanvasHTMLAttributes ClassAttributes ClassicComponent ClassicComponentClass ClassicElement ColHTMLAttributes ColgroupHTMLAttributes Component ComponentClass ComponentElement ComponentLifecycle`
- Element and ref types | `ComponentProps ComponentPropsWithRef ComponentPropsWithoutRef ComponentRef ComponentState ComponentType ConsumerProps CustomComponentPropsWithRef DOMAttributes DOMElement DataHTMLAttributes`
- Element and ref types | `DelHTMLAttributes DetailedHTMLProps DetailedReactHTMLElement DetailsHTMLAttributes DialogHTMLAttributes Element ElementAttributesProperty ElementChildrenAttribute ElementClass ElementRef`
- Element and ref types | `ElementType EmbedHTMLAttributes ExoticComponent FieldsetHTMLAttributes FormHTMLAttributes ForwardRefExoticComponent ForwardRefRenderFunction ForwardedRef FunctionComponent FunctionComponentElement`
- Element and ref types | `GetDerivedStateFromProps HTMLAttributeReferrerPolicy HTMLAttributes HTMLElementType HTMLProps HtmlHTMLAttributes IframeHTMLAttributes ImgHTMLAttributes InputHTMLAttributes InsHTMLAttributes`
- Element and ref types | `IntrinsicAttributes IntrinsicClassAttributes IntrinsicElements JSXElementConstructor KeygenHTMLAttributes LabelHTMLAttributes LazyExoticComponent LegacyRef LiHTMLAttributes LibraryManagedAttributes`
- Element and ref types | `LinkHTMLAttributes MapHTMLAttributes MediaHTMLAttributes MemoExoticComponent MenuHTMLAttributes MetaHTMLAttributes MeterHTMLAttributes MutableRefObject NamedExoticComponent ObjectHTMLAttributes`
- Element and ref types | `OlHTMLAttributes OptgroupHTMLAttributes OptionHTMLAttributes OutputHTMLAttributes ParamHTMLAttributes ProfilerProps ProgressHTMLAttributes PropsWithChildren PropsWithRef PropsWithoutRef ProviderExoticComponent`
- Element and ref types | `ProviderProps QuoteHTMLAttributes ReactComponentElement ReactElement ReactHTMLElement ReactManagedAttributes ReactNode ReactSVGElement Ref RefAttributes RefCallback RefObject SVGAttributes`
- Element and ref types | `SVGElementType SVGLineElementAttributes SVGProps SVGTextElementAttributes ScriptHTMLAttributes SelectHTMLAttributes SlotHTMLAttributes SourceHTMLAttributes StyleHTMLAttributes SuspenseProps`
- Element and ref types | `TableHTMLAttributes TdHTMLAttributes TextareaHTMLAttributes ThHTMLAttributes TimeHTMLAttributes TrackHTMLAttributes VideoHTMLAttributes WebViewHTMLAttributes`
- Synthetic event types | `AnimationEvent AnimationEventHandler BaseSyntheticEvent ChangeEvent ChangeEventHandler ClipboardEvent ClipboardEventHandler CompositionEvent CompositionEventHandler DragEvent DragEventHandler`
- Synthetic event types | `EventHandler FocusEvent FocusEventHandler FormEvent FormEventHandler InputEvent InputEventHandler InvalidEvent KeyboardEvent KeyboardEventHandler MouseEvent MouseEventHandler NativeAnimationEvent`
- Synthetic event types | `NativeClipboardEvent NativeCompositionEvent NativeDragEvent NativeFocusEvent NativeInputEvent NativeKeyboardEvent NativeMouseEvent NativePointerEvent NativeSubmitEvent NativeToggleEvent NativeTouchEvent`
- Synthetic event types | `NativeTransitionEvent NativeUIEvent NativeWheelEvent PointerEvent PointerEventHandler ReactEventHandler SubmitEvent SubmitEventHandler SyntheticEvent ToggleEvent ToggleEventHandler TouchEvent`
- Synthetic event types | `TouchEventHandler TransitionEvent TransitionEventHandler UIEvent UIEventHandler WheelEvent WheelEventHandler`
- Event props | `onAbort onAbortCapture onAnimationEnd onAnimationEndCapture onAnimationIteration onAnimationIterationCapture onAnimationStart onAnimationStartCapture onAuxClick onAuxClickCapture onBeforeInput`
- Event props | `onBeforeInputCapture onBeforeToggle onBlur onBlurCapture onCanPlay onCanPlayCapture onCanPlayThrough onCanPlayThroughCapture onCancel onChange onChangeCapture onClick onClickCapture onClose`
- Event props | `onCompositionEnd onCompositionEndCapture onCompositionStart onCompositionStartCapture onCompositionUpdate onCompositionUpdateCapture onContextMenu onContextMenuCapture onCopy onCopyCapture`
- Event props | `onCut onCutCapture onDoubleClick onDoubleClickCapture onDrag onDragCapture onDragEnd onDragEndCapture onDragEnter onDragEnterCapture onDragExit onDragExitCapture onDragLeave onDragLeaveCapture`
- Event props | `onDragOver onDragOverCapture onDragStart onDragStartCapture onDrop onDropCapture onDurationChange onDurationChangeCapture onEmptied onEmptiedCapture onEncrypted onEncryptedCapture onEnded`
- Event props | `onEndedCapture onEnter onError onErrorCapture onExit onFocus onFocusCapture onGotPointerCapture onGotPointerCaptureCapture onInput onInputCapture onInvalid onInvalidCapture onKeyDown onKeyDownCapture`
- Event props | `onKeyPress onKeyPressCapture onKeyUp onKeyUpCapture onLoad onLoadCapture onLoadStart onLoadStartCapture onLoadedData onLoadedDataCapture onLoadedMetadata onLoadedMetadataCapture onLostPointerCapture`
- Event props | `onLostPointerCaptureCapture onMouseDown onMouseDownCapture onMouseEnter onMouseLeave onMouseMove onMouseMoveCapture onMouseOut onMouseOutCapture onMouseOver onMouseOverCapture onMouseUp onMouseUpCapture`
- Event props | `onPaste onPasteCapture onPause onPauseCapture onPlay onPlayCapture onPlaying onPlayingCapture onPointerCancel onPointerCancelCapture onPointerDown onPointerDownCapture onPointerEnter onPointerLeave`
- Event props | `onPointerMove onPointerMoveCapture onPointerOut onPointerOutCapture onPointerOver onPointerOverCapture onPointerUp onPointerUpCapture onProgress onProgressCapture onRateChange onRateChangeCapture`
- Event props | `onReset onResetCapture onResize onResizeCapture onScroll onScrollCapture onScrollEnd onScrollEndCapture onSeeked onSeekedCapture onSeeking onSeekingCapture onSelect onSelectCapture onShare`
- Event props | `onStalled onStalledCapture onSubmit onSubmitCapture onSuspend onSuspendCapture onTimeUpdate onTimeUpdateCapture onToggle onTouchCancel onTouchCancelCapture onTouchEnd onTouchEndCapture onTouchMove`
- Event props | `onTouchMoveCapture onTouchStart onTouchStartCapture onTransitionCancel onTransitionCancelCapture onTransitionEnd onTransitionEndCapture onTransitionRun onTransitionRunCapture onTransitionStart`
- Event props | `onTransitionStartCapture onUpdate onVolumeChange onVolumeChangeCapture onWaiting onWaitingCapture onWheel onWheelCapture`

## JavaScript language and built-ins

- builtins | `AggregateError Array ArrayBuffer AsyncDisposableStack AsyncFunction AsyncGenerator AsyncGeneratorFunction AsyncIterator Atomics BigInt BigInt64Array BigUint64Array Boolean DataView Date DisposableStack`
- builtins | `Error EvalError FinalizationRegistry Float16Array Float32Array Float64Array Function Generator GeneratorFunction Infinity Int16Array Int32Array Int8Array Intl Iterator JSON Map Math NaN Number`
- builtins | `Object Promise Proxy RangeError ReferenceError Reflect RegExp Set SharedArrayBuffer String SuppressedError Symbol SyntaxError Temporal TypeError TypedArray URIError Uint16Array Uint32Array`
- builtins | `Uint8Array Uint8ClampedArray WeakMap WeakRef WeakSet decodeURI decodeURIComponent encodeURI encodeURIComponent eval globalThis isFinite isNaN parseFloat parseInt undefined`
- classes | `constructor extends private_class_fields private_class_fields_in private_class_methods public_class_fields static`
- functions | `arguments arrow_functions block_level_functions default_parameters get method_definitions rest_parameters set`
- grammar | `array_literals binary_numeric_literals boolean_literals decimal_numeric_literals hashbang_comments hexadecimal_escape_sequences hexadecimal_numeric_literals null_literal numeric_separators`
- grammar | `octal_numeric_literals regular_expression_literals shorthand_object_literals string_literals template_literals trailing_commas unicode_escape_sequences unicode_point_escapes`
- operators | `addition addition_assignment assignment async_function async_generator_function await bitwise_and bitwise_and_assignment bitwise_not bitwise_or bitwise_or_assignment bitwise_xor bitwise_xor_assignment`
- operators | `class comma conditional decrement delete destructuring division division_assignment equality exponentiation exponentiation_assignment function generator_function greater_than greater_than_or_equal`
- operators | `grouping import import_meta in increment inequality instanceof left_shift left_shift_assignment less_than less_than_or_equal logical_and logical_and_assignment logical_not logical_or logical_or_assignment`
- operators | `multiplication multiplication_assignment new new_target null nullish_coalescing nullish_coalescing_assignment object_initializer optional_chaining property_accessors remainder remainder_assignment`
- operators | `right_shift right_shift_assignment spread strict_equality strict_inequality subtraction subtraction_assignment super this typeof unary_negation unary_plus unsigned_right_shift unsigned_right_shift_assignment`
- operators | `void yield yield_star`
- regular_expressions | `backreference capturing_group character_class character_class_escape character_escape disjunction input_boundary_assertion literal_character lookahead_assertion lookbehind_assertion modifier`
- regular_expressions | `named_backreference named_capturing_group non_capturing_group quantifier unicode_character_class_escape wildcard word_boundary_assertion`
- statements | `async_function async_generator_function await_using block break class const continue debugger do_while empty export for for_await_of for_in for_of function generator_function if_else import`
- statements | `label let return switch throw try_catch using var while`
- AggregateError | `AggregateError errors serializable_object`
- Array | `@@iterator @@species @@unscopables Array at concat copyWithin entries every fill filter find findIndex findLast findLastIndex flat flatMap forEach from fromAsync includes indexOf isArray`
- Array | `join keys lastIndexOf length map of pop push reduce reduceRight reverse shift slice some sort splice toLocaleString toReversed toSorted toSpliced toString unshift values with`
- ArrayBuffer | `@@species ArrayBuffer byteLength detached isView maxByteLength resizable resize slice transfer transferToFixedLength`
- AsyncDisposableStack | `@@asyncDispose AsyncDisposableStack adopt defer disposeAsync disposed move use`
- AsyncFunction | `AsyncFunction`
- AsyncGenerator | `next return throw`
- AsyncGeneratorFunction | `AsyncGeneratorFunction`
- AsyncIterator | `@@asyncDispose @@asyncIterator`
- Atomics | `Atomic_operations_on_non_shared_buffers add and compareExchange exchange isLockFree load notify or pause store sub wait waitAsync xor`
- BigInt | `BigInt asIntN asUintN toLocaleString toString valueOf`
- BigInt64Array | `BigInt64Array`
- BigUint64Array | `BigUint64Array`
- Boolean | `Boolean toString valueOf`
- DataView | `DataView buffer byteLength byteOffset getBigInt64 getBigUint64 getFloat16 getFloat32 getFloat64 getInt16 getInt32 getInt8 getUint16 getUint32 getUint8 setBigInt64 setBigUint64 setFloat16`
- DataView | `setFloat32 setFloat64 setInt16 setInt32 setInt8 setUint16 setUint32 setUint8`
- Date | `@@toPrimitive Date UTC getDate getDay getFullYear getHours getMilliseconds getMinutes getMonth getSeconds getTime getTimezoneOffset getUTCDate getUTCDay getUTCFullYear getUTCHours getUTCMilliseconds`
- Date | `getUTCMinutes getUTCMonth getUTCSeconds now parse setDate setFullYear setHours setMilliseconds setMinutes setMonth setSeconds setTime setUTCDate setUTCFullYear setUTCHours setUTCMilliseconds`
- Date | `setUTCMinutes setUTCMonth setUTCSeconds toDateString toISOString toJSON toLocaleDateString toLocaleString toLocaleTimeString toString toTemporalInstant toTimeString toUTCString valueOf`
- DisposableStack | `@@dispose DisposableStack adopt defer dispose disposed move use`
- Error | `Error captureStackTrace cause isError message name serializable_object toString`
- EvalError | `EvalError serializable_object`
- FinalizationRegistry | `FinalizationRegistry register unregister`
- Float16Array | `Float16Array`
- Float32Array | `Float32Array`
- Float64Array | `Float64Array`
- Function | `@@hasInstance Function apply bind call length name toString`
- Generator | `next return throw`
- GeneratorFunction | `GeneratorFunction`
- Int16Array | `Int16Array`
- Int32Array | `Int32Array`
- Int8Array | `Int8Array`
- Intl | `Collator DateTimeFormat DisplayNames DurationFormat ListFormat Locale NumberFormat PluralRules RelativeTimeFormat Segmenter Segments getCanonicalLocales supportedValuesOf`
- Iterator | `@@dispose @@iterator Iterator chunks concat drop every filter find flatMap forEach from includes join map reduce some take toArray windows zip zipKeyed`
- JSON | `isRawJSON json_superset parse rawJSON stringify`
- Map | `@@iterator @@species Map clear delete entries forEach get getOrInsert getOrInsertComputed groupBy has key_equality_for_zeros keys set size values`
- Math | `E LN10 LN2 LOG10E LOG2E PI SQRT1_2 SQRT2 abs acos acosh asin asinh atan atan2 atanh cbrt ceil clz32 cos cosh exp expm1 f16round floor fround hypot imul log log10 log1p log2 max min pow random`
- Math | `round sign sin sinh sqrt sumPrecise tan tanh trunc`
- Number | `EPSILON MAX_SAFE_INTEGER MAX_VALUE MIN_SAFE_INTEGER MIN_VALUE NEGATIVE_INFINITY NaN Number POSITIVE_INFINITY isFinite isInteger isNaN isSafeInteger parseFloat parseInt toExponential toFixed`
- Number | `toLocaleString toPrecision toString valueOf`
- Object | `Object assign constructor create defineProperties defineProperty entries freeze fromEntries getOwnPropertyDescriptor getOwnPropertyDescriptors getOwnPropertyNames getOwnPropertySymbols getPrototypeOf`
- Object | `groupBy hasOwn hasOwnProperty is isExtensible isFrozen isPrototypeOf isSealed keys preventExtensions propertyIsEnumerable seal setPrototypeOf toLocaleString toString valueOf values`
- Promise | `@@species Promise all allSettled any catch finally incumbent_settings_object_tracking race reject resolve then try withResolvers`
- Proxy | `Proxy revocable`
- RangeError | `RangeError serializable_object`
- ReferenceError | `ReferenceError serializable_object`
- Reflect | `apply construct defineProperty deleteProperty get getOwnPropertyDescriptor getPrototypeOf has isExtensible ownKeys preventExtensions set setPrototypeOf`
- RegExp | `@@match @@matchAll @@replace @@search @@species @@split RegExp dotAll escape exec flags global hasIndices ignoreCase lastIndex multiline source sticky test toString unicode unicodeSets`
- Set | `@@iterator @@species Set add clear delete difference entries forEach has intersection isDisjointFrom isSubsetOf isSupersetOf key_equality_for_zeros keys size symmetricDifference union values`
- SharedArrayBuffer | `@@species SharedArrayBuffer byteLength grow growable maxByteLength slice`
- String | `@@iterator String at charAt charCodeAt codePointAt concat endsWith fromCharCode fromCodePoint includes indexOf isWellFormed lastIndexOf length localeCompare match matchAll normalize padEnd`
- String | `padStart raw repeat replace replaceAll search slice split startsWith substring toLocaleLowerCase toLocaleUpperCase toLowerCase toString toUpperCase toWellFormed trim trimEnd trimStart unicode_code_point_escapes`
- String | `valueOf`
- SuppressedError | `SuppressedError error suppressed`
- Symbol | `@@toPrimitive Symbol asyncDispose asyncIterator description dispose for hasInstance isConcatSpreadable iterator keyFor match matchAll replace search species split toPrimitive toString toStringTag`
- Symbol | `unscopables valueOf`
- SyntaxError | `SyntaxError serializable_object`
- Temporal | `Duration Instant Now PlainDate PlainDateTime PlainMonthDay PlainTime PlainYearMonth ZonedDateTime`
- TypeError | `TypeError serializable_object`
- TypedArray | `@@iterator @@species BYTES_PER_ELEMENT at buffer byteLength byteOffset constructor_without_parameters copyWithin entries every fill filter find findIndex findLast findLastIndex forEach from`
- TypedArray | `includes indexOf index_properties_not_consulting_prototype iterable_in_constructor join keys lastIndexOf length map name named_properties of reduce reduceRight reverse set slice some sort`
- TypedArray | `subarray toLocaleString toReversed toSorted toString values with`
- URIError | `URIError serializable_object`
- Uint16Array | `Uint16Array`
- Uint32Array | `Uint32Array`
- Uint8Array | `Uint8Array fromBase64 fromHex setFromBase64 setFromHex toBase64 toHex`
- Uint8ClampedArray | `Uint8ClampedArray`
- WeakMap | `WeakMap delete get getOrInsert getOrInsertComputed has set symbol_as_keys`
- WeakRef | `WeakRef deref`
- WeakSet | `WeakSet add delete has symbol_as_keys`
- parseInt | `leading_zero_strings_as_decimal`

## Animation, input and rendering

- Animation | `Animation cancel cancel_event commitStyles currentTime effect finish finish_event finished id overallProgress pause pending persist play playState playbackRate ready remove_event remove_filling_animation`
- Animation | `replaceState reverse startTime timeline updatePlaybackRate`
- AnimationEffect | `getComputedTiming getTiming updateTiming`
- AnimationTimeline | `currentTime duration`
- KeyframeEffect | `KeyframeEffect composite getKeyframes iterationComposite pseudoElement setKeyframes target`
- DocumentTimeline | `DocumentTimeline`
- ViewTransition | `finished ready skipTransition types updateCallbackDone`
- CSSAnimation | `animationName`
- CSSTransition | `transitionProperty`
- EventTarget | `EventTarget addEventListener dispatchEvent removeEventListener`
- Event | `Event bubbles cancelable composed composedPath currentTarget defaultPrevented eventPhase isTrusted preventDefault stopImmediatePropagation stopPropagation target timeStamp type`
- UIEvent | `UIEvent detail view`
- PointerEvent | `PointerEvent altitudeAngle azimuthAngle getCoalescedEvents getPredictedEvents height isPrimary persistentDeviceId pointerId pointerType pressure tangentialPressure tiltX tiltY twist width`
- MouseEvent | `MouseEvent altKey button buttons clientX clientY ctrlKey getModifierState layerX layerY metaKey movementX movementY offsetX offsetY pageX pageY relatedTarget screenX screenY shiftKey x y`
- WheelEvent | `WheelEvent deltaMode deltaX deltaY deltaZ`
- KeyboardEvent | `KeyboardEvent altKey code ctrlKey getModifierState isComposing key location metaKey repeat shiftKey`
- TouchEvent | `TouchEvent altKey changedTouches ctrlKey metaKey shiftKey targetTouches touches`
- DragEvent | `DragEvent dataTransfer`
- DataTransfer | `DataTransfer clearData dropEffect effectAllowed files getData items setData setDragImage types`
- InputEvent | `InputEvent data dataTransfer getTargetRanges inputType isComposing`
- FocusEvent | `FocusEvent relatedTarget`
- AnimationEvent | `AnimationEvent animation animationName elapsedTime pseudoElement`
- TransitionEvent | `TransitionEvent animation elapsedTime propertyName pseudoElement`
- DOMRect | `DOMRect fromRect_static height width worker_support x y`
- DOMMatrix | `DOMMatrix a b c d e f fromFloat32Array_static fromFloat64Array_static fromMatrix_static invertSelf m11 m12 m13 m14 m21 m22 m23 m24 m31 m32 m33 m34 m41 m42 m43 m44 multiplySelf preMultiplySelf`
- DOMMatrix | `rotateAxisAngleSelf rotateFromVectorSelf rotateSelf scale3dSelf scaleSelf setMatrixValue skewXSelf skewYSelf translateSelf worker_support`
- DOMPoint | `DOMPoint fromPoint_static w worker_support x y z`
- SVGElement | `attributeStyleMap autofocus blur dataset error_event focus load_event nonce ownerSVGElement style tabIndex viewportElement`
- SVGSVGElement | `animationsPaused checkEnclosure checkIntersection createSVGAngle createSVGLength createSVGMatrix createSVGNumber createSVGPoint createSVGRect createSVGTransform createSVGTransformFromMatrix`
- SVGSVGElement | `currentScale currentTranslate deselectAll getCurrentTime getElementById getEnclosureList getIntersectionList height pauseAnimations preserveAspectRatio setCurrentTime unpauseAnimations viewBox`
- SVGSVGElement | `width x y`
- SVGGeometryElement | `getPointAtLength getTotalLength isPointInFill isPointInStroke pathLength`
- SVGPathElement | `getPointAtLength getTotalLength pathLength`
- SVGGraphicsElement | `getBBox getCTM getScreenCTM requiredExtensions systemLanguage transform`
- HTMLCanvasElement | `HTMLCanvasElement captureStream contextlost_event contextrestored_event getContext height toBlob toDataURL transferControlToOffscreen webglcontextcreationerror_event webglcontextlost_event`
- HTMLCanvasElement | `webglcontextrestored_event width`
- CanvasRenderingContext2D | `arc arcTo beginPath bezierCurveTo canvas clearRect clip closePath createConicGradient createImageData createLinearGradient createPattern createRadialGradient direction drawFocusIfNeeded drawImage`
- CanvasRenderingContext2D | `ellipse fill fillRect fillStyle fillText filter font fontKerning fontStretch fontVariantCaps getContextAttributes getImageData getLineDash getTransform globalAlpha globalCompositeOperation`
- CanvasRenderingContext2D | `imageSmoothingEnabled imageSmoothingQuality isContextLost isPointInPath isPointInStroke lang letterSpacing lineCap lineDashOffset lineJoin lineTo lineWidth measureText miterLimit moveTo putImageData`
- CanvasRenderingContext2D | `quadraticCurveTo rect reset resetTransform restore rotate roundRect save scale setLineDash setTransform shadowBlur shadowColor shadowOffsetX shadowOffsetY stroke strokeRect strokeStyle strokeText`
- CanvasRenderingContext2D | `textAlign textBaseline textRendering transform translate wordSpacing`
- OffscreenCanvas | `OffscreenCanvas contextlost_event contextrestored_event convertToBlob getContext height transferToImageBitmap width`
- CanvasGradient | `addColorStop`
- CanvasPattern | `setTransform`
- ImageData | `ImageData colorSpace data height width worker_support`
- ImageBitmap | `close height width`
- HTMLMediaElement | `abort_event addTextTrack audioTracks autoplay buffered canPlayType canplay_event canplaythrough_event captureStream controls controlsList crossOrigin currentSrc currentTime defaultMuted defaultPlaybackRate`
- HTMLMediaElement | `disableRemotePlayback duration durationchange_event emptied_event encrypted_event ended ended_event error error_event fastSeek getStartDate load loadeddata_event loadedmetadata_event loadstart_event`
- HTMLMediaElement | `loop mediaKeys muted networkState pause pause_event paused play play_event playbackRate played playing_event preload preservesPitch progress_event ratechange_event readyState remote seekable`
- HTMLMediaElement | `seeked_event seeking seeking_event setMediaKeys setSinkId sinkId src srcObject stalled_event suspend_event textTracks timeupdate_event videoTracks volume volumechange_event waiting_event`
- HTMLMediaElement | `waitingforkey_event`
- HTMLVideoElement | `HTMLVideoElement cancelVideoFrameCallback disablePictureInPicture enterpictureinpicture_event getVideoPlaybackQuality height leavepictureinpicture_event playsInline poster requestPictureInPicture`
- HTMLVideoElement | `requestVideoFrameCallback resize_event videoHeight videoWidth width`
- TextTrack | `activeCues addCue cuechange_event cues id inBandMetadataTrackDispatchType kind label language mode removeCue sourceBuffer`
- TimeRanges | `end length start`

## Data, storage and browser services

- AbortController | `AbortController abort signal`
- AbortSignal | `abort_event abort_static aborted any_static reason throwIfAborted timeout_static`
- Request | `Request arrayBuffer blob body bodyUsed bytes cache clone credentials destination duplex formData headers integrity isHistoryNavigation json keepalive method mode redirect referrer referrerPolicy`
- Request | `signal text url`
- Response | `Response arrayBuffer blob body bodyUsed bytes clone error_static formData headers json json_static ok redirect_static redirected status statusText text type url`
- Headers | `@@iterator Headers append delete entries forEach get getSetCookie has iterate_combined_duplicates iterate_lexicographically keys set values`
- ReadableStream | `@@asyncIterator ReadableStream cancel from_static getReader locked pipeThrough pipeTo tee transferable values`
- WritableStream | `WritableStream abort close getWriter locked transferable`
- TransformStream | `TransformStream readable transferable writable`
- TextEncoder | `TextEncoder encode encodeInto encoding worker_support`
- TextDecoder | `TextDecoder decode encoding fatal ignoreBOM worker_support`
- WebSocket | `WebSocket binaryType bufferedAmount close close_event error_event extensions message_event open_event protocol protocol_rfc_6455 readyState send url worker_support`
- EventSource | `EventSource close error_event message_event open_event readyState url withCredentials worker_support`
- Storage | `clear getItem key length removeItem setItem`
- Cache | `add addAll delete keys match matchAll put worker_support`
- CacheStorage | `delete has keys match open secure_context_required worker_support`
- IDBDatabase | `abort_event close close_event createObjectStore deleteObjectStore name objectStoreNames transaction version versionchange_event worker_support`
- IDBObjectStore | `add autoIncrement clear count createIndex delete deleteIndex get getAll getAllKeys getAllRecords getKey index indexNames keyPath name openCursor openKeyCursor put transaction worker_support`
- IDBTransaction | `abort abort_event commit complete_event db durability error error_event mode objectStore objectStoreNames worker_support`
- Blob | `Blob arrayBuffer bytes size slice stream text type`
- File | `File lastModified name webkitRelativePath`
- FileReader | `FileReader abort abort_event error error_event load_event loadend_event loadstart_event progress_event readAsArrayBuffer readAsDataURL readAsText readyState result worker_support`
- Clipboard | `read readText type_image-png type_text-html type_text-plain write writeText`
- Navigator | `appCodeName appName appVersion canShare clearAppBadge clipboard connection cookieEnabled credentials geolocation getBattery getGamepads globalPrivacyControl gpu hardwareConcurrency javaEnabled`
- Navigator | `language languages locks login maxTouchPoints mediaCapabilities mediaDevices mediaSession mimeTypes onLine oscpu pdfViewerEnabled permissions platform plugins presentation product productSub`
- Navigator | `registerProtocolHandler requestMIDIAccess requestMediaKeySystemAccess sendBeacon serial serviceWorker setAppBadge share storage taintEnabled unregisterProtocolHandler usb userActivation userAgent`
- Navigator | `vendor vendorSub vibrate wakeLock webdriver windowControlsOverlay`
- Permissions | `permission_camera permission_geolocation permission_local-network permission_loopback-network permission_microphone permission_midi permission_notifications permission_persistent-storage`
- Permissions | `permission_push permission_screen-wake-lock permission_storage-access query`
- FontFace | `FontFace ascentOverride descentOverride display family featureSettings lineGapOverride load loaded sizeAdjust status stretch style unicodeRange variationSettings weight width worker_support`
- FontFaceSet | `@@iterator add check clear delete entries forEach has keys load loading_event loadingdone_event loadingerror_event ready size status values worker_support`
- ServiceWorkerContainer | `controller controllerchange_event getRegistration getRegistrations message_event messageerror_event ready register startMessages worker_support`
- BroadcastChannel | `BroadcastChannel close message_event messageerror_event name postMessage`

## CSS property finder

- - | `-webkit-text-fill-color -webkit-text-stroke -webkit-text-stroke-color -webkit-text-stroke-width`
- A | `accent-color align-content align-items align-self alignment-baseline all anchor-name anchor-scope animation animation-composition animation-delay animation-direction animation-duration animation-fill-mode`
- A | `animation-iteration-count animation-name animation-play-state animation-range animation-range-end animation-range-start animation-timeline animation-timing-function appearance aspect-ratio`
- B | `backdrop-filter backface-visibility background background-attachment background-blend-mode background-clip background-color background-image background-origin background-position background-position-x`
- B | `background-position-y background-repeat background-size baseline-shift baseline-source block-size border border-block border-block-color border-block-end border-block-end-color border-block-end-style`
- B | `border-block-end-width border-block-start border-block-start-color border-block-start-style border-block-start-width border-block-style border-block-width border-bottom border-bottom-color`
- B | `border-bottom-left-radius border-bottom-right-radius border-bottom-style border-bottom-width border-collapse border-color border-end-end-radius border-end-start-radius border-image border-image-outset`
- B | `border-image-repeat border-image-slice border-image-source border-image-width border-inline border-inline-color border-inline-end border-inline-end-color border-inline-end-style border-inline-end-width`
- B | `border-inline-start border-inline-start-color border-inline-start-style border-inline-start-width border-inline-style border-inline-width border-left border-left-color border-left-style border-left-width`
- B | `border-radius border-right border-right-color border-right-style border-right-width border-spacing border-start-end-radius border-start-start-radius border-style border-top border-top-color`
- B | `border-top-left-radius border-top-right-radius border-top-style border-top-width border-width bottom box-decoration-break box-shadow box-sizing break-after break-before break-inside`
- C | `caption-side caret-color clear clip-path clip-rule color color-interpolation color-interpolation-filters color-scheme column-count column-fill column-gap column-rule column-rule-color column-rule-style`
- C | `column-rule-width column-span column-width columns contain contain-intrinsic-block-size contain-intrinsic-height contain-intrinsic-inline-size contain-intrinsic-size contain-intrinsic-width`
- C | `container container-name container-type content content-visibility corner-block-end-shape corner-block-start-shape corner-bottom-left-shape corner-bottom-right-shape corner-bottom-shape corner-end-end-shape`
- C | `corner-end-start-shape corner-inline-end-shape corner-inline-start-shape corner-left-shape corner-right-shape corner-shape corner-start-end-shape corner-start-start-shape corner-top-left-shape`
- C | `corner-top-right-shape corner-top-shape counter-increment counter-reset counter-set cursor custom-property cx cy`
- D | `d direction display dominant-baseline dynamic-range-limit`
- E | `empty-cells`
- F | `field-sizing fill fill-opacity fill-rule filter flex flex-basis flex-direction flex-flow flex-grow flex-shrink flex-wrap float flood-color flood-opacity font font-family font-feature-settings`
- F | `font-kerning font-language-override font-optical-sizing font-palette font-size font-size-adjust font-stretch font-style font-synthesis font-synthesis-small-caps font-synthesis-style font-synthesis-weight`
- F | `font-variant font-variant-alternates font-variant-caps font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position font-variation-settings`
- F | `font-weight font-width forced-color-adjust`
- G | `gap grid grid-area grid-auto-columns grid-auto-flow grid-auto-rows grid-column grid-column-end grid-column-start grid-row grid-row-end grid-row-start grid-template grid-template-areas grid-template-columns`
- G | `grid-template-rows`
- H | `hanging-punctuation height hyphenate-character hyphenate-limit-chars hyphens`
- I | `image-orientation image-rendering initial-letter inline-size inset inset-block inset-block-end inset-block-start inset-inline inset-inline-end inset-inline-start isolation`
- J | `justify-content justify-items justify-self`
- L | `left letter-spacing lighting-color line-break line-clamp line-height list-style list-style-image list-style-position list-style-type`
- M | `margin margin-block margin-block-end margin-block-start margin-bottom margin-inline margin-inline-end margin-inline-start margin-left margin-right margin-top margin-trim marker marker-end`
- M | `marker-mid marker-start mask mask-border mask-border-outset mask-border-repeat mask-border-slice mask-border-source mask-border-width mask-clip mask-composite mask-image mask-mode mask-origin`
- M | `mask-position mask-repeat mask-size mask-type math-depth math-shift math-style max-block-size max-height max-inline-size max-width min-block-size min-height min-inline-size min-width mix-blend-mode`
- O | `object-fit object-position object-view-box offset offset-anchor offset-distance offset-path offset-position offset-rotate opacity order orphans outline outline-color outline-offset outline-style`
- O | `outline-width overflow overflow-anchor overflow-block overflow-clip-margin overflow-inline overflow-wrap overflow-x overflow-y overscroll-behavior overscroll-behavior-block overscroll-behavior-inline`
- O | `overscroll-behavior-x overscroll-behavior-y`
- P | `padding padding-block padding-block-end padding-block-start padding-bottom padding-inline padding-inline-end padding-inline-start padding-left padding-right padding-top page paint-order perspective`
- P | `perspective-origin place-content place-items place-self pointer-events position position-anchor position-area position-try position-try-fallbacks position-try-order position-visibility print-color-adjust`
- Q | `quotes`
- R | `r resize right rotate row-gap ruby-align ruby-overhang ruby-position rx ry`
- S | `scale scroll-behavior scroll-margin scroll-margin-block scroll-margin-block-end scroll-margin-block-start scroll-margin-bottom scroll-margin-inline scroll-margin-inline-end scroll-margin-inline-start`
- S | `scroll-margin-left scroll-margin-right scroll-margin-top scroll-padding scroll-padding-block scroll-padding-block-end scroll-padding-block-start scroll-padding-bottom scroll-padding-inline`
- S | `scroll-padding-inline-end scroll-padding-inline-start scroll-padding-left scroll-padding-right scroll-padding-top scroll-snap-align scroll-snap-stop scroll-snap-type scroll-timeline scroll-timeline-axis`
- S | `scroll-timeline-name scrollbar-color scrollbar-gutter scrollbar-width shape-image-threshold shape-margin shape-outside shape-rendering speak stop-color stop-opacity stroke stroke-dasharray`
- S | `stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width`
- T | `tab-size table-layout text-align text-align-last text-anchor text-autospace text-box text-box-edge text-box-trim text-combine-upright text-decoration text-decoration-color text-decoration-inset`
- T | `text-decoration-line text-decoration-skip-ink text-decoration-style text-decoration-thickness text-emphasis text-emphasis-color text-emphasis-position text-emphasis-style text-indent text-justify`
- T | `text-orientation text-overflow text-rendering text-shadow text-transform text-underline-offset text-underline-position text-wrap text-wrap-mode text-wrap-style timeline-scope top touch-action`
- T | `transform transform-box transform-origin transform-style transition transition-behavior transition-delay transition-duration transition-property transition-timing-function translate`
- U | `unicode-bidi user-select`
- V | `vector-effect vertical-align view-timeline view-timeline-axis view-timeline-inset view-timeline-name view-transition-class view-transition-name visibility`
- W | `white-space white-space-collapse widows width will-change word-break word-spacing writing-mode`
- X | `x`
- Y | `y`
- Z | `z-index zoom`
