import * as T from 'three'

const clamp = T.MathUtils.clamp
const scale = Math.tan(Math.PI / 9)
export function arenaCamera() {
  const fixed = new T.OrthographicCamera(-9, 9, 7, -7, 0.1, 100)
  const free = new T.PerspectiveCamera(40, 1, 0.09, 180)
  const center = new T.Vector3(),
    ray = new T.Raycaster(),
    floor = new T.Plane(new T.Vector3(0, 1, 0), 0)
  let angle,
    elevation,
    factor,
    enabled = false,
    range = 20
  function reset() {
    angle = 0.48
    elevation = 0.7
    factor = 1
    center.set(0, 0.48, 0)
  }
  function toggle(value) {
    enabled = value
    reset()
  }
  function direction(dx, dz) {
    if (!enabled) return { x: dx, z: dz }
    return {
      x: Math.cos(angle) * dx + Math.sin(angle) * dz,
      z: Math.cos(angle) * dz - Math.sin(angle) * dx,
    }
  }
  function pan(dx, dz) {
    const step = direction(dx, dz)
    center.x += step.x
    center.z += step.z
    const length = Math.hypot(center.x, center.z)
    if (length > 6.6) {
      center.x *= 6.6 / length
      center.z *= 6.6 / length
    }
  }
  function orbit(dx, dy) {
    angle -= dx * 0.008
    elevation = clamp(elevation + dy * 0.006, 0.09, 1.54)
  }
  function dolly(delta) {
    factor = clamp(factor * Math.exp(clamp(delta, -0.65, 0.65)), 3.8 / range, 1.65)
  }
  function draw(w, h, kickX, zoom, kickZ = 0) {
    const camera = enabled ? free : fixed
    if (enabled) {
      free.aspect = w / h
      range = 7.65 / (scale * Math.min(1, free.aspect))
      const distance = Math.max(3.8, range * factor)
      const ground = distance * Math.cos(elevation)
      free.position
        .set(ground * Math.sin(angle), distance * Math.sin(elevation), ground * Math.cos(angle))
        .add(center)
      free.lookAt(center)
    } else {
      const span = Math.max(14.95, (w / h) * 13.2),
        tall = (span * h) / w
      fixed.left = -span * 0.5
      fixed.right = span * 0.5
      fixed.top = tall * 0.5
      fixed.bottom = -tall * 0.5
      // Translate camera and target together to avoid a random change of viewing angle.
      fixed.position.set(kickX * 0.57, 17, 11.3 + kickZ * 0.57)
      fixed.lookAt(kickX * 0.57, 0, 0.04 + kickZ * 0.57)
    }
    camera.zoom = enabled ? 1 : 1 + zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    return camera
  }
  function target(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((e.clientY - rect.top) / rect.height) * 2,
      ),
      fixed,
    )
    return ray.ray.intersectPlane(floor, new T.Vector3())
  }
  function stereo(p) {
    return enabled ? (p.x - center.x) * Math.cos(angle) - (p.z - center.z) * Math.sin(angle) : p.x
  }
  toggle(false)
  return {
    draw,
    target,
    toggle,
    reset,
    pan,
    direction,
    get panScale() {
      return factor
    },
    orbit,
    dolly,
    stereo,
    get enabled() {
      return enabled
    },
  }
}

// Captured pointers stay in the camera gesture that started them. Switching modes
// cancels that gesture so a second finger cannot accidentally steer the top.
export function cameraInput(view, canvas, on, active) {
  const pointers = new Map()
  function end(e) {
    pointers.delete(e.pointerId)
  }
  function clear() {
    pointers.clear()
  }
  function drag(dx, dy) {
    const k = (15 * view.panScale) / Math.max(1, Math.min(canvas.clientWidth, canvas.clientHeight))
    view.pan(-dx * k, -dy * k)
  }
  on(canvas, 'pointerdown', (e) => {
    if (!active()) return
    e.preventDefault()
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, e)
  })
  on(canvas, 'pointermove', (e) => {
    const prev = pointers.get(e.pointerId)
    if (!prev || !active()) return
    const dx = e.clientX - prev.clientX,
      dy = e.clientY - prev.clientY
    pointers.set(e.pointerId, e)
    if (pointers.size === 2) {
      const other = [...pointers.values()].find((q) => q.pointerId !== e.pointerId)
      const gap = (q) => Math.max(10, Math.hypot(q.clientX - other.clientX, q.clientY - other.clientY))
      view.dolly(Math.log(gap(prev) / gap(e)))
      drag(dx * 0.5, dy * 0.5)
    } else if (pointers.size === 1) {
      if (e.buttons & 6 || e.shiftKey) drag(dx, dy)
      else view.orbit(dx, dy)
    }
  })
  for (const key of ['pointerup', 'pointercancel', 'lostpointercapture']) on(canvas, key, end)
  on(canvas, 'contextmenu', (e) => {
    if (active()) e.preventDefault()
  })
  on(canvas, 'wheel', (e) => {
    if (!active()) return
    e.preventDefault()
    view.dolly(e.deltaY * (e.deltaMode === 0 ? 0.0014 : 0.045))
  })
  return clear
}
