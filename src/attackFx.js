import * as T from 'three'
export const ringHues = [
  0xffae29, 0xff396c, 0x67ffce, 0x91acff, 0x78efff, 0xf27bff, 0x9efe41, 0xff4830, 0x3effdc, 0xffcf50,
]

const tau = 2 * Math.PI
const segments = 36
// Each energy blade tapers to a point. Its hot outer rim fades to a translucent inner edge.
function ribbon() {
  const geometry = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(segments * 9), 3)
  const colors = new T.BufferAttribute(new Float32Array(segments * 9), 3)
  position.setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position', position)
  geometry.setAttribute('color', colors)
  const indices = []
  for (let i = 0; i < segments - 1; i++) {
    for (const k of [3 * i, 3 * i + 1]) indices.push(k, k + 1, k + 3, k + 3, k + 1, k + 4)
  }
  geometry.setIndex(indices)
  const m = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({
      transparent: true,
      vertexColors: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  m.frustumCulled = false
  return m
}

export function attackFx(scene) {
  const root = new T.Group()
  const bands = Array.from({ length: 6 }, ribbon)
  root.add(...bands)
  scene.add(root)
  const tint = new T.Color()
  let age, style, count, angle, x, z, duration
  function reset() {
    root.visible = false
  }
  reset()
  function cast(event) {
    style = event.slot === 'special' ? event.s.index : event.move.id
    if (style === 'feint') style = 'rush'
    tint.set(
      { combo: 0xffc836, dodge: 0x4fffee, breaker: 0xff3648 }[style] ??
        ringHues[style] ??
        (style === 'rush' ? 0xff8639 : 0xffd276),
    )
    count =
      style === 4 || style === 9
        ? 6
        : style === 5 || style === 0
          ? 4
          : style === 'shove' || style === 6 || style === 3
            ? 3
            : 2
    angle = event.angle
    x = event.x
    z = event.z
    age = 0
    duration = event.slot === 'special' ? 0.68 : 0.45
    root.visible = true
    bands.forEach((m, j) => {
      m.visible = j < count
      if (!m.visible) return
      const { color } = m.geometry.attributes
      for (let i = 0; i < segments; i++) {
        const f = Math.sin((i / (segments - 1)) * Math.PI) ** 0.5
        color.setXYZ(i * 3, 0, 0, 0)
        color.setXYZ(i * 3 + 1, f * tint.r * 1.7, f * tint.g * 1.7, f * tint.b * 1.7)
        color.setXYZ(i * 3 + 2, f * (tint.r + 0.64), f * (tint.g + 0.64), f * (tint.b + 0.64))
      }
      color.needsUpdate = true
    })
  }
  // Keep the attack's bearing at contact, including when a short dash hits in the same frame.
  function update(p, dt) {
    if (!root.visible) return
    if (age >= duration) return reset()
    const t = age / duration
    age += dt
    if (p.chasing || style === 2 || style === 'breaker' || style === 'dodge' || style === 'combo') {
      x = p.x
      z = p.z
      if (p.chasing) angle = Math.atan2(p.vz, p.vx)
    }
    root.position.set(x, 0, z)
    root.rotation.y = -angle
    for (let j = 0; j < count; j++) {
      const m = bands[j],
        pos = m.geometry.attributes.position
      const side = j % 2 ? 1 : -1,
        phase = (tau * j) / count
      m.material.opacity = Math.min(1, (1 - t) * 2.1)
      for (let i = 0; i < segments; i++) {
        const u = i / (segments - 1),
          v = 1 - u
        let theta = phase + t * 6 - u * 2,
          r = 1 + t * 0.75,
          y = 0.6,
          width = 0.26
        switch (style) {
          case 'combo':
            r = 0.87 + t * 1.6
            theta = phase + u * 3.1 + 7 * t
            y = 0.18 + u * 1.22
            break
          case 'breaker':
            r = 0.88 + t * 0.56
            theta = side * (u * 3.14 + t * 4)
            y = 0.35 + 0.96 * v
            break
          case 'dodge':
            r = 1 + u * 2
            theta = Math.PI + side * (0.2 + 0.65 * u)
            y = 0.18 + 0.45 * u
            break
          case 'rush': // swept wings
            theta = side * (0.19 + u * 2.7 + t * 0.68)
            r = 1.08 + u * u * 1.64 + t * 0.38
            y = 0.32 + 0.59 * u
            break
          case 'shove': {
            // staggered pressure waves
            const wave = Math.max(0, t - j * 0.14)
            theta = (u - 0.5) * 2.83
            r = 0.9 + wave * 2
            y = 0.16 + j * 0.18
            width = 0.25
            break
          }
          case 0: // fiery comet tail
            theta = Math.PI + side * (0.95 - u * 0.78)
            y = 0.42 + Math.floor(j / 2) * 0.31 + 0.22 * Math.sin(9 * t + u * 4)
            r = 1 + u * (3 - j * 0.42) + t * 0.35
            break
          case 1: // scissors closing over the contact point
            theta = side * ((u - 0.46) * 2.56 + 0.67 - 2 * t)
            y = 0.4 + (side * (u - 0.5) + 0.5) * 0.46
            r = 1.15 + t * 0.75
            width = 0.42
            break
          case 2:
            theta = phase + u * 2.7 + t * 8
            y = 0.76 + 0.5 * Math.sin(theta)
            r = 1.24
            break
          case 3: // angular lightning forks
            theta = side * (0.14 + j * 0.27 + u * 2.5) + Math.sin(Math.round(u * 8) * 16 + j + t * 22) * 0.17
            r = 1 + u * 1.54
            width = 0.16
            break
          case 4:
            theta = phase + 0.24 * v + t * 1.6
            r = 0.87 + u * (0.64 + 1.25 * t)
            y = 0.32 + 0.6 * u
            width = 0.34
            break
          case 5: // corkscrew
            theta = phase - u * 3.9 + t * 10
            y = 0.13 + u * 1.42
            r = 0.9 + u * 0.72 + t * 0.48
            break
          case 6: // inward spiral
            theta = phase + t * 6 + u * 3.6
            r = 0.65 + v * 1.7 * (1 - t)
            y = 0.22 + u * 0.78
            break
          case 8:
            theta = phase + u * tau + t * 4
            r = 0.68 + u * 1.2
            y = 0.78 + side * 0.62 * Math.sin(u * tau * 2)
            break
          case 9:
            theta = phase + u * 0.92 + t * 5
            r = 0.75 + Math.sin(u * Math.PI) * 1.56
            y = 0.39 + u * 0.56
            break
          case 7: // twin battering edges
            theta = side * (0.05 + 1.98 * u)
            r = (1.01 + t * 0.43) / Math.max(0.62, Math.cos(theta))
            y = 0.33 + 0.56 * u
            width = 0.45
            break
        }
        const c = Math.cos(theta),
          s = Math.sin(theta)
        const w = width * Math.sin(Math.PI * u) ** 0.6
        pos.setXYZ(i * 3, (r - w) * c, y - 0.1, (r - w) * s)
        pos.setXYZ(i * 3 + 1, (r - w * 0.21) * c, y, (r - w * 0.21) * s)
        pos.setXYZ(i * 3 + 2, r * c, y + 0.03, r * s)
      }
      pos.needsUpdate = true
    }
  }
  return { cast, update, reset }
}
