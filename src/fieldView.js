import * as T from 'three'
import { worlds } from './environments.js'
const tau = Math.PI * 2
export function fieldView(scene) {
  const groups = worlds.map(() => new T.Group())
  const [, volcano, ice, magnet, storm, mech, moon] = groups
  scene.add(...groups)
  function mesh(root, geometry, color, alpha = 1, y = 0.019) {
    const m = new T.Mesh(
      geometry,
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: alpha,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    )
    m.position.y = y
    root.add(m)
    return m
  }
  function disk(root, inner, outer, color, alpha, y, segments = 80) {
    const m = mesh(root, new T.RingGeometry(inner, outer, segments), color, alpha, y)
    m.rotation.x = -Math.PI / 2
    return m
  }
  groups.slice(1).forEach((g, i) => disk(g, 6.37, 6.45, worlds[i + 1].tint, 0.92, 0.012))
  const lava = Array.from({ length: 3 }, () => {
    const pool = new T.Group()
    volcano.add(pool)
    const fill = disk(pool, 0, 1, 0xff3810, 0.2, 0.011)
    const rim = disk(pool, 0.95, 1, 0xffab62, 0.9, 0.016)
    for (let j = 0; j < 16; j++) {
      const m = mesh(pool, new T.RingGeometry(0.9, 0.94, 9, 1, (j * tau) / 16, 0.24), 0xffe1a8, 0.92)
      m.rotation.x = -Math.PI / 2
    }
    const embers = Array.from({ length: 9 }, () =>
      mesh(pool, new T.OctahedronGeometry(0.045), 0xffb645, 0.98),
    )
    return { pool, fill, rim, embers }
  })
  const fissures = []
  for (let i = 0; i < 8; i++) {
    const g = new T.Group()
    ice.add(g)
    const r = 6.1 - i * 0.43
    disk(g, r - 0.43, r, 0x116ba4, 0.28, 0.011)
    const pts = []
    for (let j = 0; j < 36; j++) {
      const angle = (tau * (j + i * 0.45)) / 36
      const vec = (offset, dist) =>
        new T.Vector3(Math.sin(angle + offset) * dist, 0.017, Math.cos(angle + offset) * dist)
      const mid = vec(0.025 * Math.cos(j * 4), r - 0.2)
      pts.push(vec(0, r), mid, mid, vec(-0.018, r - 0.43), mid, vec(0.082, r - 0.29))
    }
    g.add(
      new T.LineSegments(
        new T.BufferGeometry().setFromPoints(pts),
        new T.LineBasicMaterial({ color: 0xc0f5ff, transparent: true, opacity: 0.82 }),
      ),
    )
    fissures.push(g)
  }
  const poles = [-1, 1].map((sign) => {
    const g = new T.Group()
    g.position.x = sign * 5.78
    magnet.add(g)
    for (let j = 0; j < 4; j++) {
      const m = mesh(
        g,
        new T.RingGeometry(0.48 + j * 0.43, 0.53 + j * 0.43, 56, 1, sign > 0 ? 1.95 : -1.2, 2.4),
        0xffffff,
        0.89,
      )
      m.rotation.x = -Math.PI / 2
    }
    return g
  })
  const arrows = Array.from({ length: 15 }, (_, i) => {
    const g = new T.Group()
    storm.add(g)
    for (const sign of [-1, 1]) {
      const m = mesh(g, new T.BoxGeometry(0.45, 0.025, 0.069), 0x9bffed, 0.63)
      m.rotation.y = sign * 0.74
      m.position.z = 0.15 * sign
    }
    const stem = mesh(g, new T.BoxGeometry(0.66, 0.022, 0.048), 0xa0fffe, 0.4)
    stem.position.x = -0.44
    return g
  })
  const bumpers = [-1, 1].map((sign) => {
    const strip = mesh(mech, new T.BoxGeometry(2.7, 0.01, 0.84), 0x06d8a9, 0.59)
    strip.position.z = sign * 4.35
    for (let j = -3; j <= 3; j++) {
      const line = mesh(mech, new T.BoxGeometry(0.09, 0.01, 0.76), 0xb7ffef, 0.92, 0.029)
      line.rotation.y = 0.37
      line.position.z = strip.position.z
      line.position.x = j * 0.36
    }
    const g = new T.Group()
    mech.add(g)
    const barrel = new T.Mesh(
      new T.CylinderGeometry(0.47, 0.57, 0.47, 12),
      new T.MeshStandardMaterial({ color: 0x343c4f, metalness: 0.72, roughness: 0.35 }),
    )
    barrel.position.y = 0.25
    g.add(barrel)
    disk(g, 0.26, 0.47, 0xffb132, 1, 0.5, 12)
    disk(g, 0.13, 0.19, 0xff6118, 1, 0.51, 12)
    for (let j = 0; j < 8; j++) {
      const tooth = mesh(g, new T.BoxGeometry(0.13, 0.26, 0.13), 0xffac22, 1, 0.23)
      tooth.position.x = 0.52 * Math.cos((j * tau) / 8)
      tooth.position.z = 0.52 * Math.sin((j * tau) / 8)
    }
    return g
  })
  disk(moon, 0, 6.32, 0x141a48, 0.5, 0.009)
  for (let j = 0; j < 36; j++) {
    const m = disk(moon, 0.17, 0.23, 0xc3cdff, 0.28, 0.014, 16)
    const r = 2.1 + (j % 8) * 0.47
    m.position.x = r * Math.cos(j * 2.4)
    m.position.z = r * Math.sin(j * 2.4)
    m.scale.setScalar(0.4 + (j % 7) * 0.27)
  }
  const orbit = disk(moon, 4.95, 4.99, 0xa9a7ff, 0.7, 0.014)
  orbit.scale.y = 0.52
  return (f, t) => {
    groups.forEach((g, i) => (g.visible = i === f?.id))
    if (!f) return
    if (f.lava)
      lava.forEach(({ pool, fill, rim, embers }, i) => {
        pool.position.set(f.lava[i].x, 0, f.lava[i].z)
        pool.scale.setScalar(f.radius)
        pool.rotation.y = t * 0.5
        fill.material.opacity = f.hot ? 0.64 + 0.13 * Math.sin(t * 9) : 0.18
        rim.visible = f.hot
        embers.forEach((m, j) => {
          m.visible = f.hot
          const y = (t * 1.52 + j * 0.33) % 1
          m.position.set(Math.cos(j * 4) * 0.68, y * 0.48, Math.sin(j * 4) * 0.68)
          m.scale.setScalar(1 - y)
        })
      })
    if (f.id === 2) fissures.forEach((g, i) => (g.visible = i < f.cracks))
    if (f.pole)
      poles.forEach((g, i) =>
        g.children.forEach((m, k) => {
          m.material.color.set(i === Number(f.pole > 0) ? 0xff77df : 0x6fe1ff)
          m.material.opacity = 0.53 + 0.45 * Math.cos(t * 4 + k * 1.5)
        }),
      )
    if (f.wind)
      arrows.forEach((g, i) => {
        const a = Math.atan2(f.wind.z, f.wind.x)
        const u = ((t * 2.7 + i * 3.71) % 12) - 6,
          v = ((i % 5) - 2) * 1.77
        g.visible = Math.hypot(u, v) < 5.55
        g.rotation.y = -a
        g.position.set(u * Math.cos(a) - v * Math.sin(a), 0, u * Math.sin(a) + v * Math.cos(a))
      })
    if (f.bumpers)
      bumpers.forEach((g, i) => {
        g.position.set(f.bumpers[i].x, 0, f.bumpers[i].z)
        g.rotation.y = t * 3
      })
    if (f.id === 6) orbit.rotation.z = t * 0.21
  }
}
