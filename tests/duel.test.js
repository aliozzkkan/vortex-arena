import test from 'node:test'
import assert from 'node:assert/strict'
import { build, presets, choices } from '../src/rules.js'
import { newDuel, spinRate } from '../src/duel.js'
const [a, b] = presets
test('Puan bütçesi ve 24.010 tasarım', () => {
  const count = choices.reduce((n, row) => n * row.length, 1)
  assert.equal(count, 24010)
  for (let i = 0; i < count; i++) {
    let v = i
    const ids = choices.map((row) => {
      const j = v % row.length
      v = Math.floor(v / row.length)
      return j
    })
    const { scores, fits } = build(ids)
    assert.equal(
      scores.reduce((x, y) => x + y),
      250,
    )
    assert.ok([...scores, ...fits].every((v) => v >= 0 && v <= 100))
  }
  assert.deepEqual(build(a.ids).fits, [73.7, 43.7, 43.2])
  assert.deepEqual(build(b.ids).fits, [44.4, 73.4, 50.6])
})
test('Fırlatılmadıkça bekler. İlk darbe her iki tarafa 20 yetenek enerjisi verir', () => {
  const d = newDuel(a.ids, b.ids, 0)
  d.step(0.5)
  assert.equal(d.time, 0)
  assert.equal(d.use(), false)
  d.launch()
  assert.equal(d.use('attack'), false)
  assert.equal(d.use('defense'), false)
  for (let i = 0; i < 240 && !d.hits; i++) d.step(1 / 120)
  assert.equal(d.hits, 1)
  assert.equal(d.a.charge, 20)
  assert.equal(d.b.charge, 20)
  const energy = d.a.energy
  assert.equal(d.use(), false)
  assert.ok(d.use('defense'))
  assert.equal(d.a.energy, energy)
  assert.equal(d.a.charge, 0)
  assert.equal(d.b.charge, 20)
})
test('Özel hamle için yeterli enerji ve bekleme süresi gerekir, tekrar kullanılabilir', () => {
  const d = newDuel(a.ids, b.ids, 1, 6)
  d.launch()
  d.a.charge = 59
  assert.equal(d.use(), false)
  d.a.charge = 60
  assert.ok(d.use())
  assert.equal(d.a.charge, 0)
  assert.equal(d.a.energy, 100)
  d.a.charge = 100
  assert.equal(d.use('attack'), false)
  assert.equal(d.use('defense'), false)
  for (let i = 0; i < 361; i++) d.step(1 / 120)
  assert.equal(d.a.charge, 100)
  assert.ok(d.use())
  assert.equal(d.a.charge, 40)
  assert.equal(d.a.casts, 2)
})
test('Üç zeminde süre, çarpışma ve sonucun sabit kalması', () => {
  const outcomes = new Set()
  for (let id = 0; id < 3; id++)
    for (let seed = 1; seed < 11; seed++) {
      const d = newDuel(a.ids, b.ids, id, seed)
      d.launch()
      for (let i = 0; i < 10802 && !d.result; i++) d.step(1 / 120)
      assert.ok(d.result)
      assert.ok(d.hits > 0)
      assert.ok(d.time < 90.01)
      const snapshot = JSON.stringify(d)
      d.step(0.1)
      assert.equal(JSON.stringify(d), snapshot)
      outcomes.add(d.result.winner)
    }
  assert.ok(outcomes.has(-1) && outcomes.has(1))
})
test('Çift eleme ve süre dolması', () => {
  let d = newDuel(a.ids, b.ids, 0)
  d.launch()
  d.a.energy = d.b.energy = 0
  d.step(1 / 120)
  assert.equal(d.result.winner, 0)
  d = newDuel(a.ids, b.ids, 0)
  d.launch()
  d.time = 89.999
  d.b.energy = 75
  d.step(1 / 120)
  assert.equal(d.result.reason, 'Süre doldu')
  assert.equal(d.result.winner, 1)
})

test('Özel halka etkileri ve dönüş hızı', () => {
  const strike = (ring, active) => {
    const d = newDuel([ring, ...a.ids.slice(1)], b.ids, 1)
    d.launch()
    if (active) {
      d.a.charge = 60
      assert.ok(d.use())
    }
    d.a.x = -0.84
    d.b.x = 0.84
    d.a.z = d.b.z = d.a.vz = d.b.vz = 0
    d.a.vx = 5
    d.b.vx = -5
    d.step(1 / 120)
    assert.equal(d.hits, 1)
    const ev = d.events.at(-1)
    assert.equal(ev.special, active)
    assert.equal(ev.ground, 1)
    assert.ok(ev.intensity > 0 && ev.intensity <= 1)
    return d
  }
  const boost = strike(3, true),
    normal = strike(3, false)
  assert.ok(boost.b.loss > normal.b.loss * 1.8)
  assert.ok(boost.b.vx > normal.b.vx)
  const slow = strike(4, true)
  assert.equal(slow.b.slow, 2.5)
  assert.ok(spinRate(slow.b) < spinRate({ ...slow.b, slow: 0 }) * 0.6)
  for (let i = 0; i < 301; i++) slow.step(1 / 120)
  assert.equal(slow.b.slow, 0)
  const d = newDuel(a.ids, b.ids, 0)
  assert.equal(spinRate(d.a), 1.85 * (19 + d.a.speed * 0.13))
})
