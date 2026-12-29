import assert from 'node:assert/strict'
import test from 'node:test'
import { canCast, newDuel, stunDuration } from '../src/duel.js'
import { presets } from '../src/rules.js'

const dt = 1 / 120
function start() {
  const d = newDuel(presets[0].ids, presets[1].ids, 0)
  d.launch()
  d.a.charge = d.b.charge = 100
  return d
}
function apart(d) {
  Object.assign(d.a, { x: -2, z: 0, vx: 0, vz: 0 })
  Object.assign(d.b, { x: 2, z: 0, vx: 0, vz: 0 })
  d.step(dt)
}
function hit(d) {
  Object.assign(d.a, { x: -0.84, z: 0, vx: 6, vz: 0 })
  Object.assign(d.b, { x: 0.84, z: 0, vx: -6, vz: 0 })
  d.step(dt)
  return d.events.at(-1)
}
// The bot can raise a shield or attack on a deterministic tick via its regular intent queue.
function scenario(ticks, botDefends, shield = true) {
  const d = start()
  if (shield) {
    if (botDefends) d.b.intent = { slot: 'defense', at: 0 }
    else assert.ok(d.use('defense'))
  }
  for (let tick = 1; tick < ticks; tick++) apart(d)
  if (botDefends) assert.ok(d.use('attack'))
  else d.b.intent = { slot: 'attack', at: d.time }
  const event = hit(d)
  return { d, event, defender: botDefends ? d.b : d.a, attacker: botDefends ? d.a : d.b }
}

test('İlk 0,3 saniyenin son adımı sersemletir, sonraki adım yalnızca hasar yansıtır ve beklemeyi bitirir', () => {
  for (const bot of [false, true]) {
    for (const ticks of [35, 36, 37, 120, 239]) {
      const { attacker, defender, event } = scenario(ticks, bot)
      const base = scenario(ticks, bot, false)
      assert.equal(event.shield, defender)
      assert.equal(attacker.stun, ticks <= 36 ? stunDuration : 0)
      assert.equal(event.parried, ticks <= 36 ? attacker : null)
      const reflected = base.defender.loss * 0.65
      assert.ok(Math.abs(event.reflected - reflected) < 1e-8)
      assert.ok(Math.abs(defender.loss - base.defender.loss * 0.35) < 1e-8)
      assert.ok(Math.abs(attacker.energy - (base.attacker.energy - reflected)) < 1e-8)
      assert.equal(attacker.cooldown, base.attacker.cooldown)
      assert.ok(attacker.cooldown > 0)
      assert.equal(defender.active, null)
      for (const slot of ['attack', 'defense', 'special']) assert.ok(canCast(defender, slot))
    }
  }
})

test('Kalkan bittiğinde ve iki taraf da savunurken hasar yansımaz', () => {
  const { event, attacker } = scenario(240, false)
  assert.equal(event.shield, null)
  assert.equal(event.reflected, 0)
  assert.equal(attacker.stun, 0)
  const d = start()
  d.use('defense')
  d.b.intent = { slot: 'defense', at: 0 }
  const clash = hit(d)
  assert.equal(clash.reflected, 0)
  assert.equal(clash.parried, null)
  assert.ok(d.a.cooldown > 0 && d.b.cooldown > 0)
})

test('Başarılı Kalkan yetenekleri açar, enerji bedelini kaldırmaz ve aynı temas iki darbe sayılmaz', () => {
  const d = start()
  d.a.charge = 20
  assert.ok(d.use('defense'))
  const first = hit(d)
  assert.equal(first.parried, d.b)
  assert.equal(d.a.charge, 20)
  assert.equal(d.use('special'), false)
  assert.ok(d.use('attack'))
  assert.equal(d.a.charge, 0)
  hit(d)
  assert.equal(d.hits, 1)
  assert.equal(d.a.charge, 0)
  apart(d)
  hit(d)
  assert.equal(d.hits, 2)
  assert.equal(d.a.charge, 20)
  assert.equal(d.events.at(-1).reflected, 0)
})

test('Önceki çarpışmadan hemen sonra açılan Kalkan ayrı bir saldırıyı yakalar', () => {
  const d = start()
  hit(d)
  apart(d)
  assert.ok(d.use('defense'))
  const ev = hit(d)
  assert.equal(d.hits, 2)
  assert.equal(ev.parried, d.b)
  assert.ok(ev.reflected > 0)
})
