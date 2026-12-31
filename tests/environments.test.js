import test from 'node:test'
import assert from 'node:assert/strict'
import { worlds, fieldAt, metalCount, applyField } from '../src/environments.js'
import { newDuel } from '../src/duel.js'
import { presets } from '../src/rules.js'
import { fieldView } from '../src/fieldView.js'
import { Scene } from 'three'
function top() {
  return { energy: 90, x: 0, z: 0, vx: 0, vz: 0, mass: 1, vertical: 0, lift: 0 }
}
test('Volkan önceden uyarır. Buzul darbelerle merkeze doğru çatlar', () => {
  const p = top()
  p.x = 3.6
  applyField(p, fieldAt(1, 2, 0), 1)
  assert.equal(p.energy, 90)
  applyField(p, fieldAt(1, 3, 0), 1)
  assert.equal(p.energy, 85)
  assert.equal(applyField(p, fieldAt(2, 3, 0), 1), 1)
  assert.ok(applyField(p, fieldAt(2, 3, 24), 1) < 1)
})
test('Manyetik çekim metal sayısına bağlıdır. Fırtınaya karşı Çapa işe yarar', () => {
  const p = top(),
    q = top()
  p.metal = metalCount([0, 0, 4, 2, 4])
  q.metal = metalCount([1, 5, 2, 1, 1])
  for (const v of [p, q]) applyField(v, fieldAt(3, 1, 0), 1)
  assert.ok(p.vx > q.vx)
  applyField(p, fieldAt(3, 5, 0), 1)
  assert.equal(p.vx, 0)
  p.active = 'anchor'
  applyField(p, fieldAt(4, 1, 0), 1)
  assert.equal(p.vx, 0)
  p.active = null
  applyField(p, fieldAt(4, 1, 0), 1)
  assert.ok(p.vx > 0)
})
test('Mekanik tamponlar sektirir. Şerit hız verir. Ay’da sıçrama yere iner', () => {
  const p = top(),
    f = fieldAt(5, 0, 0)
  p.x = 4
  p.vx = -5
  applyField(p, f, 0.05)
  assert.ok(p.vx > 0)
  p.x = 0
  p.z = 4.35
  applyField(p, f, 0.05)
  assert.equal(p.boost, 1.3)
  p.vertical = 3
  applyField(p, fieldAt(6, 0, 0), 0.1)
  assert.ok(p.lift > 0)
  for (let i = 0; i < 14; i++) applyField(p, fieldAt(6, 0, 0), 0.1)
  assert.equal(p.lift, 0)
})
test('Altı özel arena gerçek maç boyunca sonlu ve tekrarlanabilir, görselle aynı anda güncellenir', () => {
  const view = fieldView(new Scene())
  for (const [world, data] of worlds.entries()) {
    if (!world) continue
    const d = newDuel(presets[0].ids, presets[1].ids, data.ground, 14, {}, [], 4, { world })
    d.launch()
    for (let j = 0; j < 10802 && !d.result; j++) {
      d.step(1 / 120)
      if (j % 60 === 0) {
        view(d.field, d.time)
        assert.equal(d.field.id, world)
        for (const p of [d.a, d.b])
          assert.ok([p.energy, p.x, p.z, p.vx, p.vz, p.rpm, p.lift].every(Number.isFinite))
      }
      d.events.length = 0
    }
    assert.ok(d.result)
  }
})
