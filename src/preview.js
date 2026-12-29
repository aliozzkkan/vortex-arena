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
  let design,
    open = false,
    split = 0,
    angle = 0.12,
    tilt = 0.41,
    spin = 0,
    last = 0,
    drag = null,
    focus = -1,
    active = true
  function update(loadout) {
    design = top(loadout.ids, palette(loadout))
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
    }
    camera.aspect = w / h
    const expand = open || focus >= 0
    split += ((expand ? 1 : 0) - split) * (1 - Math.exp(-dt * 8))
    const width = Math.max(6.24, camera.aspect * 6.12) + split * Math.max(0.2, camera.aspect * 3.5)
    camera.position.z = width / (2 * Math.tan(Math.PI / 12) * camera.aspect)
    camera.updateProjectionMatrix()
    if (!drag) {
      angle += spin * dt
      spin *= Math.exp(-dt * 4)
      if (!expand) angle += dt * 0.205
    }
    obj.rotation.x = tilt
    obj.rotation.z = -0.145 + split * 0.145
    obj.position.y = 0.2 + Math.sin(t * 0.0019) * 0.047
    design.rotation.y = angle
    design.children.forEach((g, i) => {
      g.position.y = [-0.0, -0.04, -0.095, -0.18, -0.29][i] + [2.07, 0.61, -0.3, -1.12, -1.87][i] * split
      const pop = i === focus ? 1.13 : 1
      g.scale.setScalar(T.MathUtils.lerp(g.scale.x, pop, dt * 9))
    })
    renderer.render(scene, camera)
  }
  canvas.onpointerdown = (e) => {
    e.preventDefault()
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY }
    spin = 0
  }
  canvas.onpointermove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    angle += dx * 0.012
    tilt = T.MathUtils.clamp(tilt + dy * 0.008, -0.81, 1.46)
    spin = T.MathUtils.clamp(dx * 0.29, -5, 5)
    drag = { x: e.clientX, y: e.clientY }
  }
  canvas.onlostpointercapture = () => (drag = null)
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
