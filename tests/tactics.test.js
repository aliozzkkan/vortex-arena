import test from 'node:test'
import assert from 'node:assert/strict'
import { newDuel } from '../src/duel.js'
import { presets, bots } from '../src/rules.js'
const [a, b] = presets
function contact(slot, choice = 0) {
  const d = newDuel(a.ids, b.ids, 0, 1, {}, [{ attack: choice, defense: choice }])
  d.launch()
  d.a.charge = 40
  if (slot) assert.ok(d.use(slot))
  Object.assign(d.a, { x: -0.84, z: 0, vx: 5, vz: 0 })
  Object.assign(d.b, { x: 0.84, z: 0, vx: -5, vz: 0 })
  d.step(1 / 120)
  assert.equal(d.hits, 1)
  return d
}
test('Dönüş enerjisi daha yavaş tükenirken çarpışma ve duvar yetenek enerjisini tam verir', () => {
  const d = newDuel(a.ids, b.ids, 0)
  d.launch()
  d.step(1 / 120)
  const wear = 100 - d.a.energy
  assert.ok(wear > 0.006 && wear < 0.007)
  Object.assign(d.a, { x: 5.999, z: 0, vx: 5, vz: 0 })
  d.step(1 / 120)
  assert.ok(Math.abs(100 - d.a.energy - 2 * wear - 1.1 * 0.65) < 1e-8)
  assert.equal(d.a.charge, 5)

  const hit = contact()
  assert.ok(hit.a.loss > 0.9 && hit.a.loss < 1)
  assert.ok(hit.b.loss > 1.4 && hit.b.loss < 1.5)
  assert.equal(hit.events.at(-1).added, 20)
  assert.equal(hit.events.at(-1).rivalAdded, 20)
})

test('Saldırı ve savunma türlerinin farklı etkileri ve enerji maliyeti', () => {
  const basic = contact(),
    rush = contact('attack'),
    shove = contact('attack', 1)
  const block = contact('defense'),
    anchor = contact('defense', 1)
  assert.ok(rush.b.loss > basic.b.loss * 1.6)
  assert.ok(shove.b.vx > rush.b.vx)
  assert.equal(shove.a.charge, 20)
  assert.equal(block.a.charge, 40)
  assert.ok(Math.abs(block.a.loss / basic.a.loss - 0.35) < 0.001)
  assert.ok(Math.abs(anchor.a.vx - 5) < Math.abs(block.a.vx - 5))
  assert.equal(block.a.active, null)
  assert.equal(anchor.a.active, 'anchor')
  assert.equal(block.events.at(-1).blocked, true)
})
test('Çapa Kilit etkisini kaldırır. Merkezin dışında enerji kendiliğinden dolmaz', () => {
  const d = newDuel(a.ids, b.ids, 0, 1, {}, [{ defense: 1 }])
  d.launch()
  d.a.slow = 2
  d.a.charge = 40
  assert.ok(d.use('defense'))
  assert.equal(d.a.slow, 0)
  for (let j = 0; j < 8; j++) d.step(1 / 120)
  assert.equal(d.a.charge, 0)
  assert.equal(d.b.charge, 0)
})
test('Duvardan seken topaç 5 kazanır, aynı temasın titreşimi tekrar puan vermez', () => {
  const d = newDuel(a.ids, b.ids, 0)
  d.launch()
  for (let i = 0; i < 2; i++) {
    Object.assign(d.a, { x: 5.999, z: 0, vx: 2, vz: 0 })
    d.step(1 / 120)
    assert.equal(d.a.charge, 5)
    assert.equal(d.b.charge, 0)
  }
})
test('Altı bot da kazandığı kadar enerji harcar. İki taraf da 100 sınırını aşamaz', () => {
  for (const bot of bots) {
    const d = newDuel(a.ids, bot.ids, 1, 6, {}, [undefined, bot.loadout])
    d.launch()
    let earned = 0,
      spent = 0
    for (let i = 0; i < 10802 && !d.result; i++) {
      d.step(1 / 120)
      for (const ev of d.events) {
        if (ev.kind === 'hit') earned += ev.rivalAdded
        if (['wall', 'recharge'].includes(ev.kind) && ev.s === d.b) earned += ev.added
        if (ev.kind === 'ability') spent += ev.move.cost
      }
      d.events.length = 0
      assert.equal(earned - spent, d.b.charge)
      assert.ok(d.a.charge <= 100 && d.b.charge <= 100 && d.b.charge >= 0)
    }
    assert.ok(spent > 0)
    assert.equal(d.use('defense'), false)
  }
})
