import { palette } from './rules.js'
import * as T from 'three'
import { top, studio } from './top.js'
export function makePreview(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 100)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  studio(scene, renderer)
  const obj = new T.Group()
  scene.add(obj)
  const frames = new Map()
  const mini = new T.Scene()
  mini.environment = scene.environment
  mini.environmentIntensity = 1.1
  for (const l of scene.children) if (l.isLight) mini.add(l.clone())
  const eye = new T.OrthographicCamera(-1, 1, 0.8, -0.8, 0.01, 100)
  eye.position.set(-2, 6, 10)
  eye.lookAt(0, 0, 0)
  const photoCanvas = document.createElement('canvas')
  const ctx = photoCanvas.getContext('2d')
  function photo(design, i = -1) {
    const { ids } = design,
      color = palette(design),
      key = [i < 0 ? color : color[i], i, i < 0 ? ids.join('') : ids[i]].join()
    if (frames.has(key)) return frames.get(key)
    eye.position.set(-2, i >= 2 ? -3.75 : 6, 10)
    eye.lookAt(0, 0, 0)
    let model = top(ids, color)
    if (i >= 0) model = model.children[i]
    const bounds = new T.Box3().setFromObject(model)
    const scale =
      2 /
      Math.max(bounds.max.x - bounds.min.x, bounds.max.z - bounds.min.z, (bounds.max.y - bounds.min.y) * 1.6)
    model.scale.setScalar(scale * 0.94)
    model.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale * 0.94)
    mini.add(model)
    let w = i < 0 ? 312 : 180,
      h = w * 0.8
    renderer.setSize(w, h, false)
    renderer.render(mini, eye)
    photoCanvas.width = w
    photoCanvas.height = h
    ctx.drawImage(canvas, 0, 0)
    mini.remove(model)
    const img = photoCanvas.toDataURL()
    if (frames.size > 110) frames.clear()
    frames.set(key, img)
    return img
  }
  // The outer layers clear the stack first and lock in last. Keep the animation
  // on the mount so hovering another part does not reset the selection scale.
  const mounts = [
    { seat: 0, travel: 2.07, delay: 0 },
    { seat: -0.04, travel: 0.61, delay: 0.06 },
    { seat: -0.095, travel: -0.3, delay: 0.12 },
    { seat: -0.18, travel: -1.12, delay: 0.06 },
    { seat: -0.29, travel: -1.87, delay: 0 },
  ].map((mount) => ({ ...mount, scale: 1, insertion: 1 }))
  let design,
    key,
    open = false,
    split = 0,
    angle = 0.12,
    tilt = 0.41,
    spin = 0,
    last = 0,
    drag = null,
    focus = -1,
    active = true
  obj.rotation.x = tilt
  function update(loadout) {
    const colors = palette(loadout)
    const next = [loadout.ids, colors].join('/')
    if (next === key) return
    mounts.forEach((mount, i) => {
      if (design && mount.id !== loadout.ids[i]) mount.insertion = 0
      mount.id = loadout.ids[i]
    })
    key = next
    design = top(loadout.ids, colors)
    obj.clear()
    obj.add(design)
  }
  function render(t) {
    const dt = Math.min(0.05, (t - last) * 0.001)
    last = t
    let w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!active || !w || !h || !design) return
    const dpr = Math.min(devicePixelRatio, 1.75)
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      renderer.setSize(Math.floor(w * dpr), Math.floor(h * dpr), false)
      const page = document.scrollingElement
      canvas.classList.toggle('scrollable', page.scrollHeight > page.clientHeight + 1)
    }
    camera.aspect = w / h
    const expand = open || focus >= 0,
      still = reduced.matches
    split = still ? Number(expand) : T.MathUtils.clamp(split + dt * (expand ? 2.1 : -2.5), 0, 1)
    const framing = T.MathUtils.smoothstep(split, 0, 0.88)
    const width = Math.max(6.24, camera.aspect * 6.12) + framing * Math.max(0.2, camera.aspect * 3.5)
    camera.position.z = width / (2 * Math.tan(Math.PI / 12) * camera.aspect)
    camera.updateProjectionMatrix()
    if (still) spin = 0
    if (!drag && !still) {
      angle += spin * dt
      spin *= Math.exp(-dt * 4)
      if (!expand) angle += dt * 0.205
    }
    obj.rotation.x = drag || still ? tilt : T.MathUtils.damp(obj.rotation.x, tilt, 15, dt)
    obj.rotation.z = -0.145 + framing * 0.145
    obj.position.y = 0.2 + (still ? 0 : Math.sin(t * 0.0019) * 0.047)
    design.rotation.y = angle
    design.children.forEach((g, i) => {
      const mount = mounts[i]
      const extension = T.MathUtils.smootherstep(split, mount.delay, mount.delay + 0.88)
      const pop = i === focus ? 1 + 0.13 * extension : 1
      mount.scale = still ? pop : T.MathUtils.damp(mount.scale, pop, 16, dt)
      mount.insertion = still ? 1 : Math.min(1, mount.insertion + dt / 0.32)
      // Small damped turn as a replacement seats. Never stretch the mesh.
      const seat = Math.cos(mount.insertion * 7) * (1 - mount.insertion) ** 3
      const turn = 0.13 * Math.sin(Math.PI * extension) + 0.23 * seat
      g.rotation.y = i % 2 ? -turn : turn
      g.position.y = mount.seat + (mount.travel + Math.sign(mount.travel) * 0.16 * seat) * extension
      g.scale.setScalar(mount.scale)
    })
    renderer.render(scene, camera)
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return
    const touch = e.pointerType === 'touch'
    if (!touch) e.preventDefault()
    canvas.setPointerCapture(e.pointerId)
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      pending: touch && canvas.classList.contains('scrollable'),
    }
    spin = 0
  }
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    // Let a vertical swipe scroll the workshop without tipping the model.
    if (drag.pending) {
      if (Math.hypot(dx, dy) < 6 || Math.abs(dy) > Math.abs(dx)) return
      drag.pending = false
    }
    angle += dx * 0.012
    tilt = T.MathUtils.clamp(tilt + dy * 0.008, -0.81, 1.46)
    spin = T.MathUtils.clamp(dx * 0.29, -5, 5)
    drag.x = e.clientX
    drag.y = e.clientY
  }
  canvas.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) drag = null
  }
  canvas.ondblclick = () => {
    tilt = 0.41
    angle = 0
    spin = 0
  }
  return {
    photo,
    update,
    render,
    explode(v) {
      open = v
      tilt = v ? 0.31 : 0.41
    },
    select(i) {
      focus = i
      tilt = i >= 0 || open ? 0.32 : 0.41
    },
    visible(v) {
      active = v
    },
  }
}
