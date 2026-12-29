import test from 'node:test'
import assert from 'node:assert/strict'
import { newDuel, spinRate } from '../src/duel.js'
import { bots, presets } from '../src/rules.js'
import { speedFactor, track, steering, zone } from '../src/motion.js'

const dt = 1 / 120
const duel = () => newDuel(presets[0].ids, bots[0].ids, 0)
function run(n, tick) {
  for (let i = 0; i < n; i++) tick(i)
}

test('Yalnız kalıp merkeze yerleşme, alanın paylaşılması, üst sınır ve kademeli kayıp', () => {
  const { a, b, events } = duel()
  const base = spinRate(a)
  Object.assign(a, { x: 0.05, z: 0, vx: 6 })
  run(160, () => track(a, b, dt, events))
  assert.equal(a.capture, 0)
  a.vx = 0
  run(101, () => track(a, b, dt, events))
  assert.equal(a.stationed, false)
  assert.equal(a.centerBoost, 0)
  track(a, b, dt, events)
  assert.equal(a.stationed, true)
  assert.ok(Math.abs(spinRate(a) / base - 1.15) < 0.0001)
  run(300, () => track(a, b, dt, events))
  assert.equal(a.centerBoost, 0.3)
  assert.equal(events.filter((e) => e.kind === 'claim').length, 1)
  b.x = 1
  b.z = 0
  run(150, () => {
    track(a, b, dt, events)
    track(b, a, dt, events)
  })
  assert.equal(a.stationed, false)
  assert.equal(b.capture, 0)
  assert.ok(a.centerBoost > 0 && a.centerBoost < 0.3)
  a.x = -4
  run(240, () => {
    track(a, b, dt, events)
    track(b, a, dt, events)
  })
  assert.equal(a.centerBoost, 0)
  assert.equal(b.stationed, true)
})
test('İki yönde de doğru açı ölçümü, turla devir kazanma ve Sapan süresi', () => {
  for (const direction of [-1, 1]) {
    const { a, b, events } = duel()
    run(961, (i) => {
      const alpha = 2.6 + (direction * i * Math.PI) / 240
      a.x = 3.9 * Math.cos(alpha)
      a.z = 3.9 * Math.sin(alpha)
      track(a, b, dt, events)
      if (i === 480) {
        assert.equal(a.laps, 1)
        assert.ok(Math.abs(speedFactor(a) - 1.2) < 1e-6)
        assert.equal(a.sling, 4)
      }
    })
    assert.equal(a.laps, 2)
    assert.ok(Math.abs(speedFactor(a) - 1.4) < 1e-6)
    assert.equal(a.winding, direction)
    a.x = 1
    a.z = 0
    run(481, () => track(a, b, dt, events))
    assert.equal(a.sling, 0)
    assert.equal(a.orbitBoost, 0)
  }
})
test('İleri geri çizilen kısa yaylar ve merkezde dönme tam tur kazandırmaz', () => {
  const { a, b, events } = duel()
  run(2400, (i) => {
    const angle = Math.sin(i / 50) * 1.6,
      r = i < 1200 ? 3.6 : 1
    a.x = r * Math.cos(angle)
    a.z = r * Math.sin(angle)
    track(a, b, dt, events)
  })
  assert.equal(a.laps, 0)
  assert.equal(a.sling, 0)
})
test('Elle veya rota ile sert dönüş frenler. Darbeyle savrulmak fren sayılmaz', () => {
  for (const manual of [true, false]) {
    const { a, b, events } = duel()
    a.x = 3.8
    a.z = 0
    a.vz = 7
    a.vx = 0
    a.sling = 3
    a.orbitBoost = 0.24
    const turn = (dir) =>
      steering(a, b, manual ? { x: 0, z: dir } : { mode: dir === 1 ? 'right' : 'left' }, 2, 1, dt, events)
    turn(1)
    turn(-1)
    assert.equal(a.brakes, 1)
    assert.equal(a.sling, 0)
    assert.equal(a.orbitBoost, 0)
    assert.ok(a.vz < 4)
    assert.equal(speedFactor(a), 0.75)
    run(145, () => track(a, b, dt, events))
    assert.equal(speedFactor(a), 1)
    a.vz = -7
    a.grace = 0.4
    turn(1)
    assert.equal(a.brakes, 1)
  }
})
test('Sapan süresi içinde ilk darbe güçlenir ve hak harcanır', () => {
  const hit = (sling) => {
    const d = duel()
    d.launch()
    Object.assign(d.a, { x: -0.84, z: 0, vx: 5, vz: 0, sling })
    Object.assign(d.b, { x: 0.84, z: 0, vx: -5, vz: 0 })
    d.step(dt)
    return d
  }
  const normal = hit(0),
    boosted = hit(zone.lapWindow)
  assert.ok(Math.abs(boosted.b.loss / normal.b.loss - 1.25) < 1e-5)
  assert.ok(boosted.b.vx > normal.b.vx)
  assert.equal(boosted.a.sling, 0)
  assert.equal(boosted.a.launches, 1)
  assert.equal(boosted.events.at(-1).sling, true)
})
test('Merkezden çıkıp tur tamamlama ve ardından yetenekle vurma', () => {
  const d = newDuel(presets[0].ids, bots[1].ids, 0, 32, {}, [undefined, bots[1].loadout])
  d.launch()
  run(400, () => d.step(dt, { mode: 'center' }))
  assert.ok(d.a.centerTime > 1)
  assert.ok(d.a.rpm > 400)
  for (let i = 0; i < 560 && !d.a.sling; i++) d.step(dt, { mode: 'right' })
  assert.equal(d.a.laps, 1)
  assert.ok(d.use('attack'))
  run(150, () => d.step(dt, { mode: 'right' }))
  assert.equal(d.a.launches, 1)
})

test('Aynı rakip, zemin ve başlangıçta yalnızca rota seçimi sonucu değiştirebilir', () => {
  const attempt = (mode) => {
    const d = newDuel(presets[0].ids, bots[0].ids, 1)
    d.launch()
    for (let i = 0; i < 10802 && !d.result; i++) d.step(dt, { mode })
    assert.equal(d.a.casts, 0)
    return [d.result.winner, d.time, d.hits]
  }
  const hold = attempt('center')
  assert.deepEqual(hold, attempt('center'))
  assert.notEqual(hold[0], attempt('right')[0])
})
test('Bot hücumundan önce savunma için zaman bırakır', () => {
  const d = duel()
  let warning
  d.launch()
  for (let i = 0; i < 10802 && !d.result; i++) {
    d.step(dt, { mode: 'right' })
    for (const ev of d.events) {
      if (ev.kind === 'warning') warning = { at: d.time, id: ev.move.id }
      if (warning && ev.kind === 'ability' && ev.s === d.b) {
        assert.equal(ev.move.id, warning.id)
        assert.ok(d.time - warning.at >= 0.72 && d.time - warning.at < 0.72 + dt + 0.0001)
        return
      }
    }
    d.events.length = 0
  }
  assert.fail('Botun önceden haber verdiği bir hücum bekleniyordu')
})
