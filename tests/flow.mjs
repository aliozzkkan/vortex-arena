// Browser smoke test. The clock is advanced explicitly during the long-running series.
// Exercise the same collision engine and UI, skipping intermediate WebGL draws.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader'],
})
const p = await browser.newPage({ viewport: { width: 1120, height: 720 } })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
try {
  await p.goto(process.env.TEST_SERVER || 'http://localhost:5173')
  await p.waitForSelector('.part')
  assert.equal(await p.locator('.part').count(), 5)
  const act = async (key, id) =>
    p
      .locator(`[data-act="${key}"]${id === undefined ? '' : '[data-id="' + id + '"]'}`)
      .first()
      .evaluate((b) => b.click())
  const read = (key) => p.evaluate((k) => JSON.parse(localStorage.getItem('vx.' + k)), key)
  await act('palette')
  await act('dye', 7)
  await act('step-layer', 1)
  await act('dye', 6)
  await act('close')
  assert.deepEqual((await read('project')).colors, [7, 6, 0, 0, 0])
  await act('skill')
  await p.locator('[data-slot=attack][data-id="1"]').evaluate((b) => b.click())
  await act('close')
  await act('save')
  await p.locator('dialog input').fill('Turkuaz')
  await p.locator('dialog form').evaluate((f) => f.requestSubmit())
  await act('paint', 1)
  assert.equal((await read('project')).colors, undefined)
  await act('reset')
  await act('library')
  await p
    .locator('.shelf')
    .last()
    .locator('[data-act=load]')
    .first()
    .evaluate((b) => b.click())
  assert.deepEqual((await read('project')).colors, [7, 6, 0, 0, 0])
  assert.equal((await read('project')).loadout.attack, 1)
  await act('arena')
  assert.equal(await p.locator('.bots button').count(), 6)
  await act('difficulty', 3)
  await act('bot', 1)
  assert.equal(await read('difficulty'), 3)
  assert.match(await p.locator('#matchup').textContent(), /Şafak \d+.*dev\/dk/)
  const result = await p.evaluate(async () => {
    // Vite adds a timestamp when this module was edited during a dev session.
    // Use the game's module instance, otherwise we would test a second, detached stage.
    const moduleURL = performance
      .getEntriesByType('resource')
      .find((r) => new URL(r.name).pathname === '/src/arena.js').name
    const { getStage } = await import(moduleURL)
    const stage = getStage()
    let time = 0,
      frame
    const oldRAF = window.requestAnimationFrame
    window.requestAnimationFrame = (fn) => {
      frame = fn
    }
    await new Promise((ok) => oldRAF.call(window, ok))
    const $ = (sel) => document.querySelector(sel)
    const click = (sel) => $(sel).click()
    const tick = () => frame((time += 200))
    const rounds = []
    function until(selector) {
      for (let i = 0; i < 490; i++) {
        if ($(selector)) return
        tick()
      }
      throw Error(selector + ' missing at ' + $('#match').innerText)
    }
    const progress = () => JSON.parse(localStorage.getItem('vx.progress'))
    let points = 0
    click('[data-act=series]')
    if (stage.canvas !== $('#field canvas')) throw Error('Arena test görünümü oyundan kopuk')
    const draw = stage.draw
    for (let i = 0; i < 3; i++) {
      rounds.push($('.clock small').innerText)
      if (!$('.fighter:nth-child(4) .readout small').textContent.includes('Sv. 3'))
        throw Error('Seviye seçimi')
      if (!Number($('#rpm0').textContent) || !Number($('#rpm1').textContent)) throw Error('Fırlatma devri')
      const key = (code) => window.dispatchEvent(new KeyboardEvent('keydown', { code }))
      if (i === 0) {
        key('KeyC')
        if (!stage.view.enabled || !$('.free')) throw Error('Kamera modu açılmadı')
        click('[data-do=zoom-in]')
        tick()
        key('KeyR')
        key('KeyF')
      } else if ($('[data-route][aria-pressed=true]')) {
        throw Error('Turda önceki rota seçili')
      }
      click('[data-do=launch]')
      if (
        document.querySelectorAll('.action').length !== 6 ||
        document.querySelectorAll('.integrity i').length !== 10
      )
        throw Error('Hamleler ve parça durumu')
      if (!$('.action.defense').disabled || $('#charge-val').textContent !== '0')
        throw Error('Tur enerjisi sıfırlanmadı')
      if (!$('.action.attack').textContent.includes('Savur')) throw Error('Kayıtlı saldırı seçilemedi')
      tick()
      click('[data-do=pause]')
      click('[data-do=resume]')
      stage.draw = () => {}
      if (i === 0) {
        if (!$('[data-route=center][aria-pressed=true]'))
          throw Error('Kamera veya duraklatma rotayı değiştirdi')
        until('.action.defense:enabled')
        const bar = () => Number($('#charge-val').textContent)
        const before = bar(),
          spin = $('#e0').textContent
        key('KeyE')
        if (bar() !== before - 20 || !$('.action.defense.active') || $('#e0').textContent !== spin)
          throw Error('Kalkan enerjisi')
        key('KeyQ')
        if (bar() !== before - 20) throw Error('Bekleme süresi')
        click('[data-route=right]')
        click('[data-do=guide]')
        click('[data-do=resume]')
        if (!$('[data-route=right][aria-pressed=true]'))
          throw Error('Taktik açıklamasından çıkınca rota değişti')
        key('KeyZ')
        if (!$('[data-route=left][aria-pressed=true]')) throw Error('Ters yöne geçmedi')
        click('[data-do=camera]')
        if (stage.view.enabled || $('.free')) throw Error('Kamera modu kapanmadı')
      }
      for (let j = 0; j < 42; j++) tick()
      if ($('[data-do=special]')) click('[data-do=special]')
      until('[data-do=home]')
      if (!$('.motion-summary')) throw Error('Hareket özeti eksik')
      if (progress().rounds !== i + 1) throw Error('Tur sayısı hatalı')
      points += parseInt($('.earned strong').textContent)
      if (progress().points !== points) throw Error('Ödül bakiyeye yansımadı')
      if (i === 0) {
        click('[data-do=highlight]')
        stage.draw = draw
        tick()
        stage.draw = () => {}
        until('[data-do=home]')
        if (progress().rounds !== 1 || progress().points !== points) throw Error('Tekrar ödülü değiştirdi')
      }
      stage.draw = draw
      if (i === 0) {
        click('[data-do=swap]')
        click('[data-do=cancel]')
        if (progress().points !== points) throw Error('Çift ödeme')
        click('[data-do=swap]')
        click('[data-do=choose]:not(:disabled)')
      } else if (i === 1) {
        if ($('[data-do=swap]')) throw Error('second change offered')
        click('[data-do=next]')
      } else {
        click('[data-do=replay]')
        click('[data-do=exit]')
      }
    }
    click('nav [data-act=career]')
    if (!$('.tree')) throw Error('Turnuva ağacı')
    click('[data-act=tournament]')
    click('[data-do=launch]')
    stage.draw = () => {}
    until('.action.dodge:enabled')
    click('.action.dodge')
    if (!$('.action.dodge.active')) throw Error('Kaçış kontrolü')
    until('[data-do=career]')
    click('[data-do=career]')
    if (!$('.tree')) throw Error('Turnuvaya dönülmedi')
    click('.career-tabs [data-id="1"]')
    click('[data-act=claim][data-id="0"]')
    if (!$('[data-act=claim][data-id="0"]:disabled')) throw Error('Günlük ödül')
    click('.career-tabs [data-id="3"]')
    if (document.querySelectorAll('.history').length !== 4) throw Error('Geçmiş')
    click('dialog [data-act=close]')
    click('nav [data-act=arena]')
    click('dialog [data-act=world][data-id="5"]')
    click('dialog [data-act=play]')
    if (!$('#weather') || $('.clock small').textContent !== 'Mekanik') throw Error('Özel arena')
    click('[data-do=exit]')
    stage.draw = draw
    points = progress().points
    window.requestAnimationFrame = oldRAF
    return { rounds, points }
  })
  assert.deepEqual(result.rounds, ['TOPRAK', 'CAM', 'BUZ'])
  assert.equal(await read('bot'), 1)
  assert.equal(await read('difficulty'), 3)
  assert.equal((await read('progress')).points, result.points)
  await act('wallet')
  await act('select-level', 0)
  await act('level')
  assert.equal((await read('progress')).points, result.points - 50)
  await p.reload()
  await p.waitForSelector('.part')
  assert.deepEqual((await read('project')).colors, [7, 6, 0, 0, 0])
  assert.equal((await read('project')).loadout.attack, 1)
  assert.equal(await p.locator('#name').textContent(), 'Turkuaz')
  assert.equal((await read('progress')).rounds, 4)
  assert.equal((await read('progress')).levels['0-0'], 2)
  assert.equal(await p.locator('#stats strong').first().textContent(), '82')
  assert.equal(await p.locator('#funds').textContent(), result.points - 50 + ' GP')
  assert.deepEqual(errors, [])
  console.log(
    'Turnuva, tekrar, görevler, özel arena, rota seçimi, hareket özeti, serbest kamera, yetenek enerjisi, kalkan, boya, kayıt, bot seçimi, üç maç, duraklatma, parça değişimi, ödüller, tekrar oynama ve kalıcı yükseltme başarılı.',
  )
} finally {
  await browser.close()
}
