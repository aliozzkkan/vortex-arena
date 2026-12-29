import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Box3 } from 'three'
import { attackFx } from '../src/attackFx.js'
import { top } from '../src/top.js'
import { moves, presets, palette, skills } from '../src/rules.js'

test('Hazır tasarımların beş katmanı da görünür bir 3B hacme sahip', () => {
  for (const model of presets) {
    const object = top(model.ids, palette(model))
    assert.equal(object.children.length, 5)
    for (const layer of object.children) {
      const bounds = new Box3().setFromObject(layer)
      assert.ok(!bounds.isEmpty())
      assert.ok([...bounds.min, ...bounds.max].every(Number.isFinite))
    }
  }
})

test('Hücum, Savur ve sekiz halka efekti farklı izler çizer ve kendiliğinden söner', () => {
  const scene = new Scene()
  const fx = attackFx(scene)
  const [root] = scene.children
  const paths = new Set()
  const actions = [
    ...moves.attack.map((move) => ({ move, slot: 'attack' })),
    ...skills.map((move, index) => ({ move, index, slot: 'special' })),
  ]
  for (const action of actions) {
    const s = { x: 1, z: 2, vx: 4, vz: 1, index: action.index, chasing: action.index !== 2 }
    fx.cast({ ...action, s, x: s.x, z: s.z, angle: 0 })
    const sample = () => {
      fx.update(s, 1 / 30)
      const positions = root.children
        .filter((o) => o.visible)
        .map((o) => Array.from(o.geometry.attributes.position.array))
      assert.ok(positions.length > 0 && positions.flat().every(Number.isFinite))
      return JSON.stringify(positions)
    }
    const first = sample()
    paths.add(first)
    assert.notEqual(first, sample())
    assert.equal(root.visible, true)
    for (let i = 0; i < 21; i++) fx.update(s, 1 / 30)
    assert.equal(root.visible, false)
  }
  assert.equal(paths.size, actions.length)
})
