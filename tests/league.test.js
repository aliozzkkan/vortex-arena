import test from 'node:test'
import assert from 'node:assert/strict'
import { newDuel, launchRPM, spinRate } from '../src/duel.js'
import { bots, presets, opponentFor, build, centerRecovery } from '../src/rules.js'
import { botLevel, tacticalRoute, interceptAngle } from '../src/strategy.js'
const dt = 1 / 120
function duel(level = 1, ground = 0, ring = 0) {
  const d = newDuel([ring, ...presets[0].ids.slice(1)], bots[0].ids, ground, 1, {}, [], level)
  d.launch()
  return d
}
test('Fırlatma öncesi iki devir göstergesi de gerçek dönme hızını gösterir', () => {
  for (const ground of [0, 1, 2])
    for (const id of bots.keys()) {
      const enemy = opponentFor(id, ground, bots[id].color)
      const d = newDuel(presets[0].ids, enemy.ids, ground)
      assert.notEqual(enemy.colors[0], bots[id].color)
      assert.equal(d.b.rpm, launchRPM(build(enemy.ids).speed))
      for (const p of [d.a, d.b]) assert.equal(p.rpm, Math.round((spinRate(p) * 30) / Math.PI))
    }
})
test('Merkezde gerçek devir, dönüş enerjisi ve yetenek enerjisi artar. Çekişmeli alan dolumu durdurur', () => {
  const d = duel()
  Object.assign(d.a, { x: 0, z: 0, vx: 0, vz: 0, energy: 50 })
  let first
  for (let tick = 0; tick < 12 * 120; tick++) {
    Object.assign(d.b, { x: 0, z: 4, vx: 0, vz: 0 })
    d.step(dt, { mode: 'center' })
    if (tick === 100) assert.equal(d.a.charge, 0)
    if (tick === 101) {
      assert.equal(d.a.charge, 5)
      first = { ...d.a }
    }
  }
  assert.equal(d.a.flow, 'center')
  assert.equal(d.a.charge, 60)
  assert.ok(d.a.rpm > first.rpm)
  assert.ok(Math.abs(d.a.energy - first.energy - centerRecovery * (1440 - 102) * dt) < 1e-7)
  Object.assign(d.a, { x: -1, z: 0, vx: 0, vz: 0 })
  Object.assign(d.b, { x: 1, z: 0, vx: 0, vz: 0 })
  const before = d.a.energy
  d.step(dt, { mode: 'center' })
  assert.equal(d.a.flow, null)
  assert.equal(d.a.capture, 0)
  assert.ok(d.a.energy < before)
  assert.equal(d.a.charge, 60)
})
test('İki yönde de aynı tur üst sınırı ve kesintisiz turda sıfır sürtünme kaybı', () => {
  for (const mode of ['left', 'right'])
    for (const ground of [0, 1, 2]) {
      const d = duel(1, ground)
      Object.assign(d.a, { x: 3.85, z: 0, vx: 0, vz: mode === 'left' ? -7 : 7, energy: 50 })
      let first,
        previous = 0
      for (let tick = 0; tick < 1440; tick++) {
        Object.assign(d.b, { x: 0, z: 0, vx: 0, vz: 0, charge: 0 })
        d.step(dt, { mode })
        if (!tick) first = { ...d.a }
        else assert.equal(d.a.flow, 'orbit')
        assert.ok(d.a.rpm >= previous)
        previous = d.a.rpm
      }
      assert.ok(d.a.laps >= 2)
      assert.equal(d.a.orbitBoost, 0.4)
      assert.ok(d.a.rpm >= first.rpm * 1.39)
      assert.equal(first.energy, d.a.energy)
      assert.equal(d.a.charge, 0)
    }
})
function strike(ring, { shield = false, center = false, cast = true } = {}) {
  const d = duel(1, 0, ring)
  d.a.charge = 60
  d.a.energy = 65
  if (cast) assert.ok(d.use())
  else if (ring === 7) Object.assign(d.a, { chasing: true, buff: 1 }) // Match approach velocity when comparing damage.
  Object.assign(d.a, { x: -0.84, z: center ? 0 : 3, vx: 5, vz: 0 })
  Object.assign(d.b, { x: 0.84, z: center ? 0 : 3, vx: -5, vz: 0, lap: 0.5, winding: 1, orbitBoost: 0.1 })
  if (shield) Object.assign(d.b, { active: 'shield', buff: 1.9, parryReady: true })
  d.step(dt)
  return d
}
test('Darbe turu bozar. Kasırga 1,8 sn bonusu önler. Kalkan iki etkiyi de engeller', () => {
  const hit = strike(0, { cast: false })
  assert.equal(hit.b.orbitBoost, 0)
  assert.equal(hit.b.lap, 0)
  assert.equal(hit.b.disrupted, 0)
  const cyclone = strike(5)
  assert.ok(cyclone.b.disrupted > 1.78)
  assert.equal(cyclone.b.orbitBoost, 0)
  for (let tick = 0; tick < 216; tick++) cyclone.step(dt)
  assert.equal(cyclone.b.disrupted, 0)
  const guarded = strike(5, { shield: true })
  assert.ok(guarded.b.lap > 0.49)
  assert.equal(guarded.b.disrupted, 0)
})
test('Sifon isabetle iyileştirir, Koçbaşı merkeze ek hasar verir', () => {
  const d = strike(6)
  const heal = d.events.find((e) => e.kind === 'heal')
  assert.equal(heal.healed, Math.min(6, d.b.loss * 2))
  assert.ok(d.a.energy > 65 - d.a.loss)
  assert.ok(!strike(6, { shield: true }).events.some((e) => e.kind === 'heal'))
  for (const center of [true, false]) {
    const ratio = strike(7, { center }).b.loss / strike(7, { center, cast: false }).b.loss
    assert.ok(Math.abs(ratio - (center ? 2.4 : 1.5)) < 1e-6)
  }
})
test('Otomatik seviye üç galibiyette bir artar ve 5’te durur. Sabit seviye korunur. Botlar eşit puanlarla başlar', () => {
  assert.deepEqual(
    [0, 2, 3, 6, 9, 12, 50].map((w) => botLevel(w)),
    [1, 1, 2, 3, 4, 5, 5],
  )
  assert.equal(botLevel(28, 2), 2)
  assert.deepEqual(duel(1).b.scores, duel(5).b.scores)
})
test('Botlar seviyesine göre merkezi kapar, tur yönünü keser, savunmadan uzaklaşır ve sersemlemeyi değerlendirir', () => {
  const route = (level, player, enemy = {}) => {
    const { a, b } = duel(level)
    Object.assign(a, { x: 3.8, z: 0 }, player)
    Object.assign(b, { x: 1, z: 0 }, enemy)
    return tacticalRoute(a, b, 1)
  }
  assert.equal(route(1, {}), null)
  assert.equal(route(2, {}), 'center')
  const orbit = { lap: 0.4, flow: 'orbit' }
  assert.equal(route(3, orbit, { charge: 60 }), 'intercept')
  assert.equal(route(3, orbit, { energy: 65, capture: 1, stationed: true }), 'center')
  for (const vz of [-7, 7])
    assert.equal(Math.sign(interceptAngle({ x: 0, z: 0 }, { x: 3.85, z: 0, vx: 0, vz }, 3.85)), Math.sign(vz))
  assert.equal(route(4, { active: 'shield' }), 'evade')
  assert.equal(route(5, { stun: 0.8, x: 5.6 }), 'cut')
})
test('Usta bot görünür hücuma gecikmeli tepki verir ve kendi kalkan bedelini öder', () => {
  const d = duel(5)
  d.b.charge = d.a.charge = 20
  Object.assign(d.a, { x: -3.2, z: 0 })
  Object.assign(d.b, { x: 3.2, z: 0, vx: 0, vz: 0 })
  assert.ok(d.use('attack'))
  for (let i = 0; i < 19; i++) d.step(dt)
  assert.equal(d.b.charge, 20)
  for (let i = 0; i < 8; i++) d.step(dt)
  assert.equal(d.b.active, 'shield')
  assert.equal(d.b.charge, 0)
  assert.equal(d.hits, 0)
})
test('Yüksek seviyeli bot erken açılan kalkanı görünce hamlesini iptal eder. Geç kalkan saldırıyı yakalayabilir', () => {
  for (const delay of [0.05, 0.7]) {
    const d = duel(4)
    d.a.charge = d.b.charge = 20
    assert.ok(d.use('defense'))
    d.b.intent = { slot: 'attack', at: delay }
    for (let i = 0; i < 90; i++) {
      Object.assign(d.a, { x: -4, z: 0, vx: 0, vz: 0 })
      Object.assign(d.b, { x: 4, z: 0, vx: 0, vz: 0 })
      d.step(dt)
    }
    assert.equal(d.b.intent, null)
    assert.equal(d.b.casts, delay < 0.26 ? 1 : 0)
  }
})

test('Tur kesen bot Sapan vuruşuna yaklaşma hızına göre savunmayla karşılık verir', () => {
  for (const vx of [-5, 5]) {
    const d = duel(3)
    d.time = 7
    Object.assign(d.a, { x: -1.9, z: 0, vx, vz: 0, sling: 3 })
    Object.assign(d.b, { x: 1.9, z: 0, vx: 0, vz: 0, charge: 20 })
    d.step(dt)
    assert.equal(d.b.active, vx > 0 ? 'shield' : null)
    assert.equal(d.b.charge, vx > 0 ? 0 : 20)
  }
})

test('Üçüncü seviye botlar en hızlı hazır modelin sağ turunu toprakta kesebilir', () => {
  const top = presets[6]
  for (const bot of bots) {
    const d = newDuel(top.ids, bot.ids, 0, 35, {}, [top.loadout, bot.loadout], 3)
    d.launch()
    for (let tick = 0; !d.result && !d.hits && tick < 10802; tick++) d.step(dt, { mode: 'right' })
    assert.ok(d.hits > 0, bot.name)
  }
})
