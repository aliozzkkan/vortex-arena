import test from 'node:test'
import assert from 'node:assert/strict'
import { career, recordMatch, bracket, claim, lock, today, champions, prizes } from '../src/career.js'
import { presets, setFor, palette } from '../src/rules.js'
import { newDuel } from '../src/duel.js'
import { top } from '../src/top.js'
import { Box3 } from 'three'
function finish(c, winner, now) {
  const match = bracket(c, presets[0], {})
  const d = newDuel(presets[0].ids, match.bot.ids, match.ground)
  d.time = 40
  d.result = { winner, reason: 'Test' }
  const info = { match, arena: 'Cam', name: match.bot.name }
  recordMatch(c, d, info, now)
  recordMatch(c, d, info, now)
}
test('Turnuva yenilince sıfırlanır. Beş lig şampiyonu benzersiz ödüller açar', () => {
  const c = career()
  finish(c, 1)
  finish(c, 0)
  assert.equal(c.round, 1)
  finish(c, -1)
  assert.equal(c.round, 0)
  for (let i = 0; i < 5; i++) {
    assert.equal(lock(c, ...prizes[i]), i)
    const { stages } = bracket(c, presets[0], {})
    assert.equal(new Set(stages[0]).size, 8)
    finish(c, 1)
    finish(c, 1)
    const m = bracket(c, presets[0], {})
    assert.equal(m.bot.name, champions[i].name)
    const model = top(m.bot.ids, palette(m.bot))
    for (const layer of model.children) {
      const box = new Box3().setFromObject(layer)
      assert.ok([...box.min, ...box.max].every(Number.isFinite))
    }
    finish(c, 1)
    assert.equal(c.cups, i + 1)
    assert.equal(lock(c, ...prizes[i]), -1)
  }
  assert.equal(c.totals.rounds, 18)
  assert.equal(c.totals.wins, 16)
  assert.equal(bracket(c, presets[0], {}).rank, 4)
})
test('Günlük görev aynı gün iki kez ödenmez ve gece yarısı sıfırlanır', () => {
  const c = career(),
    p = { points: 30 },
    date = new Date(2026, 8, 7)
  finish(c, 1, date)
  finish(c, -1, date)
  assert.equal(claim(c, p, 0, date), true)
  assert.equal(claim(c, p, 0, date), false)
  assert.equal(p.points, 90)
  assert.equal(today(c, new Date(2026, 8, 8))[0].progress, 0)
})
test('Setler doğru parçalarla etkinleşir ve maç kurallarını değiştirir', () => {
  assert.equal(setFor([7, 0, 4, 1, 3]).id, 'titan')
  assert.equal(setFor([4, 3, 5, 1, 5]).id, 'ice')
  const d = newDuel([1, 5, 2, 1, 0], [3, 3, 2, 5, 2], 0, 5, {}, [], 1, { pvp: true })
  d.launch()
  d.a.charge = 60
  d.use('dodge')
  assert.ok(Math.hypot(d.a.vx, d.a.vz) > 12)
  assert.equal(d.b.setBonus, 'reactor')
  assert.equal(d.b.guard, d.b.scores[2] - 5)
})
