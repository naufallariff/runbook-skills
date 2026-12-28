// Attach to a chapter whose first child is its stage. Keep base styles readable.
function mountScene(chapter, create, options = {}) {
  const stage = chapter.firstElementChild
  const media = matchMedia('(prefers-reduced-motion: no-preference)')
  const scene = create(stage)
  const original = [chapter.style.height, stage.style.position, stage.style.top]
  const clamp = x => Math.max(0, Math.min(1, x))
  let travel = 0
  let top = 0
  let frame = 0
  let dirty = true
  let disposed = false
  let reading = false
  let flowing = false

  function reset() {
    travel = 0
    flowing = false
    chapter.style.height = original[0]
    stage.style.position = original[1]
    stage.style.top = original[2]
    scene.clear()
  }

  function paint() {
    frame = 0
    if (dirty) {
      dirty = false
      reset()
      top = options.inset?.() ?? 0
      if (!media.matches || reading || (scene.browse && innerWidth < 720)) return
      flowing = stage.offsetHeight > innerHeight - top + 1 || options.flow
      if (flowing && !scene.flow) return
      const distance = scene.measure()
      if (!Number.isFinite(distance) || distance <= 0) return
      travel = flowing ? stage.offsetHeight : Math.ceil(distance * (innerWidth < 720 ? .6 : 1))
      if (!flowing) {
        chapter.style.height = (stage.offsetHeight + travel) + 'px'
        stage.style.position = 'sticky'
        stage.style.top = top + 'px'
      }
    }
    if (travel > 0) {
      const p = clamp((top - chapter.getBoundingClientRect().top) / travel)
      const draw = flowing ? scene.flow : scene.draw
      draw(p, (a, b) => clamp((p - a) / (b - a)))
    }
  }

  function queue() {
    if (!frame && !disposed) frame = requestAnimationFrame(paint)
  }
  function refresh() {
    dirty = true
    queue()
  }
  function releaseForFocus(event) {
    if (scene.browse && (event.target.matches(':focus-visible') || event.type === 'keydown')) {
      reading = true
      reset()
      event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }
  const observer = new ResizeObserver(refresh)
  for (const el of [stage, ...(scene.watch || [])]) observer.observe(el)
  media.addEventListener('change', refresh)
  stage.addEventListener('focusin', releaseForFocus)
  stage.addEventListener('keydown', releaseForFocus)
  window.addEventListener('resize', refresh)
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('pageshow', refresh)
  document.fonts?.ready.then(refresh)
  queue()
  return () => {
    disposed = true
    observer.disconnect()
    media.removeEventListener('change', refresh)
    stage.removeEventListener('focusin', releaseForFocus)
    stage.removeEventListener('keydown', releaseForFocus)
    window.removeEventListener('resize', refresh)
    window.removeEventListener('scroll', queue)
    window.removeEventListener('pageshow', refresh)
    cancelAnimationFrame(frame)
    reset()
  }
}

// Hold the photograph, retire its title and reveal the next surface.
function photoScene(stage) {
  const photo = stage.querySelector('[data-photo]')
  const title = stage.querySelector('[data-heading]')
  const front = stage.querySelector('[data-foreground]')
  const initial = [photo.style.clipPath, title.style.translate, front.style.translate]
  let side = false
  function draw(p, range) {
    const t = range(.12, .86)
    const edge = t * t * (3 - 2 * t)
    const shift = range(.06, .62)
    photo.style.clipPath = side
      ? 'inset(0 0 0 ' + (edge * 48) + '%)'
      : 'inset(0 0 ' + (edge * 44) + '% 0)'
    title.style.translate = side ? '0 ' + (-shift * 100) + 'dvh' : (-shift * 100) + 'vw 0'
    front.style.translate = side ? (-24 * (1 - edge)) + '% 0' : '0 ' + (32 * (1 - edge)) + '%'
  }
  return {
    measure() {
      side = stage.dataset.edge === 'left' && stage.clientWidth >= 720
      return stage.offsetHeight * .96
    },
    draw,
    flow(p, range) {
      const t = range(0, .64)
      photo.style.clipPath = 'inset(0 0 ' + (t * 28) + '% 0)'
      title.style.translate = '0 ' + (-t * 32) + '%'
      front.style.translate = '0 ' + ((1 - t) * 16) + '%'
    },
    clear() {
      photo.style.clipPath = initial[0]
      title.style.translate = initial[1]
      front.style.translate = initial[2]
    }
  }
}

// Spread independent decorative pieces, then align them on a baseline.
function fanScene(stage) {
  const leaves = [...stage.querySelectorAll('[data-leaf]')]
  const base = leaves.map(el => [el.style.translate, el.style.rotate])
  function draw(p, range) {
    leaves.forEach((el, i) => {
      const n = i / (leaves.length - 1)
      const t = range(.04 + n * .18, .76 + n * .16)
      const bend = Math.sin(t * Math.PI)
      el.style.translate = ((.5 - n) * 84 * (1 - t)) + '% ' + (-bend * 16) + '%'
      el.style.rotate = ((n - .5) * 36 * (1 - t)) + 'deg'
    })
  }
  return {
    measure: () => leaves.length > 1 ? stage.offsetHeight * .8 : 0,
    draw,
    flow: draw,
    clear() {
      leaves.forEach((el, i) => {
        el.style.translate = base[i][0]
        el.style.rotate = base[i][1]
      })
    }
  }
}

// Use a full-stage .mask over an independent image. Clip only the visual layer.
function apertureScene(stage) {
  const mask = stage.querySelector('.mask')
  const lines = [...stage.querySelectorAll('.line')]
  const clip = mask.style.clipPath
  const origins = lines.map(line => line.style.translate)
  let radius = 0
  let start = 0
  return {
    watch: [mask],
    measure() {
      const { width, height } = mask.getBoundingClientRect()
      if (!width || !height) return 0
      radius = (width + height) / 2 + 2
      start = Math.min(width, height) * .16
      return Math.round(innerHeight * 1.1)
    },
    draw(p, range) {
      const r = start + (radius - start) * range(.12, .84)
      const low = 'calc(50% - ' + r + 'px)'
      const high = 'calc(50% + ' + r + 'px)'
      mask.style.clipPath = 'polygon(50% ' + low + ', ' + high + ' 50%, 50% ' + high + ', ' + low + ' 50%)'
      lines.forEach((line, i) => {
        line.style.translate = ((i % 2 ? 1 : -1) * range(.05, .6) * 110) + '% 0'
      })
    },
    clear() {
      mask.style.clipPath = clip
      lines.forEach((line, i) => { line.style.translate = origins[i] })
    }
  }
}

// Use decorative .fragment children around a stationary subject.
function scatterScene(stage) {
  const parts = [...stage.querySelectorAll('.fragment')]
  const initial = parts.map(el => [el.style.translate, el.style.rotate])
  let offsets = []
  return {
    watch: parts,
    measure() {
      const box = stage.getBoundingClientRect()
      const distance = Math.hypot(box.width, box.height)
      offsets = parts.map((el, i) => {
        const r = el.getBoundingClientRect()
        const x = r.left + r.width / 2 - box.left - box.width / 2
        const y = r.top + r.height / 2 - box.top - box.height / 2
        const factor = distance / (Math.hypot(x, y) || 1)
        return [x * factor, y * factor, (i % 2 ? 1 : -1) * (12 + i % 3 * 7)]
      })
      return parts.length ? innerHeight : 0
    },
    draw(p, range) {
      offsets.forEach(([x, y, angle], i) => {
        const t = range(.04 * (i % 4), .84) ** 2
        parts[i].style.translate = x * t + 'px ' + y * t + 'px'
        parts[i].style.rotate = angle * t + 'deg'
      })
    },
    clear() {
      parts.forEach((el, i) => {
        el.style.translate = initial[i][0]
        el.style.rotate = initial[i][1]
      })
    }
  }
}

// Base layout is a native horizontal scroller. Keyboard use releases the pin.
function railScene(stage) {
  const viewport = stage.querySelector('.viewport')
  const rail = viewport.querySelector('.rail')
  const initial = [viewport.style.overflowX, rail.style.translate]
  let distance = 0
  return {
    browse: true,
    watch: [viewport, rail],
    measure() {
      if (getComputedStyle(viewport).direction === 'rtl') return 0
      distance = Math.max(0, rail.scrollWidth - viewport.clientWidth)
      if (distance) {
        viewport.scrollLeft = 0
        viewport.style.overflowX = 'hidden'
      }
      return distance
    },
    draw(p) {
      rail.style.translate = -p * distance + 'px 0'
    },
    clear() {
      viewport.style.overflowX = initial[0]
      rail.style.translate = initial[1]
    }
  }
}
