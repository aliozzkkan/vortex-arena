import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { arenaZones } from '../src/zone.js'
import { newDuel, canCast, edge, exposed, R, spinRate, stunDuration } from '../src/duel.js'
import { bots, presets } from '../src/rules.js'

const dt = 1 / 120
function launch(ground = 0, defense = 0) {
  const d = newDuel(presets[0].ids, bots[0].ids, ground, 1, {}, [{ defense }])
  d.launch()
  return d
}
function collide(d, x, vx = 5, incoming = 5) {
  Object.assign(d.a, { x: x - 1.68, z: 0, vx, vz: 0 })
  Object.assign(d.b, { x, z: 0, vx: -incoming, vz: 0 })
  d.step(dt)
}
function defend(choice = 0, x = 5.7) {
  const d = launch(0, choice)
  d.a.charge = 100
  assert.ok(d.use('defense'))
  collide(d, x)
  return d
}
function waitApart(d, ticks) {
  for (let i = 0; i < ticks; i++) {
    Object.assign(d.a, { x: -2, z: 0, vx: 0, vz: 0 })
    d.step(dt)
  }
}

test('Üç zeminde de düşük enerjiyle alınan güçlü darbe topacı dışarı atmaz. Duvar hızı ve devri düşürür', () => {
  for (let ground = 0; ground < 3; ground++) {
    const d = launch(ground)
    d.b.energy = 45
    d.a.charge = 60
    assert.ok(d.use('special'))
    d.a.sling = 3
    collide(d, R - 0.3, 14, 0)
    const speed = d.b.vx,
      rpm = d.b.rpm
    assert.ok(speed > 10 && d.b.recoil > 0)
    assert.equal(d.b.stun, 0)
    for (let i = 0; i < 12 && !d.b.wallTimer; i++) d.step(dt)
    assert.ok(d.events.some((e) => e.kind === 'wall' && e.s === d.b))
    assert.ok(d.b.vx < 0 && Math.abs(d.b.vx) < speed / 2)
    assert.ok(d.b.rpm < rpm && spinRate(d.b) < spinRate({ ...d.b, wallDrag: 0 }))
    assert.equal(d.b.out, false)
    assert.equal(d.result, null)
    assert.equal(d.b.charge, 25)
  }
})

test('Kalkan ve Çapa gelen darbeyi durdurur. İlk temas ve ardından duvara çarpma elemez', () => {
  for (const choice of [0, 1]) {
    const d = defend(choice)
    assert.equal(d.events.at(-1).parried, d.b)
    assert.equal(d.b.stun, stunDuration)
    assert.ok(exposed(d.b))
    assert.equal(d.a.stun, 0)
    assert.equal(d.a.parryReady, false)
    assert.equal(canCast(d.b, 'defense'), false)
    assert.equal(canCast(d.a, 'attack'), choice === 0)
    waitApart(d, 45)
    assert.ok(d.events.some((e) => e.kind === 'wall' && e.s === d.b))
    assert.equal(d.result, null)
    assert.ok(d.b.stun > 0 && exposed(d.b))
    assert.ok(canCast(d.a, 'attack'))
    assert.equal(canCast(d.a, 'special'), choice === 0)
    assert.ok(d.use('attack'))
    const n = d.hits
    for (let i = 0; i < 110 && !d.result; i++) d.step(dt)
    assert.equal(d.hits, n + 1)
    assert.deepEqual(d.result, { winner: 1, reason: 'Arena dışı' })
    assert.equal(d.events.at(-1).ejected, d.b)
    assert.ok(d.b.x * d.b.vx + d.b.z * d.b.vz > 0)
  }
})

test('Sersemleme bitince, merkeze yakınken veya yalnızca duvardan sekerken bitirici darbe oluşmaz', () => {
  for (const [ticks, x, vx, incoming] of [
    [180, 5.7, 5, 0],
    [45, edge - 0.3, 5, 0],
    [45, 5.7, -1, 6],
  ]) {
    const d = defend()
    waitApart(d, ticks)
    if (ticks === 180) {
      assert.equal(d.b.stun, 0)
      assert.ok(canCast(d.b, 'attack'))
    }
    collide(d, x, vx, incoming)
    assert.equal(d.hits, 2)
    assert.equal(d.b.out, false)
    assert.equal(d.result, null)
  }
})

test('Kalkanla kaçan rakibe çarpmak sersemletmez. Sersemleyen rakibe yön vererek vurmak yeterlidir', () => {
  const fleeing = launch()
  fleeing.a.charge = 20
  fleeing.use('defense')
  collide(fleeing, edge, 8, -3)
  assert.equal(fleeing.b.stun, 0)
  assert.equal(fleeing.events.at(-1).parried, null)
  const d = defend()
  waitApart(d, 45)
  collide(d, edge + 0.3, 6, 0)
  assert.equal(d.a.casts, 1)
  assert.equal(d.b.out, true)
  assert.equal(d.result.winner, 1)
})

test('Botun savunması aynı kuralla oyuncuyu sersemletir. Yön ve yetenek komutları etkisiz kalır', () => {
  const d = launch()
  d.a.charge = 100
  d.b.charge = 20
  d.b.intent = { slot: 'defense', at: 0 }
  collide(d, -4, 8, 0)
  assert.equal(d.a.stun, stunDuration)
  assert.equal(d.b.stun, 0)
  assert.equal(d.use('defense'), false)
  assert.equal(d.use('attack'), false)
  assert.equal(d.use('special'), false)
  Object.assign(d.a, { x: -5.6, z: 0, vx: 0, vz: 0 })
  Object.assign(d.b, { x: 1, z: 0, vx: 0, vz: 0 })
  for (let i = 0; i < 45; i++) d.step(dt, { mode: 'center' })
  assert.equal(d.a.x, -5.6)
  collide(d, -3.9, 0, 6)
  assert.deepEqual(d.result, { winner: -1, reason: 'Arena dışı' })
})

test('Maçta normal duvar sekmesinden sonra uyarıya karşı E ve kenarda Q ile bitirilebilir', () => {
  const bot = bots[1]
  const d = newDuel(presets[0].ids, bot.ids, 0, 24, {}, [undefined, bot.loadout])
  d.launch()
  let warning = 0,
    opening = 0,
    guard = false,
    follow = false,
    wall = false
  for (let i = 0; i < 1200 && !d.result; i++) {
    if (d.b.intent && !warning) warning = d.time
    if (warning && !guard && d.time - warning >= 0.7) guard = d.use('defense')
    if (exposed(d.b) && !opening) opening = d.time
    if (opening && !follow && d.time - opening >= 0.32) follow = d.use('attack')
    d.step(dt)
    if (!guard && d.events.some((e) => e.kind === 'wall' && e.s === d.b)) wall = true
    d.events.length = 0
  }
  assert.ok(wall && guard && follow)
  assert.deepEqual(d.result, { winner: 1, reason: 'Arena dışı' })
})

test('Kırmızı şerit eleme sınırından başlar ve yalnız sersemleme sürerken görünür', () => {
  const scene = new Scene()
  const draw = arenaZones(scene)
  const d = defend()
  draw(d, 0)
  const band = scene.children.find(
    ({ geometry }) => geometry.parameters?.innerRadius === edge && geometry.parameters.outerRadius >= R,
  )
  assert.ok(band?.visible)
  assert.ok(band.geometry.attributes.position.array.every(Number.isFinite))
  waitApart(d, 180)
  draw(d, stunDuration)
  assert.equal(band.visible, false)
})
