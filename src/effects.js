import { ringHues } from './attackFx.js'
import * as T from 'three'
import { perfectShield } from './rules.js'
const up = new T.Vector3(0, 1, 0),
  tmp = new T.Vector3(),
  zAxis = new T.Vector3(0, 0, 1)
const additive = { blending: T.AdditiveBlending, transparent: true, depthWrite: false }
function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [pos, a] of [
    [0, 1],
    [0.13, 0.97],
    [0.26, 0.55],
    [0.48, 0.17],
    [0.8, 0.05],
    [1, 0],
  ])
    g.addColorStop(pos, 'rgba(255,255,255,' + a + ')')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(canvas)
}
function emitter(scene, map) {
  const root = new T.Group()
  scene.add(root)
  function sprite() {
    const m = new T.Sprite(new T.SpriteMaterial({ ...additive, map, depthTest: false }))
    m.renderOrder = 4
    root.add(m)
    return m
  }
  const flash = sprite(),
    streak = sprite()
  const ring = new T.Mesh(
    new T.RingGeometry(0.95, 1, 80),
    new T.MeshBasicMaterial({ ...additive, side: T.DoubleSide }),
  )
  ring.rotation.x = -Math.PI / 2
  ring.position.y = 0.051
  root.add(ring)
  const spark = new T.InstancedMesh(
    new T.BoxGeometry(0.021, 0.021, 1),
    new T.MeshBasicMaterial({ ...additive }),
    64,
  )
  const chips = new T.InstancedMesh(
    new T.OctahedronGeometry(0.065),
    new T.MeshBasicMaterial({ transparent: true, depthWrite: false }),
    20,
  )
  const dummy = new T.Object3D(),
    particles = [],
    bits = []
  for (const pool of [spark, chips]) {
    pool.frustumCulled = false
    root.add(pool)
  }
  // Small branches spread from the two sides of a lightning strike.
  const positions = new T.BufferAttribute(new Float32Array(6 * 9 * 2 * 3), 3)
  const bolts = new T.LineSegments(
    new T.BufferGeometry().setAttribute('position', positions),
    new T.LineBasicMaterial({ ...additive, color: 0xbdeaff }),
  )
  bolts.frustumCulled = false
  root.add(bolts)
  function lightning(angle, strength) {
    let i = 0
    for (let branch = 0; branch < 6; branch++) {
      const dir = angle + (branch * Math.PI) / 3,
        reach = (1 + Math.random() * 0.9) * strength
      let x = 0,
        y = 0.7,
        z = 0
      for (let k = 1; k <= 9; k++) {
        positions.setXYZ(i++, x, y, z)
        const u = k / 9,
          offset = 0.48 * (Math.random() - 0.5)
        x = reach * u * Math.cos(dir) + offset * Math.sin(dir)
        z = reach * u * Math.sin(dir) - offset * Math.cos(dir)
        y = 0.75 + Math.sin(u * Math.PI) * 0.5 + Math.random() * 0.21
        positions.setXYZ(i++, x, y, z)
      }
    }
    positions.needsUpdate = true
  }
  let elapsed = 0,
    strength = 0,
    scale = 1,
    wall = false
  root.visible = false
  function start(event) {
    const { x, z, nx, nz, intensity: k, special, ground } = event
    wall = event.kind === 'wall'
    elapsed = 0
    strength = (0.32 + 0.68 * k) * (wall ? 0.56 : special ? 1.36 : event.boosted ? 1.16 : 1)
    root.position.set(x, 0, z)
    root.visible = true
    const hue =
      event.shield && event.parried
        ? 0xffcf58
        : event.blocked
          ? 0x55eaff
          : event.boosted && !special
            ? 0xff5721
            : (ringHues[event.ability] ?? [0xff7a19, 0x5efff3, 0x8bdfff][ground])
    ring.material.color.set(event.sling && !event.shield ? 0xffd655 : hue)
    flash.material.color.set(special ? hue : ground === 0 ? 0xffae41 : 0xc3faff)
    streak.material.color.set(0xfff6dd)
    streak.material.rotation = Math.atan2(-nz, nx) * 0.14
    particles.length = 0
    bits.length = 0
    const angle = Math.atan2(nz, nx)
    bolts.visible = event.ability === 3
    if (bolts.visible) lightning(angle, strength)
    const count = Math.min(64, Math.round(12 + 38 * strength))
    for (let j = 0; j < count; j++) {
      const a = angle + (wall ? 0 : j % 2 ? Math.PI / 2 : -Math.PI / 2) + (Math.random() - 0.5) * 2.91
      const speed = (2 + Math.random() * 7.5) * (0.64 + strength * 0.62)
      particles.push({
        vx: Math.cos(a) * speed,
        vz: Math.sin(a) * speed,
        vy: Math.random() * 5.5 + 0.3,
        life: 0.16 + Math.random() * 0.4,
        thickness: 0.58 + Math.random() * 0.87,
      })
      spark.setColorAt(j, new T.Color(j % 3 ? 0xffcf7e : j % 2 ? 0xffffff : hue).multiplyScalar(1.9))
    }
    spark.instanceColor.needsUpdate = true
    scale = 0.55 + strength
    const n = Math.min(20, Math.ceil(15 * strength))
    for (let j = 0; j < n; j++) {
      const a = Math.random() * Math.PI * 2,
        v = Math.random() * 5 + 1
      bits.push({
        vx: Math.cos(a) * v,
        vz: Math.sin(a) * v,
        vy: Math.random() * 3.85 + 1,
        r: 0.5 + Math.random(),
      })
      chips.setColorAt(
        j,
        new T.Color([0xca8351, 0xc8fff7, 0xd1faff][ground]).multiplyScalar(0.45 + 0.65 * Math.random()),
      )
    }
    chips.instanceColor.needsUpdate = true
  }
  function tick(dt) {
    if (!root.visible) return
    const t = elapsed
    elapsed += dt
    if (t > 0.63) {
      root.visible = false
      return
    }
    if (bolts.visible) {
      bolts.material.opacity = Math.max(0, 1 - t / 0.255) * (0.85 + 0.15 * Math.cos(t * 100))
      bolts.visible = t < 0.255
    }
    for (const f of [flash, streak]) {
      f.position.y = 0.64
      f.material.opacity = Math.max(0, 1 - t / (f === flash ? 0.24 : 0.145)) * Math.min(strength, 1)
      f.scale.set(f === streak ? 5 * scale : 2.14 * scale, f === streak ? 0.29 * scale : 2.14 * scale, 1)
    }
    ring.scale.setScalar((0.29 + 2.15 * (1 - Math.exp(-t * 7))) * scale)
    ring.material.opacity = Math.max(0, 1 - t / 0.36) * 0.76
    for (const [mesh, items] of [
      [spark, particles],
      [chips, bits],
    ]) {
      const isSpark = mesh === spark
      let n = 0
      for (const p of items) {
        const y = (isSpark ? 0.64 : 0.13) + p.vy * t - 10 * t * t
        if (y < 0.03 || (isSpark && t >= p.life)) continue
        const dist = (1 - Math.exp(-t * 2.4)) * 0.417
        dummy.position.set(p.vx * dist, y, p.vz * dist)
        if (isSpark) {
          tmp.set(p.vx, p.vy - 20 * t, p.vz).normalize()
          dummy.quaternion.setFromUnitVectors(zAxis, tmp)
          const falloff = 1 - t / p.life,
            w = p.thickness * falloff
          dummy.scale.set(w, w, (0.16 + 0.32 * strength) * falloff)
        } else {
          dummy.rotation.set(p.vx * t * 3, p.vz * t * 2, t * 8)
          dummy.scale.set(p.r, p.r * 0.51, p.r * 0.76)
        }
        dummy.updateMatrix()
        mesh.setMatrixAt(n++, dummy.matrix)
      }
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
    }
    chips.material.opacity = Math.max(0, 1 - t / 0.57)
  }
  return {
    start,
    tick,
    reset() {
      root.visible = false
    },
  }
}
export function impacts(scene) {
  const map = glowTexture()
  const pool = Array.from({ length: 4 }, () => emitter(scene, map))
  let i = 0
  return {
    emit(e) {
      pool[i++ % pool.length].start(e)
    },
    tick(dt) {
      pool.forEach((p) => p.tick(dt))
    },
    reset() {
      pool.forEach((p) => p.reset())
    },
  }
}
// Variable-width trails are generated from actual arena positions, independent of frame rate.
export function wake(scene) {
  const group = new T.Group()
  scene.add(group)
  const shell = new T.Mesh(
    new T.IcosahedronGeometry(1.13, 1),
    new T.MeshBasicMaterial({ ...additive, wireframe: true, color: 0x36ceff }),
  )
  const bubble = new T.Mesh(
    new T.SphereGeometry(1.126, 24, 12),
    new T.MeshBasicMaterial({ ...additive, color: 0x32ceff, opacity: 0.17 }),
  )
  group.add(shell, bubble)
  const arcs = Array.from({ length: 3 }, (_, i) => {
    const geo = new T.RingGeometry(0.94 + i * 0.053, 0.955 + i * 0.053, 46, 1, i * 2.094, 1.46)
    const m = new T.Mesh(geo, new T.MeshBasicMaterial({ ...additive, side: T.DoubleSide }))
    m.rotation.x = -Math.PI / 2
    group.add(m)
    return m
  })
  const ribbon = new T.BufferGeometry(),
    max = 24
  const pos = new T.BufferAttribute(new Float32Array(max * 6), 3),
    color = new T.BufferAttribute(new Float32Array(max * 6), 3)
  const ix = []
  for (let k = 0; k < max - 1; k++) {
    const a = k * 2
    ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
  }
  ribbon.setIndex(ix)
  ribbon.setAttribute('position', pos)
  ribbon.setAttribute('color', color)
  const trail = new T.Mesh(
    ribbon,
    new T.MeshBasicMaterial({ ...additive, vertexColors: true, side: T.DoubleSide }),
  )
  trail.frustumCulled = false
  scene.add(trail)
  const samples = [],
    tint = new T.Color()
  function reset(hue) {
    tint.set(hue)
    samples.length = 0
    trail.visible = false
    group.visible = false
    arcs.forEach((m) => m.material.color.copy(tint))
  }
  function update(p, dt, moving) {
    const power = p.buff > 0 || p.sling > 0 ? 1.5 : 1
    group.position.set(p.x, 0.71, p.z)
    group.rotation.y = p.spin * 0.34
    group.visible = moving && !p.out && p.energy > 0
    group.scale.setScalar(p.buff ? 1.12 : 1)
    shell.visible = bubble.visible =
      p.active === 'shield' || p.active === 'anchor' || (p.active === 'ring' && p.index === 2)
    const perfect = perfectShield(p)
    shell.material.color.set(perfect ? 0xffca40 : p.active === 'anchor' ? 0x3cffce : 0x44cdff)
    shell.material.opacity = perfect ? 0.86 : 0.4 + 0.17 * Math.sin(15 * p.buff)
    bubble.material.color.set(perfect ? 0xffb119 : 0x32ceff)
    arcs.forEach((m, i) => {
      m.material.opacity = (1 - i * 0.22) * Math.min(1, p.rpm / 490) * power
      m.material.color.set(
        perfect
          ? 0xffdf73
          : shell.visible
            ? 0x65faff
            : p.sling > 0
              ? 0xffd252
              : p.stationed
                ? 0x4fffc0
                : p.chasing
                  ? 0xff8a35
                  : p.slow > 0
                    ? 0x9ab7ef
                    : tint,
      )
    })
    for (const q of samples) q.age += dt
    if (group.visible) samples.unshift({ x: p.x, z: p.z, age: 0 })
    while (samples.length > max || samples.at(-1)?.age > 0.285) samples.pop()
    trail.visible = samples.length > 1
    if (!trail.visible) return
    for (let i = 0; i < samples.length; i++) {
      const q = samples[i],
        end = samples[Math.min(i + 1, samples.length - 1)],
        start = samples[Math.max(0, i - 1)]
      const life = (1 - q.age / 0.285) * (1 - i / max)
      tmp
        .set(end.x - start.x, 0, end.z - start.z)
        .cross(up)
        .normalize()
        .multiplyScalar(0.5 * life * power)
      for (let j = 0; j < 2; j++) {
        const direction = j ? 1 : -1,
          idx = 2 * i + j
        pos.setXYZ(idx, q.x + tmp.x * direction, 0.048, q.z + tmp.z * direction)
        const brightness = 0.89 * power * life
        color.setXYZ(idx, tint.r * brightness, tint.g * brightness, tint.b * brightness)
      }
    }
    pos.needsUpdate = true
    color.needsUpdate = true
    ribbon.setDrawRange(0, (samples.length - 1) * 6)
  }
  return { reset, update }
}
