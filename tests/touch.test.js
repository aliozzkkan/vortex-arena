import test from 'node:test'
import assert from 'node:assert/strict'
import { arenaCamera } from '../src/camera.js'
import { joystick, stickVector } from '../src/touch.js'

test('Joystick ölü bölge, kademeli itiş ve taşma sınırı', () => {
  assert.deepEqual(stickVector(0, 0, 40), { x: 0, z: 0 })
  assert.deepEqual(stickVector(5, 0, 40), { x: 0, z: 0 })
  assert.deepEqual(stickVector(44, 0, 0), { x: 0, z: 0 })
  const near = stickVector(10, 0, 40)
  const far = stickVector(30, 0, 40)
  assert.ok(near.x > 0 && near.x < far.x && far.x < 1)
  assert.deepEqual(stickVector(15, 0, 20), far)
  const saturated = stickVector(-240, 320, 40)
  assert.ok(Math.abs(saturated.x + 0.6) < 1e-10 && Math.abs(saturated.z - 0.8) < 1e-10)
})
test('Joystick yalnızca ilk parmağı izler, yarım kalan hareket sıfırlanır', () => {
  const handlers = {}
  let captured,
    active = true
  const el = {
    classList: { add() {}, remove() {} },
    style: { setProperty() {}, removeProperty() {} },
    getBoundingClientRect: () => ({ left: 12, top: 24, width: 100, height: 100 }),
    querySelector: () => el,
    closest: () => el,
    setPointerCapture: (id) => (captured = id),
  }
  const pad = joystick(
    el,
    (_, type, cb) => (handlers[type] = cb),
    () => active,
  )
  const send = (type, pointerId, clientX) =>
    handlers[type]({ pointerId, button: 0, clientX, clientY: 74, preventDefault() {}, target: el })
  send('pointerdown', 1, 62)
  send('pointerdown', 2, 0)
  send('pointermove', 1, 99)
  send('pointermove', 2, 0)
  send('lostpointercapture', 2)
  assert.equal(captured, 1)
  assert.equal(pad.read().x, 1)
  send('pointercancel', 1)
  assert.equal(pad.read(), null)
  send('pointerdown', 3, 35)
  assert.ok(pad.read().x < 0)
  pad.cancel()
  active = false
  send('pointermove', 3, 67)
  send('pointerdown', 4, 78)
  assert.equal(pad.read(), null)
})
test('Serbest kamerada joystick yönü ekranı izler, itiş değişmez', () => {
  const camera = arenaCamera()
  assert.deepEqual(camera.direction(0.5, -0.1), { x: 0.5, z: -0.1 })
  camera.toggle(true)
  camera.orbit((0.48 - Math.PI / 2) / 0.008, 36)
  const forward = camera.direction(0, -0.75)
  assert.ok(Math.abs(forward.x + 0.75) < 1e-10 && Math.abs(forward.z) < 1e-10)
  camera.dolly(-0.4)
  assert.ok(camera.panScale < 1)
  assert.deepEqual(camera.direction(0, -0.75), forward)
})
