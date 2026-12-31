import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene, Matrix4, Vector3 } from 'three'
import { impacts, wake } from '../src/effects.js'

const contact = { kind: 'hit', ground: 0, x: 1.1, z: -2.4, nx: 1, nz: 0, intensity: 0.93 }
function burst(event) {
  const scene = new Scene(),
    fx = impacts(scene)
  fx.emit({ ...contact, ...event })
  fx.tick(0.09)
  fx.tick(0.01)
  const [root] = scene.children
  const [sparks, chips] = root.children.filter((m) => m.isInstancedMesh)
  const rings = root.children.filter((m) => m.visible && m.geometry?.type === 'RingGeometry')
  return { root, fx, sparks, chips, rings }
}
test('Tekrar, aynı darbenin kıvılcımlarını aynı yere saçar. Kritik darbe ikinci halka üretir', () => {
  const hit = burst({ critical: true }),
    replay = burst({ critical: true })
  assert.deepEqual(hit.sparks.instanceMatrix.array, replay.sparks.instanceMatrix.array)
  assert.equal(hit.rings.length, 2)
  assert.equal(burst({}).rings.length, 1)
  for (let i = 0; i < 45; i++) hit.fx.tick(1 / 60)
  assert.equal(hit.root.visible, false)
})
test('Kalkan kıvılcımları saldırana, duvar kıvılcımları içeri yönelir', () => {
  const matrix = new Matrix4()
  for (const event of [
    { kind: 'wall', nx: -1 },
    { shield: { sign: -1 }, parried: { sign: 1 }, blocked: true },
  ]) {
    const { sparks } = burst(event)
    assert.ok(sparks.count > 0)
    for (let i = 0; i < sparks.count; i++) {
      sparks.getMatrixAt(i, matrix)
      assert.ok(matrix.elements[12] < 0)
    }
  }
})
test('Yüzeylere göre farklı kırıntı sürüklenmeleri ve sekmeler', () => {
  const radii = [0, 1, 2].map((ground) => {
    const { chips } = burst({ ground })
    const matrix = new Matrix4()
    chips.getMatrixAt(0, matrix)
    return new Vector3().setFromMatrixPosition(matrix).length()
  })
  assert.ok(radii[0] < radii[1] && radii[1] < radii[2])
})
test('Kalkan ve iz, kaçınma ile havalanan topacı takip eder. Yüksek yenileme hızında iz kısalmaz', () => {
  const p = {
    spin: 0,
    x: 0,
    z: 0,
    energy: 100,
    rpm: 520,
    vx: 8,
    vz: 0,
    buff: 1.93,
    active: 'shield',
    lift: 0.4,
    evasion: 0.16,
  }
  const lengths = [30, 60, 144].map((fps) => {
    const scene = new Scene(),
      effect = wake(scene)
    effect.reset('#0066ff')
    for (let i = 0; i <= fps; i++) effect.update({ ...p, x: (i * 8) / fps }, 1 / fps, true)
    const [group, trail] = scene.children
    assert.ok(Math.abs(group.position.y - 1.47) < 1e-6)
    const geo = trail.geometry,
      position = geo.attributes.position
    assert.ok(Math.abs(position.getY(0) - 0.808) < 1e-6)
    const tail = geo.index.getX(geo.drawRange.count - 1)
    assert.ok(position.array.every(Number.isFinite))
    effect.update(p, 0.4, false)
    assert.equal(trail.visible, false)
    return position.getX(0) - position.getX(tail)
  })
  assert.ok(Math.min(...lengths) > 2)
  assert.ok(Math.max(...lengths) - Math.min(...lengths) < 0.25)
})
