import test from 'node:test'
import assert from 'node:assert/strict'
import { topPose, fragmentPose, clearance } from '../src/kinetics.js'
import { newDuel } from '../src/duel.js'
import { presets } from '../src/rules.js'
import { arenaCamera } from '../src/camera.js'
import { recorder, replayPose } from '../src/replay.js'
const game = () => newDuel(presets[0].ids, presets[1].ids, 0)
test('Virajda içe yatış, havada yükselme ve duruş maç fiziğini değiştirmez', () => {
  const { a } = game()
  Object.assign(a, { x: 3, z: 0, vz: 7, flow: 'orbit' })
  const before = structuredClone(a)
  const pose = topPose(a, 0.2, 0, true)
  assert.ok(pose.x < a.x)
  assert.deepEqual(a, before)
  a.evasion = 0.16
  a.lift = 0.23
  assert.ok(Math.abs(clearance(a) - 0.59) < 1e-8)
  assert.ok(Math.abs(topPose(a, 0.2, 0, true).y - pose.y - 0.59) < 1e-8)
  Object.assign(a, { evasion: 0, lift: 0, energy: 0 })
  const final = topPose(a, 2, 0.8, true)
  assert.ok(final.y > 0.7 && Math.abs(final.roll) > 1)
  assert.ok(Object.values(final).every(Number.isFinite))
})
test('Beş katman zemini geçmeden ayrı zamanlarda seker ve durulur', () => {
  for (const [i, t] of [0.662, 0.683, 0.713, 0.743, 0.775].entries()) {
    const floor = fragmentPose(i, 1.3).y
    assert.ok(Math.abs(fragmentPose(i, t).y - floor) < 0.025)
    assert.ok(fragmentPose(i, t - 0.04).y > floor + 0.1)
    assert.ok(fragmentPose(i, t + 0.04).y > floor + 0.05)
    for (let step = 0; step <= 150; step++) {
      const p = fragmentPose(i, step / 100)
      assert.ok(p.y >= floor - 1e-8 && Object.values(p).every(Number.isFinite))
    }
  }
})
test('Kamera darbe yönünde hareket eder, serbest açı sabit kalır', () => {
  const view = arenaCamera()
  const pos = (n) => view.draw(1200, 600, n, 0.05, -n).position.clone()
  const base = pos(0),
    bumped = pos(0.2)
  assert.ok(bumped.x > base.x && bumped.z < base.z)
  assert.ok(bumped.equals(pos(0.2)))
  view.toggle(true)
  assert.ok(pos(0.2).equals(pos(0)))
  assert.equal(view.draw(1200, 600, 0.5, 0.1).zoom, 1)
})
test('Tekrar, konum ve dönüş açısını yumuşatırken darbe zamanını korur', () => {
  const tape = recorder(),
    d = game()
  d.launch()
  for (let i = 0; i < 3; i++) {
    d.step(1 / 120)
    tape.record(d, 0)
  }
  d.a.charge = 60
  d.use('attack')
  tape.capture(d.events.at(-1))
  for (let i = 0; i < 3; i++) {
    const start = d.events.length
    d.step(1 / 120)
    tape.record(d, start)
  }
  const [first, next] = tape.frames
  const mid = replayPose(tape.frames, 0, (first.time + next.time) / 2)
  assert.ok(Math.abs(mid.a.spin - (first.a.spin + next.a.spin) * 0.5) < 1e-9)
  assert.ok(Math.abs(mid.a.x - (first.a.x + next.a.x) * 0.5) < 1e-9)
  assert.equal(mid.a.active, null)
  assert.equal(next.a.active, 'rush')
  const end = tape.frames.at(-1)
  assert.equal(replayPose(tape.frames, tape.frames.length - 1, end.time + 1), end)
  assert.equal(next.events[0].kind, 'ability')
  assert.equal(end.events.length, 0)
})
test('İki adım arasındaki hamle tekrarda bir kez görünür', () => {
  const d = game(),
    tape = recorder()
  d.launch()
  d.a.charge = 100
  assert.ok(d.use('special'))
  tape.capture(d.events[0])
  for (let i = 0; i < 6; i++) {
    const n = d.events.length
    d.step(1 / 120)
    tape.record(d, n)
  }
  const casts = tape.frames.flatMap((f) => f.events).filter((e) => e.kind === 'ability')
  assert.equal(casts.length, 1)
  assert.equal(casts[0].slot, 'special')
  assert.equal(casts[0].s.index, d.a.index)
})
