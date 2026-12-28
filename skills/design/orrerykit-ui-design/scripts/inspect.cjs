// Run only against a trusted local build. Uses an existing browser installation.
const { resolve } = require('node:path')
const { pathToFileURL } = require('node:url')
const { existsSync } = require('node:fs')
const file = process.argv[2]
const fullscreen = process.argv.includes('--fullscreen')

const isLibrary = process.argv.includes('--library')

async function sample({ full }) {
  const failures = []
  const report = []
  const scenes = [...document.querySelectorAll('[data-scene]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
  async function seek(y) {
    scrollTo({ top: y, behavior: 'instant' })
    await wait(110)
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if (document.documentElement.scrollWidth > innerWidth + 1) failures.push('horizontal overflow')
  }
  await document.fonts.ready
  await seek(0)
  if (scenes.length < 2) failures.push('need two marked exchanges')
  if (full) {
    const photo = document.querySelector('[data-photo]')
    const img = photo?.matches('img,video') ? photo : photo?.querySelector('img,video')
    for (const element of [photo, img]) {
      const r = element?.getBoundingClientRect()
      if (!r || r.left > 1 || r.top > 1 || r.right < innerWidth - 1 || r.bottom < innerHeight - 1 ||
          !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
        failures.push('first frame does not cover viewport')
      }
    }
    if (!(img?.naturalWidth || img?.videoWidth)) failures.push('unloaded hero media')
  }
  for (const chapter of scenes) {
    const name = chapter.dataset.scene
    const stage = chapter.firstElementChild
    const layers = [...chapter.querySelectorAll('[data-motion]')]
    if (!stage || !layers.length) {
      failures.push(name + ' has no instrumented layer')
      continue
    }
    const start = chapter.getBoundingClientRect().top + scrollY
    const sticky = getComputedStyle(stage).position === 'sticky'
    const inset = sticky ? parseFloat(getComputedStyle(stage).top) || 0 : 0
    const distance = chapter.offsetHeight - stage.offsetHeight
    if (reduced && sticky && distance > 2) failures.push(name + ' retains a pin')
    const origin = sticky ? start - inset : Math.max(0, start - innerHeight * .5)
    const travel = sticky ? distance : start + chapter.offsetHeight * .68 - origin
    const frames = []
    for (const p of [0, .25, .5, .75, 1, .5, 0]) {
      await seek(origin + travel * p)
      frames.push(layers.map(el => {
        const c = getComputedStyle(el)
        const r = el.getBoundingClientRect()
        const visible = r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight &&
          el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        const clip = c.clipPath
        const pose = [c.transform, c.translate, c.rotate, c.scale, clip, c.objectPosition]
          .join('|').replace(/-?\d*\.?\d+/g, n => String(Math.round(+n * 100) / 100))
        return { visible, pose, x: r.x, y: r.y, w: r.width, h: r.height }
      }))
    }
    let moving = 0
    layers.forEach((el, i) => {
      const series = frames.map(f => f[i])
      const count = new Set(series.slice(0, 5).filter(v => v.visible).map(v => v.pose)).size
      if (count >= 3) moving++
      if (reduced && count > 1) failures.push(name + ' moves under reduced motion')
      for (const [a, b] of [[2, 5], [0, 6]]) {
        if (series[a].pose !== series[b].pose ||
            ['x','y','w','h'].some(k => Math.abs(series[a][k] - series[b][k]) > 2)) {
          failures.push(name + ' does not retrace layer ' + (i + 1))
        }
      }
    })
    if (!reduced && moving < 2) failures.push(name + ' needs two moving layers with three visible poses each')
    report.push({ name, moving, sticky, travel: Math.round(travel) })
  }
  return { width: innerWidth, reduced, report, failures: [...new Set(failures)] }
}

async function testLibrary() {
  const failures = []
  const seen = new Set()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  for (const [i, item] of library.entries()) {
    try {
      if (seen.has(item.name)) throw Error('duplicate title')
      seen.add(item.name)
      choose(i)
      const states = []
      for (const t of [0, .25, .5, .75, 1, .5, 0]) {
        paint(t)
        const v = item.kind === 'field' ? els[0].toDataURL().slice(-1200) : els.map(e => e.style.cssText).join('|')
        if (v.includes('NaN') || v.includes('Infinity')) throw Error('invalid geometry')
        states.push(v)
      }
      if (new Set(states).size < 3 || states[0] !== states[6] || states[2] !== states[5]) throw Error('poses or reverse')
      if (!snippet(item).includes('mountMotion({')) throw Error('incomplete snippet')
      if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('page overflow')
    } catch (e) { failures.push(item.name + ' / ' + e.message) }
  }
  if (seen.size < 96 || Object.keys(categories).length < 12) failures.push('missing library entries')
  if (!reduced && window.MediaRecorder) {
    choose(library.findIndex(item => item.kind === 'film'))
    const v = els[0]
    for (let n = 0; n < 100 && !(v.readyState >= 2 && Number.isFinite(v.duration)); n++) {
      await new Promise(done => setTimeout(done, 100))
    }
    if (!Number.isFinite(v.duration) || v.duration <= 0) failures.push('video unavailable')
    else for (const t of [.17, .78, .32]) {
      paint(t)
      for (let n = 0; n < 25 && v.seeking; n++) await new Promise(done => setTimeout(done, 40))
      if (Math.abs(v.currentTime - t * (v.duration - .05)) > .08 || v.seeking) failures.push('seek failed')
    }
  }
  return { width: innerWidth, reduced, patterns: seen.size, failures }
}

async function run() {
  if (!file || !existsSync(file)) throw Error('Supply a local HTML file')
  let chromium
  try { chromium = require('playwright').chromium }
  catch { chromium = require('playwright-core').chromium }
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined })
  try {
    for (const [width, height, reduced] of [[360,800,false],[1024,768,false],[1440,900,false],[360,800,true],[1440,900,true]]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: reduced ? 'reduce' : 'no-preference' })
      const errors = []
      page.on('pageerror', e => errors.push(e.message))
      await page.context().setOffline(true)
      await page.goto(pathToFileURL(resolve(file)).href)
      await page.waitForTimeout(1450)
      const result = isLibrary ? await page.evaluate(testLibrary) : await page.evaluate(sample, { full: fullscreen })
      result.failures.push(...errors)
      if (result.failures.length) process.exitCode = 1
      console.log(JSON.stringify(result))
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
run().catch(error => { console.error(error.message); process.exitCode = 2 })
