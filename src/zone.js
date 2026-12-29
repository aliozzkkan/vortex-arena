import * as T from 'three'
import { exposed, edge, R, stunDuration } from './duel.js'
import { zone, inside, isOrbit } from './motion.js'

const TAU = 2 * Math.PI,
  segments = 160
const mint = 0x42fbbc,
  gold = 0xffc748,
  coral = 0xff7859
export function arenaZones(scene) {
  function add(geometry, color, y, opacity, glow = false) {
    const mesh = new T.Mesh(
      geometry,
      new T.MeshBasicMaterial({
        color,
        opacity,
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
        blending: glow ? T.AdditiveBlending : T.NormalBlending,
      }),
    )
    mesh.position.y = y
    scene.add(mesh)
    return mesh
  }
  function arc(r, width, y, color, opacity, glow = false) {
    const g = new T.RingGeometry(r - width, r, segments).rotateX(-Math.PI / 2)
    return add(g, color, y, opacity, glow)
  }
  const fill = arc(zone.radius, zone.radius - 0.001, 0.007, mint, 0.12)
  const centerRim = arc(zone.radius, 0.045, 0.018, mint, 0.86)
  const progress = arc(zone.radius + 0.105, 0.085, 0.02, mint, 1, true)
  const ripple = arc(zone.radius, 0.04, 0.026, mint, 0.8, true)
  const ticks = new T.InstancedMesh(
    new T.BoxGeometry(0.026, 0.024, 0.105),
    new T.MeshBasicMaterial({ color: mint, transparent: true, opacity: 0.84 }),
    40,
  )
  const dummy = new T.Object3D()
  for (let i = 0; i < 40; i++) {
    const t = (i * TAU) / 40
    dummy.position.set(Math.sin(t) * 1.66, 0.022, Math.cos(t) * 1.66)
    dummy.rotation.y = t
    dummy.updateMatrix()
    ticks.setMatrixAt(i, dummy.matrix)
  }
  scene.add(ticks)
  const tracks = [zone.inner, zone.outer].map((r) => arc(r, 0.025, 0.013, gold, 0.4))
  const danger = arc(R + 0.72, R + 0.72 - edge, 0.011, 0xff243a, 0.17)
  const boundary = arc(edge, 0.055, 0.029, 0xff4356, 0.8)
  const countdown = arc(1.2, 0.105, 0.11, gold, 1)
  const rings = [arc(5.55, 0.071, 0.022, gold, 0.97), arc(5.44, 0.052, 0.025, coral, 0.93)]
  const halos = [0, 1].map(() => arc(1.1, 0.07, 0.08, gold, 0.94, true))
  const dots = new T.InstancedMesh(
    new T.OctahedronGeometry(0.037),
    new T.MeshBasicMaterial({
      color: mint,
      transparent: true,
      opacity: 0.92,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    26,
  )
  dots.frustumCulled = false
  scene.add(dots)
  function update(duel, t) {
    const { a, b } = duel
    const holder = a.capture > 0 ? a : b.capture > 0 ? b : null
    const contested = inside(a) && inside(b)
    const color = contested ? 0xffa236 : holder === b ? coral : mint
    const owned = holder?.stationed
    const pulse = (t * 1.2) % 1
    for (const m of [fill, centerRim, progress, ripple, ticks, dots]) m.material.color.set(color)
    progress.geometry.setDrawRange(0, Math.floor((holder?.capture || 0) * segments) * 6)
    fill.material.opacity = (owned ? 0.32 : holder ? 0.17 : 0.075) + Math.sin(t * 4) * 0.034
    ripple.visible = !!owned
    ripple.scale.setScalar(1 + 0.46 * pulse)
    ripple.material.opacity = 1 - pulse
    ticks.rotation.y = t * (owned ? 0.65 : 0.09)
    dots.visible = !!owned
    if (owned) {
      for (let i = 0; i < 26; i++) {
        const k = (t * 1.35 + i * 0.619) % 1,
          angle = t * 0.81 + i * 2.39
        dummy.position.set(Math.cos(angle) * 1.23, 0.1 + k * 1.48, Math.sin(angle) * 1.23)
        dummy.scale.set(1 - k, 2.6 * (1 - k), 1 - k)
        dummy.updateMatrix()
        dots.setMatrixAt(i, dummy.matrix)
      }
      dots.instanceMatrix.needsUpdate = true
    }
    for (const m of tracks) m.visible = !a.stun && !b.stun && (isOrbit(a.route) || a.lap > 0.22)
    const stunned = a.stun > 0 ? a : b.stun > 0 ? b : null
    danger.visible = boundary.visible = countdown.visible = !!stunned && !duel.result
    if (danger.visible) {
      const open = exposed(stunned)
      const beat = Math.sin(t * 19)
      danger.material.opacity = (open ? 0.32 : 0.15) + 0.055 * beat
      boundary.material.opacity = 0.85 + beat * 0.15
      countdown.position.set(stunned.x, 0.11, stunned.z)
      countdown.material.color.set(open ? 0xff3344 : gold)
      countdown.geometry.setDrawRange(0, Math.ceil((stunned.stun / stunDuration) * segments) * 6)
    }
    ;[a, b].forEach((p, i) => {
      const r = rings[i],
        halo = halos[i]
      r.visible = !stunned && p.lap > 0.025 && (isOrbit(p.route) || p.lap > 0.22)
      r.geometry.setDrawRange(0, Math.floor(p.lap * segments) * 6)
      r.rotation.y = -Math.atan2(p.z, p.x) - (p.winding < 0 ? p.lap * TAU : 0)
      halo.visible = !p.stun && !p.out && (p.sling > 0 || p.braking > 0 || !!p.intent)
      halo.position.set(p.x, 0.08, p.z)
      halo.scale.setScalar(1.08 + Math.sin(t * 17) * 0.1)
      halo.material.color.set(p.intent ? 0xff2c18 : p.braking > 0 ? coral : gold)
    })
  }
  return update
}
