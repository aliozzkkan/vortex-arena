import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { chromium } from 'playwright-core'

const executablePath = process.env.BROWSER || '/usr/bin/chromium'
const skip = !existsSync(executablePath) && 'Chromium bulunamadı'

test('Darbe konumu, ses sınırları, sessiz mod ve parçaların yere düşme sesi', { skip }, async (t) => {
  const browser = await chromium.launch({ executablePath })
  t.after(() => browser.close())
  const page = await browser.newPage()
  const source = await readFile(new URL('../src/audio.js', import.meta.url), 'utf8')
  const result = await page.evaluate(async (code) => {
    // Render real Web Audio graphs to sample buffers without opening a sound device.
    async function render(play, seconds = 1) {
      const ctx = new OfflineAudioContext(2, 48000 * seconds, 48000)
      ctx.resume = async () => {}
      window.AudioContext = function () {
        return ctx
      }
      const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))
      const audio = await import(url)
      URL.revokeObjectURL(url)
      play(audio)
      const buffer = await ctx.startRendering()
      return [buffer.getChannelData(0), buffer.getChannelData(1)]
    }
    const peak = (samples) => samples.reduce((m, x) => Math.max(m, Math.abs(x)), 0)
    const hit = { kind: 'hit', ground: 1, x: -5, intensity: 1 }
    const stereo = await render((a) => a.impact({ ...hit, blocked: true, parried: true }))
    const rings = []
    for (let ability = 0; ability < 10; ability++) {
      const mix = await render((a) => {
        const player = { x: -3, vx: 7, vz: 3, spin: 3, rpm: 440, wind: 0.2 }
        const rival = { ...player, x: 3, lift: 0.21, wind: 0 }
        a.updateSpin([player, rival], ability % 3, (p) => p.x)
        a.impact({
          ...hit,
          ground: ability % 3,
          special: true,
          boosted: true,
          ability,
          blocked: ability === 2,
        })
        a.sound('combo')
        a.impact({ ...hit, x: 4, kind: 'wall' })
      })
      rings.push(...mix.map(peak))
    }
    const [debris] = await render((a) => a.sound('shatter'))
    const [slow] = await render((a) => a.sound('shatter', 1, 0.5), 2)
    const muted = await render((a) => {
      a.toggleSound()
      a.sound('attack')
      a.impact(hit)
    })
    return {
      stereo: stereo.map(peak),
      rings,
      debris: [peak(debris.slice(0, 24000)), peak(debris.slice(24000))],
      slow: [peak(slow.slice(0, 62000)), peak(slow.slice(62000))],
      muted: muted.map(peak),
    }
  }, source)
  assert.ok(result.stereo[0] > result.stereo[1] * 1.5)
  assert.ok(result.rings.every((value) => value > 0.01 && value < 1))
  assert.equal(result.debris[0], 0)
  assert.ok(result.debris[1] > 0.01)
  assert.equal(result.slow[0], 0)
  assert.ok(result.slow[1] > 0.01)
  assert.deepEqual(result.muted, [0, 0])
})
