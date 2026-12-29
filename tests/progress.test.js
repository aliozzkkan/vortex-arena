import test from 'node:test'
import assert from 'node:assert/strict'
import { award, profile, upgrade } from '../src/progress.js'
import { build, palette, presets } from '../src/rules.js'
import { newDuel } from '../src/duel.js'
test('Yalnızca biten maçlara birer ödül', () => {
  const state = profile()
  assert.equal(award(state, {}), 0)
  for (const [winner, amount] of [
    [1, 100],
    [0, 70],
    [-1, 50],
  ]) {
    const duel = { result: { winner } }
    assert.equal(award(state, duel), amount)
    assert.equal(award(state, duel), 0)
  }
  assert.deepEqual(state, { rounds: 3, wins: 1, points: 220, levels: {} })
  assert.deepEqual(profile(JSON.parse(JSON.stringify(state))), state)
})
test('Her seviye tek parçaya bağlı ve gelişim oyuncuya özgü', () => {
  const state = profile({ points: 49 })
  assert.ok(!upgrade(state, 0, 0))
  assert.equal(state.points, 49)
  state.points = 600
  for (const balance of [550, 460, 310, 70]) {
    assert.ok(upgrade(state, 0, 0))
    assert.equal(state.points, balance)
  }
  assert.equal(upgrade(state, 0, 0), false)
  assert.equal(state.points, 70)
  const base = presets[0].ids,
    alt = presets[1].ids
  const d = newDuel(base, base, 0, 2, state.levels)
  assert.equal(d.a.hit, d.b.hit + 8)
  assert.deepEqual(d.a.scores.slice(1), d.b.scores.slice(1))
  assert.deepEqual(build(alt, state.levels), build(alt))
  const sameRing = [base[0], ...alt.slice(1)]
  assert.equal(build(sameRing, state.levels).hit, build(sameRing).hit + 8)
  assert.deepEqual(profile(JSON.parse(JSON.stringify(state))).levels, { '0-0': 5 })
  assert.deepEqual(profile({ levels: { '1-0': 6, '0-2': -1, '0-1': 2, '6-2': 4 } }).levels, { '0-1': 2 })
})
test('Önceki sürümün tek renkli kayıtları ile ayrı katman renkleri', () => {
  const old = { color: 3 }
  const colors = palette(old)
  assert.deepEqual(colors, [3, 3, 3, 3, 3])
  colors[2] = 10
  assert.deepEqual(palette({ ...old, colors }), [3, 3, 10, 3, 3])
  assert.deepEqual(palette(old), [3, 3, 3, 3, 3])
})
