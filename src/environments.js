// One deterministic field feeds local physics, replays and the authoritative server.
export const worlds = [
  { name: 'Klasik', icon: 'Layers', tint: '#bdc4ce', info: 'Arenada yalnızca seçtiğin zemin etkili.' },
  {
    name: 'Volkan',
    ground: 0,
    icon: 'Flame',
    tint: '#ff7539',
    info: 'Kesik çemberden çık. Lav, ısınınca saniyede 5 dönüş enerjisi tüketir.',
  },
  {
    name: 'Buzul',
    ground: 2,
    icon: 'Snowflake',
    tint: '#79d8ff',
    info: 'Darbelerle dış buz çatlar. Çatlak şeritte tutuş azalır.',
  },
  {
    name: 'Manyetik',
    ground: 1,
    icon: 'Orbit',
    tint: '#da88ff',
    info: 'Kutuplar dört saniyede bir yön değiştirir. Metal parçalar daha kuvvetli çekilir.',
  },
  {
    name: 'Fırtına',
    ground: 0,
    icon: 'Tornado',
    tint: '#92e8cc',
    info: 'Oklar rüzgârı gösterir. Her beş saniyede bir yön değişir. Çapa sürüklenmeyi önler.',
  },
  {
    name: 'Mekanik',
    ground: 1,
    icon: 'Hammer',
    tint: '#ffc650',
    info: 'Dönen tamponlardan kaç, turkuaz şeritlerden geçerek 1,3 saniye hız kazan.',
  },
  {
    name: 'Ay',
    ground: 2,
    icon: 'Orbit',
    tint: '#a7acff',
    info: 'Düşük yerçekimi. İtiş artar, duvar ve sert darbelerde topaçlar zıplar.',
  },
]
export const worldName = (id, ground) => (worlds[id]?.ground === undefined ? ground : worlds[id].name)
const polar = (a, r) => ({ x: Math.cos(a) * r, z: Math.sin(a) * r })
export function fieldAt(id, time, hits) {
  if (!id) return null
  const f = { id }
  switch (id) {
    case 1: {
      const phase = time % 6,
        n = Math.floor(time / 6)
      f.lava = [polar(n * 2.4, 3.6), polar(n * 2.4 + Math.PI, 3.6), polar(n * 2.4 + 1.57, n % 2 ? 0 : 3.6)]
      f.radius = 1.49
      f.hot = phase >= 2.5
      f.text = f.hot ? 'Lav aktif' : 'Lav · ' + Math.ceil(2.5 - phase) + ' sn'
      break
    }
    case 2:
      f.cracks = Math.min(8, Math.floor(hits / 3))
      f.limit = 6.1 - f.cracks * 0.43
      f.text = 'Çatlak ' + f.cracks + '/8'
      break
    case 3:
      f.pole = Math.floor(time / 4) % 2 ? -1 : 1
      f.text = f.pole === 1 ? 'Çekim →' : '← Çekim'
      break
    case 4: {
      const direction = (Math.floor(time / 5) * 3) % 8
      f.wind = polar((direction * Math.PI) / 4, 4.2 + 2 * Math.sin(time * 2.3))
      f.text = 'Rüzgâr ' + ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'][direction]
      break
    }
    case 5:
      f.bumpers = [polar(time * 0.63, 3.45), polar(time * 0.63 + Math.PI, 3.45)]
      f.text = 'Hız şeridi'
      break
    case 6:
      f.text = 'Düşük G'
      break
  }
  return f
}
export function applyField(p, f, dt) {
  if (!f) return 1
  const fixed = p.active === 'anchor'
  const r = Math.hypot(p.x, p.z)
  if (f.hot && f.lava.some((pt) => Math.hypot(p.x - pt.x, p.z - pt.z) < f.radius))
    p.energy = Math.max(0, p.energy - dt * 5)
  if (f.id === 2 && r > f.limit) return 0.55
  if (f.id === 3 && !fixed) p.vx += dt * f.pole * (2 + p.metal * 1.45)
  if (f.wind && !fixed) {
    p.vx += (dt * f.wind.x) / p.mass
    p.vz += (dt * f.wind.z) / p.mass
  }
  if (f.id === 5) {
    if (Math.abs(Math.abs(p.z) - 4.35) < 0.42 && Math.abs(p.x) < 1.35) p.boost = 1.3
    for (const b of f.bumpers) {
      const dx = p.x - b.x,
        dz = p.z - b.z,
        d = Math.hypot(dx, dz)
      if (d >= 1.38) continue
      const nx = d ? dx / d : 1,
        nz = d ? dz / d : 0
      const velocity = (p.vx + 0.63 * b.z) * nx + (p.vz - 0.63 * b.x) * nz
      p.x = b.x + 1.38 * nx
      p.z = b.z + 1.38 * nz
      if (velocity < 0) {
        p.vx -= 1.8 * velocity * nx
        p.vz -= 1.8 * velocity * nz
        p.stagger = 0.34
        p.grace = 0.28
      }
    }
  }
  if (f.id === 6) {
    p.vertical -= dt * 6
    p.lift = Math.max(0, p.lift + dt * p.vertical)
    if (!p.lift) p.vertical = 0
    return p.lift ? 0.53 : 0.84
  }
  return 1
}
export const metalCount = (ids) =>
  ids.filter((v, i) => [[0, 2, 3, 4, 7, 9], [0, 1, 2, 3, 4, 6], [4], [0, 2, 3, 4, 5], [4]][i].includes(v))
    .length
