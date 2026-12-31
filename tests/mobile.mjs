// Vite integration test. Chromium generates real pointer and compatibility
// events from simultaneous contacts, including the non-primary thumb.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'],
})
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  const failures = []
  page.on('pageerror', (err) => failures.push(err.message))
  const cdp = await page.context().newCDPSession(page)
  // CDP can acknowledge a touch before it reaches the renderer. Synchronize
  // with the corresponding DOM event rather than waiting for a fixed delay.
  await page.addInitScript(() => {
    window.contacts = {}
    for (const name of ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'click']) {
      window.contacts[name] = 0
      document.addEventListener(name, () => window.contacts[name]++, true)
    }
  })
  const afterEvent = async (name, send) => {
    const before = await page.evaluate((key) => window.contacts[key], name)
    await send()
    await page.waitForFunction(
      ({ name, before }) => window.contacts[name] > before,
      { name, before },
      { polling: 20, timeout: 15000 },
    )
  }
  const contact = (type, ...touchPoints) =>
    afterEvent(
      {
        touchStart: 'pointerdown',
        touchMove: 'pointermove',
        touchEnd: 'pointerup',
        touchCancel: 'pointercancel',
      }[type],
      () => cdp.send('Input.dispatchTouchEvent', { type, touchPoints }),
    )
  const point = async (selector, id = 1) => {
    const b = await page.locator(selector).first().boundingBox()
    assert.ok(b, selector)
    return { id, x: b.x + b.width / 2, y: b.y + b.height / 2 }
  }
  const tap = async (selector) => {
    const { x, y } = await point(selector)
    await afterEvent('click', () => page.touchscreen.tap(x, y))
  }
  const value = (sel) => page.locator(sel).textContent()
  const exists = async (sel) => (await page.locator(sel).count()) > 0
  const checkLayout = async (label) => {
    const issues = await page.evaluate(() => {
      const errors = []
      const battle = document.querySelector('#battle')
      const controls = [...battle.querySelectorAll('button,.steering')].filter(
        (el) => el.offsetHeight && getComputedStyle(el).visibility !== 'hidden',
      )
      for (const el of controls) {
        const { left, top, right, bottom, width, height } = el.getBoundingClientRect()
        const label = el.dataset.route ?? el.dataset.do ?? el.className
        const hit = document.elementFromPoint(left + width / 2, top + height / 2)
        if (
          left < 0 ||
          top < 0 ||
          right > innerWidth + 1 ||
          bottom > innerHeight + 1 ||
          width < 43.99 ||
          height < 43.99 ||
          !el.contains(hit)
        )
          errors.push([
            label,
            Math.round(left),
            Math.round(top),
            Math.round(width),
            Math.round(height),
            hit?.outerHTML.slice(0, 65),
          ])
        if (
          controls.some((other) => {
            if (other === el) return false
            const box = other.getBoundingClientRect()
            return (
              Math.min(right, box.right) - Math.max(left, box.left) > 1 &&
              Math.min(bottom, box.bottom) - Math.max(top, box.top) > 1
            )
          })
        )
          errors.push(label + ' overlaps another control')
      }
      if (document.documentElement.scrollWidth > innerWidth || scrollY !== 0) errors.push('Page overflow')
      return errors
    })
    if (issues.length) {
      console.log(label, issues)
      failures.push({ label, issues })
    }
  }

  await page.goto(process.env.TEST_SERVER || 'http://localhost:5173')
  await page.waitForSelector('.part')
  await page.evaluate(() => document.fonts.ready)
  await tap('[data-act=play]')
  await page.waitForSelector('.playpanel')
  // Drive frame callbacks explicitly to prevent timers from depending on GPU
  // speed. Exercise real input, HUD and physics, skipping only redundant draws.
  await page.evaluate(async () => {
    const url = performance
      .getEntriesByType('resource')
      .find((r) => new URL(r.name).pathname === '/src/arena.js').name
    const { getStage } = await import(url)
    const stage = getStage()
    if (stage.canvas !== document.querySelector('#field canvas')) throw Error('Detached stage')
    let frame,
      time = performance.now()
    const raf = window.requestAnimationFrame
    window.requestAnimationFrame = (cb) => {
      frame = cb
    }
    await new Promise((resolve) => raf.call(window, resolve))
    stage.draw = (duel, dt, hold) => {
      window.route = duel.a.route
      window.aiming = !!hold
    }
    window.step = (ms = 55) => frame((time += ms))
  })
  // A single tap must not toggle the chosen route back off on release.
  await checkLayout('390 ready')
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [844, 390],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await checkLayout(width + ' × ' + height + ' ready')
    await tap('[data-do=camera]')
    assert.ok(await exists('#battle.free'), 'Opening camera ' + width)
    await checkLayout(width + ' × ' + height + ' ready camera')
    await tap('[data-do=camera]')
    assert.ok(!(await exists('#battle.free')), 'Closing camera ' + width)
  }
  await tap('[data-route=left]')
  assert.ok(await exists('[data-route=left][aria-pressed=true]'))
  await tap('[data-do=launch]')
  await page.evaluate(() => {
    for (let i = 0; i < 300 && document.querySelector('.defense').disabled; i++) window.step(100)
  })
  assert.ok(await exists('.defense:enabled'))
  const charge = Number(await value('#charge-val'))
  const pad = await point('.stick')
  const drag = { ...pad, x: pad.x + 56, y: pad.y - 12 }
  const shield = await point('.defense', 2)
  await contact('touchStart', pad)
  await contact('touchMove', drag)
  await page.evaluate(() => window.step())
  assert.equal(await page.evaluate(() => window.route), 'manual')
  assert.ok(!(await exists('[data-route][aria-pressed=true]')))
  // Energy is already spent BEFORE lifting the second thumb.
  await contact('touchStart', drag, shield)
  assert.ok(await exists('.defense.active'))
  assert.equal(Number(await value('#charge-val')), charge - 20)
  await contact('touchEnd', shield)
  assert.ok(await exists('.steering-now'))
  await contact('touchEnd')
  assert.ok(!(await exists('.steering-now')))
  assert.equal(Number(await value('#charge-val')), charge - 20)
  await page.evaluate(() => window.step())
  assert.equal(await page.evaluate(() => window.route), 'pursue')
  const aim = await point('#field canvas')
  await contact('touchStart', aim)
  await contact('touchStart', aim, { ...aim, id: 2, x: aim.x + 60 })
  await contact('touchEnd', { ...aim, id: 2, x: aim.x + 60 })
  await page.evaluate(() => window.step())
  assert.ok(await page.evaluate(() => window.aiming))
  await contact('touchEnd')
  await contact('touchStart', drag)
  await contact('touchCancel')
  assert.ok(!(await exists('.steering-now')))
  await tap('[data-do=camera]')
  assert.ok(await exists('.free'))
  await contact('touchStart', pad)
  await contact('touchMove', drag)
  await contact('touchStart', drag, { ...aim, id: 2 })
  await contact('touchMove', drag, { ...aim, id: 2, x: aim.x + 80 })
  await page.evaluate(() => window.step())
  assert.equal(await page.evaluate(() => window.route), 'manual')
  await contact('touchEnd')
  await tap('[data-do=camera]')
  await tap('[data-do=pause]')
  await tap('[data-do=side]')
  await tap('[data-do=resume]')
  assert.ok((await point('.stick')).x > (await point('.attack')).x)
  assert.equal(await page.evaluate(() => localStorage.getItem('vx.stickRight')), 'true')
  await contact('touchStart', await point('.stick'))
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')))
  await contact('touchCancel')
  assert.ok(await exists('[data-do=resume]'))
  await tap('[data-do=resume]')
  assert.ok(!(await exists('.steering-now')))
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [430, 932],
    [568, 320],
    [667, 375],
    [844, 390],
    [896, 414],
    [844, 281],
    [768, 1024],
    [1024, 768],
    [1180, 820],
  ]) {
    await page.setViewportSize({ width, height })
    await checkLayout(width + ' × ' + height)
    await tap('[data-do=camera]')
    assert.ok(await exists('#battle.free'), 'Opening camera ' + width)
    await checkLayout(width + ' × ' + height + ' camera')
    await tap('[data-do=camera]')
    assert.ok(!(await exists('#battle.free')), 'Closing camera ' + width)
  }
  await tap('[data-do=pause]')
  await tap('[data-do=side]')
  await tap('[data-do=resume]')
  for (const [width, height] of [
    [390, 844],
    [812, 375],
    [844, 295],
    [667, 312],
    [568, 320],
    [480, 320],
  ]) {
    await page.setViewportSize({ width, height })
    if (width === 812 || width === 844) {
      await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { left: 44, right: 44, bottom: 21 } })
    }
    await checkLayout(width + ' × ' + height + ' left')
    await tap('[data-do=camera]')
    assert.ok(await exists('#battle.free'), 'Opening camera ' + width)
    await checkLayout(width + ' × ' + height + ' left camera')
    await tap('[data-do=camera]')
    assert.ok(!(await exists('#battle.free')), 'Closing camera ' + width)
    if (width === 812 || width === 844) await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: {} })
  }
  assert.deepEqual(failures, [])
  console.log(
    'Mobile touch controls, simultaneous shield, steering, camera, interruption, handedness and layout checks passed.',
  )
} finally {
  await browser.close()
}
