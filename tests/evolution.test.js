import test from 'node:test'
import assert from 'node:assert/strict'
import { newDuel } from '../src/duel.js'
import { learn, adapt } from '../src/strategy.js'
import { presets } from '../src/rules.js'

function start() {
  const d = newDuel(presets[0].ids, presets[1].ids, 1, 5, {}, [], 1, { pvp: true })
  d.launch()
  for (const p of [d.a, d.b]) Object.assign(p, { charge: 100, x: -4 * p.sign, z: 0, vx: 0, vz: 0 })
  return d
}
function contact(d) {
  Object.assign(d.a, { x: -0.83, z: 0, vx: 7, vz: 0 })
  Object.assign(d.b, { x: 0.83, z: 0, vx: -7, vz: 0 })
  d.step(1 / 120)
}
function tick(d, n) {
  for (let i = 0; i < n; i++) d.step(1 / 120, { x: 0, z: 0 }, { x: 0, z: 0 })
}
test('Kırıcı hazırlanırken iptal olabilir, hazırsa savunmayı deler', () => {
  let d = start()
  d.use('breaker')
  contact(d)
  assert.equal(d.a.wind, 0)
  assert.equal(d.a.active, null)
  d = start()
  d.use('breaker')
  tick(d, 120)
  assert.equal(d.a.chasing, true)
  d.useRival('defense')
  contact(d)
  assert.equal(d.a.barriers, 1)
  assert.equal(d.a.stun, 0)
})
test('İlk 200 ms içinde kaçınmak devir kazandırır', () => {
  for (const n of [12, 28]) {
    const d = start()
    d.use('dodge')
    tick(d, n)
    contact(d)
    assert.equal(d.a.haste > 0, n === 12)
    assert.equal(d.hits, 0)
    assert.equal(d.a.evades, 1)
  }
})
test('Kalkanı okuyan bot, aldatma ve kombolar', () => {
  const d = start()
  d.use('feint')
  tick(d, 37)
  assert.ok(d.a.vx < 0)
  tick(d, 66)
  d.a.sling = 2
  d.use('attack')
  assert.equal(d.a.combo, 'Girdap')
  contact(d)
  assert.equal(d.a.combos, 1)
  d.a.habits.shield = d.a.habits.casts
  const history = learn({}, d)
  assert.equal(adapt(presets[0], history, 1).style, null)
  assert.equal(adapt(presets[0], history, 4).style, 'shield')
})
