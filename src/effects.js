import { ringHues } from './attackFx.js'
import * as T from 'three'
import { perfectShield } from './rules.js'
import { clearance } from './kinetics.js'
const up = new T.Vector3(0, 1, 0),
  tmp = new T.Vector3(),
  zAxis = new T.Vector3(0, 0, 1)
const additive = { blending: T.AdditiveBlending, transparent: true, depthWrite: false }
// Soil clumps lose speed quickly. Fine glass splinters skip and ice slides.
const surfaces = [
  { hot: 0xffbe68, chip: 0xca8351, drag: 3.4, rebound: 0.14, aspect: 0.76 },
  { hot: 0xb0fff6, chip: 0xc8fff7, drag: 1.9, rebound: 0.41, aspect: 0.33 },
  { hot: 0xb4e7ff, chip: 0xd1faff, drag: 1.1, rebound: 0.25, aspect: 0.57 },
]

function glowTexture() {
  const size = 64
  const pixels = new Uint8Array(size * size * 4).fill(255)
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) + 0.5) / size - 0.5
    const y = (Math.floor(i / size) + 0.5) / size - 0.5
    const r2 = (x * x + y * y) * 4
    pixels[i * 4 + 3] = Math.round(255 * (0.77 * Math.exp(-15 * r2) + 0.23 * Math.exp(-4 * r2)))
  }
  const map = new T.DataTexture(pixels, size, size)
  map.magFilter = map.minFilter = T.LinearFilter
  map.needsUpdate = true
  return map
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
  const circle = new T.RingGeometry(0.963, 1, 80)
  const fan = new T.RingGeometry(0.938, 1, 36, 1, -1.12, 2.24)
  const ring = new T.Mesh(circle, new T.MeshBasicMaterial(additive))
  const echo = new T.Mesh(circle, new T.MeshBasicMaterial(additive))
  for (const m of [ring, echo]) {
    m.rotation.x = -Math.PI / 2
    m.position.y = 0.051
    root.add(m)
  }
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
    particles = Array.from({ length: spark.count }, () => ({ color: new T.Color() })),
    bits = Array.from({ length: chips.count }, () => ({ color: new T.Color() }))
  for (const pool of [spark, chips]) {
    pool.frustumCulled = false
    pool.instanceMatrix.setUsage(T.DynamicDrawUsage)
    pool.setColorAt(0, particles[0].color)
    pool.instanceColor.setUsage(T.DynamicDrawUsage)
    root.add(pool)
  }
  // Derive cosmetic variation from the recorded point of contact so sparks match in replay.
  let seed
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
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
        reach = (1 + random() * 0.9) * strength
      let x = 0,
        y = 0.7,
        z = 0
      for (let k = 1; k <= 9; k++) {
        positions.setXYZ(i++, x, y, z)
        const u = k / 9,
          offset = 0.48 * (random() - 0.5)
        x = reach * u * Math.cos(dir) + offset * Math.sin(dir)
        z = reach * u * Math.sin(dir) - offset * Math.cos(dir)
        y = 0.75 + Math.sin(u * Math.PI) * 0.5 + random() * 0.21
        positions.setXYZ(i++, x, y, z)
      }
    }
    positions.needsUpdate = true
  }
  let elapsed = 0,
    strength = 0,
    scale = 1,
    sparkCount = 0,
    chipCount = 0,
    surface,
    wall = false,
    accent = false
  root.visible = false
  function start(event) {
    const { x, z, nx, nz, intensity: k, special, ground } = event
    seed = Math.round(42991 * x + 72383 * z + k * 1000)
    wall = event.kind === 'wall'
    surface = surfaces[ground]
    const parry = !!event.parried
    accent = parry || event.critical
    elapsed = 0
    strength = (0.32 + 0.68 * k) * (wall ? 0.56 : special ? 1.3 : event.boosted ? 1.12 : 1)
    scale = 0.44 + strength * 0.94 + (accent ? 0.13 : 0)
    root.position.set(x, 0, z)
    root.visible = true
    const hue =
      event.shield && parry
        ? 0xffcf58
        : event.blocked
          ? 0x55eaff
          : event.boosted && !special
            ? 0xff5721
            : (ringHues[event.ability] ?? [0xff7a19, 0x5efff3, 0x8bdfff][ground])
    // The contact normal points from player A to B. Deflection travels back toward the attacker.
    const angle = Math.atan2(nz, nx) + (event.parried?.sign === 1 || event.shield?.sign === -1 ? Math.PI : 0)
    const directional = wall || parry || !!event.shield
    ring.geometry = echo.geometry = directional ? fan : circle
    ring.rotation.z = echo.rotation.z = -angle
    ring.material.color.set(event.sling && !event.shield ? 0xffd655 : hue)
    echo.material.color.set(parry ? 0xffedb1 : 0xffb451)
    echo.visible = false
    flash.material.color.set(event.blocked || special ? hue : surface.hot)
    streak.material.color.set(event.blocked ? 0xe5fcff : 0xfff6dd)
    streak.material.rotation = Math.PI / 2 - angle
    bolts.visible = event.ability === 3
    if (bolts.visible) lightning(angle, strength)
    sparkCount = Math.min(particles.length, Math.round(8 + 34 * strength + (accent ? 9 : 0)))
    for (let j = 0; j < sparkCount; j++) {
      const p = particles[j]
      const spread = (random() + random() - 1) * (directional ? 1.36 : 1.84)
      const a = angle + (directional ? 0 : j % 2 ? Math.PI / 2 : -Math.PI / 2) + spread
      const speed = (2 + random() * 7.5) * (0.64 + strength * 0.62)
      p.vx = Math.cos(a) * speed
      p.vz = Math.sin(a) * speed
      p.vy = random() * 5.5 + 0.3
      p.life = 0.16 + random() * 0.36
      p.thickness = 0.65 + random() * 0.92
      p.length = (0.19 + speed * 0.027) * (accent ? 1.22 : 1)
      p.color.set(j % 3 ? (event.blocked ? hue : surface.hot) : j % 2 ? 0xffffff : hue).multiplyScalar(1.7)
    }
    chipCount = Math.min(bits.length, Math.ceil((event.blocked ? 5 : 13) * strength))
    for (let j = 0; j < chipCount; j++) {
      const p = bits[j]
      const a = angle + (random() - 0.5) * (directional ? 2.6 : Math.PI * 2)
      const v = random() * 5 + 1
      p.vx = Math.cos(a) * v
      p.vz = Math.sin(a) * v
      p.vy = random() * 3.85 + 1
      p.r = 0.5 + random()
      p.color.set(surface.chip).multiplyScalar(0.5 + 0.65 * random())
      // Solve first ground contact once, then allow one small material-dependent hop.
      p.land = (p.vy + Math.sqrt(p.vy * p.vy + 4)) / 20
      p.rebound = (20 * p.land - p.vy) * surface.rebound
    }
  }
  function scatter(mesh, items, count, t) {
    const isSpark = mesh === spark
    const drag = isSpark ? 2.4 : surface.drag
    const slowdown = Math.exp(-drag * t),
      dist = (1 - slowdown) / drag
    let n = 0
    for (let i = 0; i < count; i++) {
      const p = items[i]
      if (isSpark) {
        const y = 0.64 + p.vy * t - 10 * t * t
        if (t >= p.life || y < 0.03) continue
        dummy.position.set(p.vx * dist, y, p.vz * dist)
        tmp.set(p.vx * slowdown, p.vy - 20 * t, p.vz * slowdown).normalize()
        dummy.quaternion.setFromUnitVectors(zAxis, tmp)
        const falloff = 1 - t / p.life,
          w = p.thickness * falloff
        dummy.scale.set(w, w, p.length * falloff)
      } else {
        const age = t - p.land
        if (age > p.rebound / 10) continue
        const y = age < 0 ? 0.13 + p.vy * t - 10 * t * t : 0.03 + p.rebound * age - 10 * age * age
        dummy.position.set(p.vx * dist, y, p.vz * dist)
        dummy.rotation.set(p.vx * t * 3, p.vz * t * 2, t * 8)
        dummy.scale.set(p.r, p.r * surface.aspect, p.r * 0.72)
      }
      dummy.updateMatrix()
      mesh.setColorAt(n, p.color)
      mesh.setMatrixAt(n++, dummy.matrix)
    }
    mesh.count = n
    mesh.visible = n > 0
    if (n) mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
  }
  function tick(dt) {
    if (!root.visible) return
    const t = elapsed
    elapsed += dt
    if (t > 0.67) {
      root.visible = false
      return
    }
    if (bolts.visible) {
      bolts.material.opacity = Math.max(0, 1 - t / 0.255) * (0.85 + 0.15 * Math.cos(t * 100))
      bolts.visible = t < 0.255
    }
    flash.position.y = streak.position.y = 0.64
    flash.visible = t < 0.22
    streak.visible = t < 0.14
    const peak = Math.min(strength, 1)
    flash.material.opacity = Math.max(0, 1 - t / 0.22) ** 2 * peak
    streak.material.opacity = Math.max(0, 1 - t / 0.14) * peak
    const diameter = (1.92 + 2 * t) * scale
    flash.scale.set(diameter, diameter, 1)
    streak.scale.set((3.5 + 7 * t) * scale, 0.24 * scale, 1)
    ring.visible = t < 0.34
    ring.scale.setScalar((0.29 + 2.15 * (1 - Math.exp(-t * 7))) * scale)
    ring.material.opacity = Math.max(0, 1 - t / 0.34) ** 1.5 * (wall ? 0.44 : 0.73)
    echo.visible = accent && t > 0.05 && t < 0.42
    if (echo.visible) {
      echo.scale.setScalar((0.23 + 1.86 * (1 - Math.exp(-7 * (t - 0.05)))) * scale)
      echo.material.opacity = 0.4 * (1 - (t - 0.05) / 0.37) ** 2
    }
    scatter(spark, particles, sparkCount, t)
    scatter(chips, bits, chipCount, t)
    chips.material.opacity = Math.max(0, 1 - t / 0.63)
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
  const shell = new T.LineSegments(
    new T.EdgesGeometry(new T.IcosahedronGeometry(1.13, 1)),
    new T.LineBasicMaterial({ ...additive, color: 0x36ceff }),
  )
  const bubble = new T.Mesh(
    new T.SphereGeometry(1.126, 32, 18),
    // Keep the top readable behind the shield. Light gathers at grazing angles.
    new T.ShaderMaterial({
      ...additive,
      uniforms: { tint: { value: shell.material.color } },
      vertexShader: `
        varying float rim;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.0);
          vec3 view = isOrthographic ? vec3(0., 0., 1.) : normalize(-eye.xyz);
          float cosine = abs(dot(normalize(normalMatrix * normal), view));
          rim = pow(max(0., 1. - cosine), 2.3);
          gl_Position = projectionMatrix * eye;
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying float rim;
        void main() {
          gl_FragColor = vec4(tint, 0.045 + 0.84 * rim);
          #include <colorspace_fragment>
        }`,
    }),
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
    max = 30,
    lifetime = 0.285,
    profile = [0, 0.37, 0.87, 0.37, 0],
    stride = profile.length
  const pos = new T.BufferAttribute(new Float32Array(max * stride * 3), 3).setUsage(T.DynamicDrawUsage),
    color = new T.BufferAttribute(new Float32Array(max * stride * 4), 4).setUsage(T.DynamicDrawUsage)
  const ix = []
  for (let k = 0; k < max - 1; k++) {
    for (let j = 0; j < stride - 1; j++) {
      const a = k * stride + j
      ix.push(a, a + 1, a + stride, a + stride, a + 1, a + stride + 1)
    }
  }
  ribbon.setIndex(ix)
  ribbon.setAttribute('position', pos)
  ribbon.setAttribute('color', color)
  const trail = new T.Mesh(
    ribbon,
    new T.MeshBasicMaterial({ ...additive, vertexColors: true, side: T.DoubleSide, forceSinglePass: true }),
  )
  trail.frustumCulled = false
  scene.add(trail)
  const samples = Array.from({ length: max }, () => ({})),
    tint = new T.Color()
  let size = 0,
    sampleClock = 0
  function reset(hue) {
    tint.set(hue)
    size = sampleClock = 0
    trail.visible = false
    group.visible = false
    arcs.forEach((m) => m.material.color.copy(tint))
  }
  function update(p, dt, moving) {
    const power = p.buff > 0 || p.sling > 0 ? 1.5 : 1
    const airborne = clearance(p)
    group.position.set(p.x, 0.71 + airborne, p.z)
    group.rotation.y = p.spin * 0.34
    group.visible = moving && !p.out && p.energy > 0
    group.scale.setScalar(p.buff ? 1.12 : 1)
    shell.visible = bubble.visible =
      p.active === 'shield' || p.active === 'anchor' || (p.active === 'ring' && p.index === 2)
    const perfect = perfectShield(p)
    shell.material.color.set(perfect ? 0xffca40 : p.active === 'anchor' ? 0x3cffce : 0x44cdff)
    shell.material.opacity = perfect ? 0.54 : 0.23 + 0.06 * Math.sin(15 * p.buff)
    arcs.forEach((m, i) => {
      m.material.opacity = Math.min(1, (1 - i * 0.22) * Math.min(1, p.rpm / 490) * power)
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
    for (let i = 0; i < size; i++) samples[i].age += dt
    while (size && samples[size - 1].age > lifetime) size--
    if (group.visible) {
      // Recycle vertices and cap history sampling so high-refresh displays retain the same lifespan.
      sampleClock += dt
      if (!size || sampleClock >= 1 / 90) {
        samples.unshift(samples.pop())
        size = Math.min(max, size + 1)
        sampleClock = 0
      }
      const head = samples[0]
      head.x = p.x
      head.z = p.z
      head.y = 0.048 + airborne
      head.age = 0
      head.power = power * Math.min(1, Math.hypot(p.vx, p.vz) / 6)
    }
    trail.visible = size > 1
    if (!trail.visible) return
    for (let i = 0; i < size; i++) {
      const q = samples[i],
        end = samples[Math.min(i + 1, size - 1)],
        start = samples[Math.max(0, i - 1)]
      const life = 1 - q.age / lifetime
      tmp
        .set(end.x - start.x, 0, end.z - start.z)
        .cross(up)
        .normalize()
        .multiplyScalar(0.52 * life * q.power)
      for (let j = 0; j < stride; j++) {
        const direction = (2 * j) / (stride - 1) - 1,
          idx = stride * i + j
        pos.setXYZ(idx, q.x + tmp.x * direction, q.y, q.z + tmp.z * direction)
        const glint = direction === 0 ? 0.08 : 0
        color.setXYZW(
          idx,
          tint.r + glint,
          tint.g + glint,
          tint.b + glint,
          Math.min(1, profile[j] * life * life * q.power),
        )
      }
    }
    pos.needsUpdate = true
    color.needsUpdate = true
    ribbon.setDrawRange(0, (size - 1) * (stride - 1) * 6)
  }
  return { reset, update }
}
