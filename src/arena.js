import { stadiumRim, floorContact } from './arenaFinish.js'
import { topPose, fragmentPose } from './kinetics.js'
import { attackFx } from './attackFx.js'
import { impacts, wake } from './effects.js'
import { exposed } from './duel.js'
import { arenaZones } from './zone.js'
import { arenaCamera } from './camera.js'
import { fieldView } from './fieldView.js'
import * as T from 'three'
import { top, studio } from './top.js'
import { paints, palette } from './rules.js'
const TAU = 2 * Math.PI
function fieldMap(id, size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  ctx.scale(size / 1536, size / 1536)
  ctx.translate(768, 768)
  let v = 1123
  function rand() {
    v = (v * 16807) % 2147483647
    return v / 2147483647
  }
  const gradient = ctx.createRadialGradient(-120, -190, 0, 0, 0, 687)
  const [color, mid, dark, trim] = [
    ['#ab7650', '#684432', '#342522', '#ff6927'],
    ['#418f98', '#245667', '#092831', '#1cfad6'],
    ['#8eb5cd', '#507795', '#1a3252', '#5bd2ff'],
  ][id]
  gradient.addColorStop(0, color)
  gradient.addColorStop(0.71, mid)
  gradient.addColorStop(1, dark)
  ctx.fillStyle = gradient
  ctx.fillRect(-768, -768, 1536, 1536)
  const arc = (r, w, color, st = 0, end = TAU) => {
    ctx.strokeStyle = color
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.arc(0, 0, r, st, end)
    ctx.stroke()
  }
  // ImageData uses physical pixels even when the drawing context is scaled.
  const grain = ctx.getImageData(0, 0, size, size),
    pixels = grain.data,
    strength = [0.41, 0.038, 0.15][id]
  for (let i = 0; i < pixels.length; i += 4) {
    const m = 1 + (rand() - 0.5) * strength
    for (let j = 0; j < 3; j++) pixels[i + j] *= m
  }
  ctx.putImageData(grain, 0, 0)
  if (id === 0) {
    for (let i = 0; i < 12500 * (size / 1536); i++) {
      ctx.fillStyle = rand() < 0.5 ? '#25131646' : '#ffdda831'
      ctx.beginPath()
      ctx.ellipse(
        rand() * 1332 - 666,
        rand() * 1332 - 666,
        rand() ** 4 * 6 + 0.6,
        rand() * 2 + 0.7,
        rand() * TAU,
        0,
        TAU,
      )
      ctx.fill()
    }
  } else if (id === 1) {
    ctx.save()
    ctx.rotate(0.56)
    for (let i = 0; i < 27; i++) {
      ctx.fillStyle = '#78f4ff0c'
      ctx.fillRect(rand() * 1440 - 720, -720, rand() * 120, 1440)
    }
    ctx.strokeStyle = '#a4ffff37'
    ctx.lineWidth = 2
    for (let i = -8; i < 9; i++) {
      ctx.beginPath()
      ctx.moveTo(-720, i * 100)
      ctx.lineTo(720, i * 100)
      ctx.stroke()
      ctx.rotate(Math.PI / 2)
    }
    ctx.restore()
  } else {
    function crack(x, y, angle, n, w) {
      ctx.strokeStyle = '#d0f5ff71'
      ctx.lineWidth = w
      for (let j = 0; j < n; j++) {
        const a = angle + rand() - 0.5,
          l = rand() * 29 + 5
        ctx.beginPath()
        ctx.moveTo(x, y)
        x += Math.cos(a) * l
        y += Math.sin(a) * l
        ctx.lineTo(x, y)
        ctx.stroke()
        if (w > 1 && rand() > 0.68) crack(x, y, angle + rand() * 2.8 - 1.4, 5, w * 0.44)
      }
    }
    for (let i = 0; i < 40; i++) {
      let a = rand() * TAU
      crack(Math.cos(a) * 660, Math.sin(a) * 660, a + Math.PI, rand() * 24, rand() * 2.6 + 1)
    }
  }
  for (let i = 0; i < 490; i++) {
    let t = rand() * TAU
    arc(rand() * 620, rand() * 2, '#ffffff0c', t, t + rand() * 1.2)
  }
  for (const r of [151, 166, 437, 600, 606]) arc(r, 3, '#f2efdd54')
  for (let j = 0; j < 8; j++) {
    let t = (j * TAU) / 8
    arc(536, 4, '#fffeec96', t + 0.033, t + 0.751)
    arc(534, 14, '#ecfdff68', t + 0.12, t + 0.16)
    arc(534, 14, '#ecfdff68', t + 0.18, t + 0.22)
    arc(598, 20, '#fff8dce0', t - 0.007, t + 0.007)
    arc(171, 9, '#ffffff88', t + 0.07, t + 0.65)
  }
  ctx.fillStyle = '#ffffff42'
  ctx.fill(new Path2D('M-108 -78H-57L-1 17 57 -78H108L2 88ZM-33 -78H33L0 -26Z'))
  arc(745, 208, '#0a0d14')
  arc(661, 14, '#636c7a')
  arc(666, 3, '#c0c6d2')
  arc(690, 37, '#252a33')
  arc(733, 9, '#353e51')
  ctx.shadowColor = trim
  ctx.shadowBlur = 18 * (size / 1536)
  arc(640, 6, trim)
  for (let i = 0; i < 12; i++) {
    let a = (TAU * i) / 12
    arc(692, 11, trim, a + 0.05, a + 0.48)
  }
  ctx.shadowBlur = 0
  for (let i = 0; i < 180; i++) {
    let a = (TAU * i) / 180
    arc(715, 8, '#9da7b179', a, a + 0.009)
    if (i % 15 === 0) {
      arc(683, 70, '#38404c', a - 0.023, a + 0.023)
      arc(681, 68, '#121721', a - 0.017, a + 0.017)
      arc(684, 13, '#747f8e', a - 0.01, a + 0.01)
    }
  }
  const texture = new T.CanvasTexture(c)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
const colorMat = (color, extra = {}) => new T.MeshBasicMaterial({ color, ...extra })
// A long-edge cap alone barely changes the pixel count on phone-sized fields.
// Drop one step per slow window, recover only after three fast windows.
function mobileScale() {
  const caps = [1.5, 1.2, 1]
  let tier = 0,
    elapsed = 0,
    frames = 0,
    fast = 0
  return (w, h, dt) => {
    if (dt > 0) {
      elapsed += Math.min(dt, 0.1)
      frames++
      if (elapsed >= 0.9) {
        const fps = frames / elapsed
        if (fps < 29) tier = Math.min(tier + 1, caps.length - 1)
        fast = fps > 50 ? fast + 1 : 0
        if (fast >= 3) {
          tier = Math.max(0, tier - 1)
          fast = 0
        }
        frames = elapsed = 0
      }
    }
    return Math.min(devicePixelRatio, caps[tier], Math.sqrt(1_000_000 / (w * h)), 1500 / Math.max(w, h))
  }
}
let stage
export function getStage() {
  if (stage) return stage
  const r = new T.WebGLRenderer({ alpha: true, antialias: true })
  const s = new T.Scene(),
    view = arenaCamera()
  studio(s, r)
  const prefersQuiet = matchMedia('(prefers-reduced-motion: reduce)')
  const touchScale = matchMedia('(pointer: coarse)').matches ? mobileScale() : null
  const rim = stadiumRim(s),
    decal = floorContact(s)
  let ground = 0
  const maps = [],
    trails = [],
    tops = [],
    fx = impacts(s),
    scratch = new T.Vector3()
  const platform = new T.Mesh(
    new T.CylinderGeometry(7.05, 6.94, 0.4, 128),
    new T.MeshStandardMaterial({ color: 0x343d46, metalness: 0.78, roughness: 0.37 }),
  )
  platform.position.y = -0.22
  s.add(platform)
  const mat = colorMat(0xffffff, { toneMapped: false })
  const plane = new T.Mesh(new T.CircleGeometry(7.05, 128), mat)
  plane.rotation.x = -Math.PI * 0.5
  s.add(plane)
  const zones = arenaZones(s),
    field = fieldView(s)
  const pieces = new T.Group()
  s.add(pieces)
  const make = (geometry, material, x, y, z) => {
    const m = new T.Mesh(geometry, material)
    s.add(m)
    m.position.set(x, y, z)
    return m
  }
  const geo = new T.RingGeometry(0.965, 1, 64)
  const mark = make(geo, colorMat(0xffffff, { transparent: true, opacity: 0.48 }), 0, 0.035, 0)
  mark.rotation.x = -Math.PI / 2
  mark.scale.setScalar(0.41)
  mark.visible = false
  for (let i = 0; i < 2; i++) {
    const halo = make(new T.RingGeometry(0.91, 0.96, 64), colorMat(0xffffff), 0, 0.055, 0)
    halo.rotation.x = -Math.PI / 2
    trails.push({ halo, contact: decal(), wake: wake(s), attack: attackFx(s) })
  }
  const recoil = new T.Vector2()
  let impactAge = 0,
    shake = 0,
    clock = 0,
    zoom = 0,
    finishTime = 0,
    slowFrames = 0
  const replayCam = new T.PerspectiveCamera(44, 1, 0.1, 100)
  const lines = []
  for (let i = 0; i < 7; i++) {
    const point = (r, t) => new T.Vector3(r * Math.cos(t + i * 1.77), 0.754, r * Math.sin(t + i * 1.77))
    const bend = point(1.48, 0.085)
    lines.push(point(1.16, 0), bend, bend, point(1.94, 0.044))
  }
  const scratchGeo = new T.BufferGeometry().setFromPoints(lines)
  const scratchInk = new T.LineBasicMaterial({ color: 0x1d1415 })
  const markers = []
  function setup(area, id, loadouts) {
    area.replaceChildren(r.domElement)
    ground = id
    rim.reset(id)
    finishTime = 0
    pieces.clear()
    tops.length = 0
    markers.length = 0
    loadouts.forEach((d, i) => {
      const o = top(d.ids, palette(d))
      const cracks = new T.LineSegments(scratchGeo, scratchInk)
      o.children[0].add(cracks)
      trails[i].cracks = cracks
      o.scale.setScalar(0.35)
      pieces.add(o)
      tops.push(o)
      const hue = paints[palette(d)[0]]
      trails[i].hue = hue
      trails[i].halo.material.color.set(hue)
      trails[i].wake.reset(hue)
      trails[i].attack.reset()
      let tag = document.createElement('span')
      tag.className = 'marker'
      tag.innerText = i ? 'CPU' : 'SEN'
      tag.style.setProperty('--hue', hue)
      markers.push(tag)
      area.appendChild(tag)
    })
    mat.map = maps[id] ??= fieldMap(id, touchScale ? 1024 : 1536)
    mat.needsUpdate = true
    fx.reset()
    mark.visible = false
    shake = 0
    zoom = 0
  }
  function cast(ev) {
    if (ev.slot === 'special' && !view.enabled && !prefersQuiet.matches) zoom = 0.065
    if (ev.slot !== 'defense') trails[ev.s.sign === 1 ? 0 : 1].attack.cast(ev)
  }
  function burst(ev) {
    const kick =
      (ev.sling ? 1.4 : 1) * ev.intensity * (ev.kind === 'wall' ? 0.035 : ev.special ? 0.245 : 0.124)
    if (ev.kind === 'wall') rim.contact(ev)
    if (!view.enabled && !prefersQuiet.matches) {
      if (kick >= shake) {
        recoil.set(ev.nx, ev.nz)
        impactAge = 0
        shake = kick
      }
      zoom = Math.min(0.07, Math.max(zoom, kick * 0.29))
    }
    fx.emit(ev)
  }
  function draw(d, dt, target, review = false) {
    const { clientWidth: w, clientHeight: h } = r.domElement
    if (!h || !w) return
    clock += dt
    let res
    if (touchScale) {
      res = touchScale(w, h, d.launched && !review && !d.result ? dt : 0)
    } else {
      if (d.launched && dt > 0) slowFrames = Math.max(0, Math.min(25, slowFrames + (dt > 0.042 ? 1 : -0.05)))
      const budget = slowFrames > 15 ? 740 : slowFrames > 8 ? 980 : 1500
      res = Math.min(devicePixelRatio, 1.5, budget / Math.max(w, h))
    }
    if (r.domElement.width !== Math.floor(w * res) || r.domElement.height !== Math.floor(h * res))
      r.setSize(Math.floor(w * res), Math.floor(h * res), false)
    finishTime = d.result ? finishTime + dt : 0
    const impulse = shake * Math.cos(impactAge * 39)
    const quiet = prefersQuiet.matches
    let camera = view.draw(
      w,
      h,
      quiet ? 0 : impulse * recoil.x,
      quiet ? 0 : zoom,
      quiet ? 0 : impulse * recoil.y,
    )
    impactAge += dt
    rim.update(dt)
    if (review) {
      camera = replayCam
      const x = (d.a.x + d.b.x) / 2,
        z = (d.a.z + d.b.z) / 2
      const distance = Math.max(6, Math.hypot(d.a.x - d.b.x, d.a.z - d.b.z) * 1.42) / Math.min(1, w / h)
      const a = 1.15 + (quiet ? 0 : d.time * 0.48)
      camera.aspect = w / h
      camera.position.set(x + Math.cos(a) * distance, distance * 0.68, z + Math.sin(a) * distance)
      camera.lookAt(x, 0.55, z)
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()
    }
    zoom *= Math.exp(-dt * 8)
    shake *= Math.exp(-dt * 11)
    mark.visible = !!target
    if (target) mark.position.set(target.x, 0.032, target.z)
    ;[d.a, d.b].forEach((p, i) => {
      const m = tops[i],
        tr = trails[i]
      const pose = topPose(p, d.launched ? d.time : quiet ? 0 : clock, finishTime, d.launched, quiet)
      m.position.set(pose.x, pose.y, pose.z)
      m.rotation.set(pose.pitch, pose.yaw, pose.roll, 'ZXY')
      tr.cracks.visible = p.hp[0] <= 50
      if (p.shattered) {
        m.position.set(p.x, 0.565, p.z)
        m.rotation.set(0, p.spin, 0)
        m.children.forEach((layer, j) => {
          const { x, y, z, tilt, yaw } = fragmentPose(j, finishTime)
          layer.position.set(x, y, z)
          layer.rotation.set(tilt, yaw, tilt * 0.43)
        })
      }
      if (p.out) {
        m.position.x += p.vx * finishTime * 0.73
        m.position.z += p.vz * finishTime * 0.73
        m.position.y += 5 * finishTime - 10 * finishTime ** 2
        m.rotation.z += finishTime * 8
      }
      tr.halo.visible = !p.out && !p.shattered
      tr.contact(p, pose, ground, tr.hue, d.launched && !quiet && !review ? d.time : -1)
      tr.halo.position.set(p.x, 0.052, p.z)
      tr.halo.scale.setScalar(p.buff > 0 ? 1.16 + (quiet ? 0 : Math.sin(d.time * 14) * 0.072) : 1)
      tr.attack.update(p, dt)
      tr.wake.update(p, dt, d.launched && !d.result)
      tr.halo.material.color.set(
        p.wind ? 0xff3e42 : p.haste ? 0x6cffdf : p.fury ? 0xffad23 : p.slow > 0 ? 0xa7b8ff : tr.hue,
      )
      const v = scratch.set(pose.x, 1.76 + pose.height, pose.z).project(camera)
      const phase = p.stun > 0 ? (exposed(p) ? 'edge' : 'stun') : undefined
      if (markers[i].dataset.stun !== phase) {
        if (phase) markers[i].dataset.stun = phase
        else delete markers[i].dataset.stun
        markers[i].textContent =
          phase === 'edge' ? (i ? 'VUR!' : 'TEHLİKE') : phase ? 'SERSEM' : i ? 'CPU' : 'SEN'
      }
      markers[i].style.left = (v.x + 1) * 50 + '%'
      markers[i].style.top = (1 - v.y) * 50 + '%'
      markers[i].style.opacity =
        d.result || Math.abs(v.x) > 1 || Math.abs(v.y) > 1 || Math.abs(v.z) > 1 ? 0 : 1
    })
    field(d.field, d.time)
    zones(d, clock)
    fx.tick(dt)
    r.render(s, camera)
  }
  stage = { draw, setup, burst, cast, view, canvas: r.domElement }
  return stage
}
