import { tacticalRoute, interceptAngle } from './strategy.js'
// All motion rules run on simulation time. Positions are measured in arena units.
const TAU = 2 * Math.PI
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
export const zone = { radius: 1.48, hold: 0.85, inner: 2.22, outer: 5.65, lapWindow: 4 }
export const routes = {
  center: 'Merkez',
  left: 'Sol tur',
  right: 'Sağ tur',
  pursue: 'Takip',
  cut: 'Ön kesme',
  evade: 'Kaçınma',
  intercept: 'Tur kesme',
}
export function motionState() {
  return {
    route: 'pursue',
    flow: null,
    disrupted: 0,
    centerClock: 0,
    intent: null,
    capture: 0,
    centerTime: 0,
    centerBoost: 0,
    lap: 0,
    winding: 0,
    orbitBoost: 0,
    sling: 0,
    laps: 0,
    launches: 0,
    braking: 0,
    wallDrag: 0,
    recoil: 0,
    stun: 0,
    brakes: 0,
    grace: 0,
    lastInput: null,
    lastBearing: null,
    idle: 0,
    planUntil: 0,
    plan: 'pursue',
    dwell: 0,
    stationed: false,
  }
}
export function speedFactor(p) {
  return (
    (p.boost > 0 ? 1.23 : 1) *
    (p.haste > 0 ? 1.2 : 1) *
    (1 + Math.max(p.centerBoost, p.orbitBoost)) *
    (1 - (0.25 * p.braking) / 1.2) *
    (1 - 0.2 * p.wallDrag)
  )
}
export function inside(p) {
  return !p.out && Math.hypot(p.x, p.z) <= zone.radius
}
export function isOrbit(route) {
  return route === 'left' || route === 'right'
}
function resetLap(p) {
  p.lap = 0
  p.winding = 0
  p.lastBearing = null
  p.idle = 0
}
export function interruptOrbit(p, events, cyclone = false) {
  if (cyclone || p.lap > 0 || p.orbitBoost > 0) {
    const visible = p.lap > 0.23 || p.orbitBoost >= 0.06
    resetLap(p)
    p.flow = null
    p.orbitBoost = 0
    if (cyclone) {
      p.centerBoost = 0
      p.disrupted = 1.8
    }
    if (cyclone || visible) events.push({ kind: 'interrupt', s: p, cyclone })
  }
}
function maneuver(p, dt, direct, command, events) {
  const last = p.lastInput
  p.grace = Math.max(0, p.grace - dt)
  if (!direct || p.chasing) {
    if (last && (last.age += dt) > 0.18) p.lastInput = null
    return
  }
  const speed = Math.hypot(p.vx, p.vz)
  const v = command
  // Ignore rebounds and skill-driven turns. Only a deliberate reversal at speed brakes.
  const againstMotion = (p.vx * v.x + p.vz * v.z) / Math.max(0.001, speed)
  const reversed =
    last &&
    (last.x * v.x + last.z * v.z < -0.45 || (isOrbit(v.mode) && isOrbit(last.mode) && v.mode !== last.mode))
  if (
    speed > 3.2 &&
    p.recoil <= 0 &&
    p.grace <= 0 &&
    p.braking <= 0 &&
    ((reversed && againstMotion < -0.32) || (v.mode === 'manual' && againstMotion < -0.84))
  ) {
    p.braking = 1.2
    p.brakes++
    p.vx *= 0.55
    p.vz *= 0.55
    p.sling = 0
    p.orbitBoost = p.centerBoost = 0
    resetLap(p)
    events.push({ kind: 'brake', s: p })
  }
  p.lastInput = { ...v, age: 0 }
}
// Pursue, defend a captured center, or intercept the other top one step ahead.
export function decide(state, seed) {
  const { a, b, time } = state
  if (time < 0.65 || b.stun > 0) return
  if (
    b.read &&
    (b.read === 'right' || b.read === 'left') &&
    a.route === b.read &&
    a.lap > 0.04 &&
    !a.active &&
    !b.stationed
  ) {
    b.plan = 'intercept'
    b.planUntil = time + 0.22
    return
  }
  const tactic = tacticalRoute(a, b, time)
  if (tactic) {
    b.plan = tactic
    b.planUntil = time
    return
  }
  const style = [2, 6].includes(b.index) ? 'guard' : [3, 5].includes(b.index) ? 'racer' : 'hunter'
  if (time < b.planUntil) return
  const cycle = Math.floor(time / 5.8) + seed
  const approach = cycle % 2 ? 'left' : 'right'
  let next = 'pursue',
    wait = 0.65
  if (b.level === 1 && style === 'guard' && cycle % 3 !== 1) {
    // Novice defenders often give up the center to chase.
    wait = 1.2
  } else if (b.sling > 0 || a.sling > 0) {
    next = 'cut'
    wait = 0.85
  } else if (isOrbit(a.route) && a.lap > 0.38) {
    next = 'cut'
    wait = 1.35
  } else if (a.stationed && b.plan !== 'pursue') {
    next = 'pursue'
    wait = 1.65
  } else if (b.plan === 'center' && !b.stationed && inside(a)) {
    next = approach
    wait = 3.95
  } else if (b.capture >= 1 && b.dwell < 2.8) {
    next = 'center'
    wait = 0.5
  } else if (style === 'guard' && b.dwell < 2.8 && (cycle % 3 !== 0 || time < 4)) {
    next = 'center'
    wait = 2.8
  } else if (style === 'racer' && !isOrbit(b.plan) && b.sling <= 0 && cycle % 3 !== 2) {
    next = approach
    wait = 4.4
  } else if (style === 'hunter' && cycle % 3 === 1 && !inside(a)) {
    next = 'center'
    wait = 2.35
  } else if (time > 4 && cycle % 4 === 0 && !isOrbit(b.plan) && !inside(a)) {
    next = approach
    wait = 3.95
  } else {
    wait = 1.25
  }
  b.plan = next
  b.planUntil = time + wait
}
export function steering(p, q, controls, time, seed, dt, events) {
  const direct = !!controls || isOrbit(p.plan)
  const mode = p.chasing ? 'cut' : (controls?.mode ?? (controls ? 'manual' : p.plan))
  const d = Math.hypot(p.x, p.z)
  const nx = d > 1e-5 ? p.x / d : p.sign,
    nz = d > 1e-5 ? p.z / d : 0
  const side = mode === 'right' ? 1 : -1
  const gap = Math.hypot(q.x - p.x, q.z - p.z) || 1
  let tx = 0,
    tz = 0
  if (p.chasing) {
    tx = (q.x - p.x) / gap
    tz = (q.z - p.z) / gap
  } else if (mode === 'center') {
    tx = -nx
    tz = -nz
  } else if (isOrbit(mode)) {
    tx = -side * nz
    tz = side * nx
  } else if (mode === 'manual') {
    tx = controls.x
    tz = controls.z
  } else if (mode === 'evade') {
    const away = Math.atan2(p.z - q.z, p.x - q.x)
    const dodge = (p.z * q.x - p.x * q.z > 0 ? 1 : -1) * 0.85
    tx = Math.cos(away + dodge) - 0.22 * p.x
    tz = Math.sin(away + dodge) - 0.22 * p.z
    const length = Math.max(1, Math.hypot(tx, tz))
    tx /= length
    tz /= length
  } else if (mode === 'intercept') {
    const angle = interceptAngle(p, q, gap)
    tx = Math.cos(angle)
    tz = Math.sin(angle)
  } else if (mode === 'cut') {
    const lead = clamp(gap / 12, 0.06, 0.38)
    const angle = Math.atan2(q.z - p.z + q.vz * lead, q.x - p.x + q.vx * lead)
    tx = Math.cos(angle)
    tz = Math.sin(angle)
  } else {
    const attack = Math.sin(time * (p.sign === 1 ? 1.24 : 1.42) + p.sign * 1.8 + seed * 0.7)
    const turn =
      Math.atan2(q.z - p.z + q.vz * 0.15, q.x - p.x + q.vx * 0.15) + p.sign * (0.96 - 1.04 * attack)
    tx = Math.cos(turn)
    tz = Math.sin(turn)
  }
  maneuver(p, dt, direct && mode !== 'center', { x: tx, z: tz, mode }, events)
  p.route = mode
  return { tx, tz, nx, nz, side, mode }
}

// The center controller brakes before the target. The orbit controller corrects
// radial drift, leaving momentum, contact impulses and traction in the simulation.
export function drive(p, desired, dt, grip, gravity, thrust, steer, damping) {
  const { tx, tz, nx, nz, side, mode } = desired
  const d = Math.hypot(p.x, p.z)
  const factor = speedFactor(p)
  let ax = tx * thrust * steer * factor - p.vx * damping - p.x * gravity
  let az = tz * thrust * steer * factor - p.vz * damping - p.z * gravity
  if (!p.recoil && (mode === 'center' || isOrbit(mode))) {
    const speed =
      (5.9 + p.speed * 0.031) * factor * (p.slow > 0 ? 0.55 : 1) * (0.82 + (0.18 * p.energy) / 100)
    if (mode === 'center') {
      const goal = Math.min(speed * 1.12, d * 4.2)
      ax = (-nx * goal - p.vx) * 6.2 * grip
      az = (-nz * goal - p.vz) * 6.2 * grip
    } else {
      const radial = p.vx * nx + p.vz * nz
      const tangent = -p.vx * nz + p.vz * nx
      const radialForce =
        clamp((3.85 - d) * 14 - 5.7 * radial, -32, 28) * grip - (tangent * tangent) / Math.max(d, 1.8)
      const torque = (side * speed - tangent) * 4.4 * grip
      ax = nx * radialForce - nz * torque
      az = nz * radialForce + nx * torque
    }
    const maxAccel = (mode === 'center' ? 32 : 35) * grip * (p.slow > 0 ? 0.62 : 1)
    const limit = Math.max(1, Math.hypot(ax, az) / maxAccel)
    ax /= limit
    az /= limit
  }
  p.vx += dt * ax
  p.vz += dt * az
}
export function track(p, q, dt, events) {
  p.braking = Math.max(0, p.braking - dt)
  p.sling = Math.max(0, p.sling - dt)
  const d = Math.hypot(p.x, p.z)
  p.flow = null
  p.disrupted = Math.max(0, p.disrupted - dt)
  const held = !p.disrupted && inside(p) && !inside(q) && Math.hypot(p.vx, p.vz) < 3.6 && !p.recoil && !p.stun
  const previous = p.capture
  p.capture = held ? Math.min(1, p.capture + dt / zone.hold) : 0
  if (p.capture > 1 - 1e-8) p.capture = 1
  p.stationed = p.capture === 1
  if (p.stationed) {
    p.flow = 'center'
    p.dwell += dt
    p.centerTime += dt
    p.centerBoost = Math.min(0.3, p.centerBoost + dt * 0.15)
    if (previous < 1) {
      p.centerBoost = Math.max(0.15, p.centerBoost)
      events.push({ kind: 'claim', s: p })
    }
  } else {
    p.dwell = 0
    p.centerClock = 0
  }

  // Signed swept angle, unwrapped at ±π. Drifting back cannot earn extra turns.
  const angle = Math.atan2(p.z, p.x)
  let earning = false
  if (d < zone.inner || d > zone.outer || p.out || p.disrupted || p.stun > 0 || p.braking > 0) {
    resetLap(p)
  } else {
    if (p.lastBearing !== null) {
      const delta = Math.atan2(Math.sin(angle - p.lastBearing), Math.cos(angle - p.lastBearing))
      if (Math.abs(delta) > 0.0001) {
        if (!p.winding) p.winding = Math.sign(delta)
        p.lap += (delta * p.winding) / TAU
        if (p.lap < 0) {
          p.winding *= -1
          p.lap *= -1
        }
        if (p.lap >= 1 - 1e-8) {
          p.lap = Math.max(0, p.lap - 1)
          p.laps++
          p.sling = zone.lapWindow
          events.push({ kind: 'lap', s: p })
        }
        earning = delta * p.winding > 0 && Math.abs(delta) / dt > 0.5
        if (earning) p.orbitBoost = Math.min(0.4, p.orbitBoost + (0.2 * Math.abs(delta)) / TAU)
        else p.orbitBoost = Math.max(0, p.orbitBoost - (0.25 * Math.abs(delta)) / TAU)
      }
    }
    p.lastBearing = angle
    p.idle = earning ? 0 : p.idle + dt
    if (p.idle > 0.48) resetLap(p)
  }
  if (!earning && (p.lastBearing === null || p.idle > 0.15))
    p.orbitBoost = Math.max(0, p.orbitBoost - dt * 0.115)
  if (earning && !p.recoil && !p.chasing && (isOrbit(p.route) || p.route === 'manual' || p.lap > 0.12)) {
    p.flow = 'orbit'
    // Carry speed into the orbit without stacking the two bonuses.
    p.orbitBoost = Math.max(p.orbitBoost, p.centerBoost)
  }
  if (!p.stationed) p.centerBoost = Math.max(0, p.centerBoost - dt * 0.115)
}
