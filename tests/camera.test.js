import test from 'node:test'
import assert from 'node:assert/strict'
import { arenaCamera, cameraInput } from '../src/camera.js'

test('Serbest kamera açısı, ses yönü, kaydırma, yakınlaşma ve sabit kameraya dönüş', () => {
  const view = arenaCamera()
  const draw = () => view.draw(1120, 550, 0, 0)
  const fixed = draw()
  const target = () =>
    view.target({
      currentTarget: { getBoundingClientRect: () => ({ left: 0, top: 0, width: 1120, height: 550 }) },
      clientX: 560,
      clientY: 275,
    })
  const hit = target()
  assert.ok(fixed.isOrthographicCamera)
  view.toggle(true)
  const initial = draw().position.clone()
  assert.ok(draw().isPerspectiveCamera)
  view.orbit(Math.PI / 0.008, -35)
  assert.ok(view.stereo({ x: 3, z: 0 }) < 0)
  assert.ok(draw().position.y < initial.y)
  view.reset()
  view.dolly(-0.4)
  assert.ok(draw().position.length() < initial.length())
  const zoomed = draw().position.clone()
  view.pan(2, 3)
  assert.ok(draw().position.distanceTo(zoomed) > 3)
  view.reset()
  assert.ok(initial.equals(draw().position))
  view.toggle(false)
  assert.equal(draw(), fixed)
  assert.ok(target().equals(hit))
})
test('İki parmakla yakınlaştırma ve yarım bırakılan sürüklemeyi iptal etme', () => {
  const view = arenaCamera()
  const canvas = { clientWidth: 390, clientHeight: 600, setPointerCapture() {} }
  const events = {}
  const clear = cameraInput(
    view,
    canvas,
    (_, key, fn) => (events[key] = fn),
    () => view.enabled,
  )
  const point = (id, x) => ({ pointerId: id, clientX: x, clientY: 300, preventDefault() {} })
  view.toggle(true)
  const pos = () => view.draw(390, 600, 0, 0).position.clone()
  const first = pos()
  events.pointerdown(point(1, 100))
  events.pointerdown(point(2, 290))
  events.pointermove(point(2, 350))
  const after = pos()
  assert.ok(after.y < first.y)
  clear()
  events.pointermove(point(1, 155))
  assert.ok(after.equals(pos()))
})
