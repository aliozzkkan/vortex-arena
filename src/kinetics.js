// Presentation only. Use the simulation clock so a replay and a live pass wobble in phase.
const saturate = (x) => Math.max(0, Math.min(1, x))
export const clearance = (p) =>
  (p.lift ?? 0) + (p.evasion ? 0.36 * Math.sin((Math.PI * p.evasion) / 0.32) : 0)

export function topPose(p, time, finish, launched, reduce = false) {
  const exhausted = 1 - p.energy / 100
  const speed = Math.hypot(p.vx, p.vz)
  const dying = p.energy === 0 && !p.out && !p.shattered
  const drift = dying ? 0 : finish
  const phase = (time + drift) * (p.sign * 7.6) + p.sign * 1.3
  // Axis trails the tip after a hit, then banks toward the inside of a turn.
  const orbit = p.flow === 'orbit' ? 0.082 : 0
  const radius = Math.max(1, Math.hypot(p.x, p.z))
  const bank = (p.chasing ? 0.19 : 0.055) * Math.min(1, speed / 7) - p.stagger * 0.32
  const k = reduce ? 0.42 : 1
  const wobble = launched
    ? k *
      (0.026 +
        (p.stun > 0 ? 0.21 : 0) +
        p.stagger * 0.27 +
        exhausted ** 4 * 0.29 +
        (p.hp[4] <= 50 ? 0.067 : 0))
    : 0.018
  let dx = Math.cos(phase) * wobble + k * ((bank * p.vx) / Math.max(1, speed) - (orbit * p.x) / radius)
  let dz = Math.sin(phase) * wobble + k * ((bank * p.vz) / Math.max(1, speed) - (orbit * p.z) / radius)
  const fall = saturate(finish / 0.52)
  if (dying) {
    const weight = fall * fall * (3 - 2 * fall)
    const tilt = 1.32 + 0.13 * Math.sin(21 * finish) * Math.exp(-4 * Math.max(0, finish - 0.4))
    dx = dx * (1 - weight) + tilt * weight * p.sign
    dz = dz * (1 - weight) + 0.31 * weight
  }
  const angle = Math.hypot(dx, dz),
    s = Math.sin(angle),
    c = Math.cos(angle)
  const height = clearance(p)
  // Support the body on its tip, armor or disc as the contact point changes.
  const support = Math.max(
    0.565 * c + 0.041 * s,
    0.214 * c + 0.55 * s,
    0.05 * c + 0.647 * s,
    0.846 * s - 0.07 * c,
  )
  const lean = (0.5 - 0.29 * fall) * (s / (angle || 1))
  const spin = launched ? p.spin : time * 0.39 * p.sign
  const coast = dying
    ? p.sign * 2.2 * (1 - Math.exp(-6 * finish))
    : (((p.sign * p.rpm * Math.PI) / 30) * (1 - Math.exp(-1.9 * finish))) / 1.9
  return {
    x: p.x + dx * lean,
    y: support + height,
    z: p.z + dz * lean,
    yaw: spin + coast,
    pitch: dz,
    roll: -dx,
    height,
  }
}

// Each layer lands on its own clock. Retain less energy on successive bounces.
export function fragmentPose(i, time) {
  const center = [0.5, 0, -0.41, -0.86, -1.31][i]
  const radii = [2.31, 1.78, 1.58, 1.07, 0.45]
  const speed = 9 + i * 1.2,
    gravity = 36,
    floor = -1.43 - center
  let t = time,
    up = speed,
    base = 0
  for (let bounce = 0; bounce < 3; bounce++) {
    const end = (up + Math.sqrt(up * up + 2 * gravity * (base - floor))) / gravity
    if (t < end) break
    t -= end
    up = (gravity * end - up) * 0.32
    base = floor
  }
  const lift = Math.max(0, base + up * t - 0.5 * gravity * t * t - floor)
  const tilt = Math.sin(time * (6 + i) + i) * Math.min(0.74, lift * 0.66)
  const bearing = i * 2.4,
    dist = (7.7 + i * 0.68) * (1 - Math.exp(-2.2 * time))
  return {
    x: Math.cos(bearing) * dist,
    z: Math.sin(bearing) * dist,
    y: floor + lift + 0.44 * radii[i] * Math.abs(tilt),
    tilt,
    yaw: (7 + 3 * i) * (1 - Math.exp(-2 * time)) * 0.5,
  }
}
