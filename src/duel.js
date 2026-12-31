import { fieldAt, applyField, metalCount } from './environments.js'
import { damaged, stress } from './damage.js'
import { combatState, prepare, tickCombat, dodgeContact, registerHit, comboFactor } from './tactics.js'
import { botLevel, protectedTop, interceptAngle } from './strategy.js'
import {
  build,
  terrains,
  chargeRules,
  centerRecovery,
  skillSet,
  shieldRules,
  perfectShield,
} from './rules.js'
import {
  motionState,
  steering,
  decide,
  drive,
  track,
  speedFactor,
  isOrbit,
  interruptOrbit,
  inside,
} from './motion.js'
export const R = 6,
  radius = 0.83,
  edge = 5.25,
  stunDuration = 1.5
const hitInterval = 0.36
// Shared by friction, wall impacts and hits. Skill charge and physical impulses stay independent.
const spinCost = (amount) => amount * 0.65
export const exposed = (p) => !p.out && p.stun > 0 && Math.hypot(p.x, p.z) >= edge
export const castDelay = (p, slot) => Math.max(p.stun, slot === 'attack' ? p.attackWait : p.cooldown)
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
export const canCast = (p, slot) =>
  Object.hasOwn(p.set, slot) &&
  p.charge >= p.set[slot].cost &&
  castDelay(p, slot) <= 0 &&
  p.energy > 0 &&
  !p.out
function gain(p, amount) {
  if (p.setBonus === 'reactor') amount = Math.round(amount * 1.2)
  if (damaged(p, 3)) amount = Math.round(amount * 0.75)
  const before = p.charge
  p.charge = Math.min(chargeRules.max, before + amount)
  return p.charge - before
}
const baseSpin = (speed, energy) => 1.85 * (6 + energy * 0.01 * (13 + speed * 0.13))
export const launchRPM = (speed) => Math.round((baseSpin(speed, 100) * 30) / Math.PI)
export const spinRate = (p) =>
  (damaged(p, 1) ? 0.85 : 1) *
  speedFactor(p) *
  baseSpin(p.speed, p.energy) *
  (p.active === 'ring' ? 1.27 : p.chasing ? 1.12 : 1) *
  (p.slow > 0 ? 0.57 : 1)
export function newDuel(ids, enemy, ground, seed = 1, levels = {}, loadouts = [], level = 1, options = {}) {
  const floor = terrains[ground]
  function spawn(parts, sign) {
    const s = build(parts, sign === 1 ? levels : {}),
      fit = s.fits[ground]
    return {
      ...s,
      ...motionState(),
      guard: s.setBonus === 'reactor' ? Math.max(0, s.guard - 5) : s.guard,
      ...combatState(),
      metal: metalCount(parts),
      boost: 0,
      lift: 0,
      vertical: 0,
      hp: [100, 100, 100, 100, 100],
      shattered: false,
      fit,
      x: -3.15 * sign,
      z: 1.9 * sign,
      vx: 0,
      vz: 0,
      energy: 100,
      mass: 1 + (s.bal + s.hit - 100) / 290,
      loss: 0,
      set: skillSet(s.index, loadouts[sign === 1 ? 0 : 1]),
      charge: 0,
      cooldown: 0,
      attackWait: 0,
      parryReady: false,
      recovery: 0,
      active: null,
      chasing: false,
      casts: 0,
      wallTimer: 0,
      buff: 0,
      spin: 0,
      rpm: launchRPM(s.speed),
      slow: 0,
      stagger: 0,
      out: false,
      sign,
    }
  }
  const a = spawn(ids, 1),
    b = spawn(enemy, -1)
  b.level = botLevel(0, level)
  b.read = options.read
  b.personality = options.personality
  b.thinkAt = 0
  b.threatAt = null
  b.guardedAt = null
  const state = {
    a,
    b,
    field: fieldAt(options.world, 0, 0),
    time: 0,
    hits: 0,
    events: [],
    result: null,
    launched: false,
  }
  let next = 2.7 + (seed % 7) * 0.43,
    hitCooldown = 0,
    separated = false,
    lastBlocker = null
  function aim(self, target, speed) {
    const d = Math.hypot(target.x - self.x, target.z - self.z) || 1
    // A dash commits to the projected orbit. The player can brake or change route to dodge.
    if (self.level >= 3 && self.chasing && target.flow === 'orbit') {
      const lead = Math.min(0.46, d / speed) * (0.57 + 0.08 * self.level)
      const bearing = interceptAngle(self, target, d, lead)
      self.vx = Math.cos(bearing) * speed
      self.vz = Math.sin(bearing) * speed
      return
    }
    self.vx = ((target.x - self.x) / d) * speed
    self.vz = ((target.z - self.z) / d) * speed
  }
  state.launch = (x = 0, z = 0, target) => {
    if (state.launched) return
    state.launched = true
    a.grace = b.grace = 0.32
    aim(a, { x, z }, 8 + a.speed * 0.042)
    if (options.pvp) aim(b, target ?? { x: 0, z: 0 }, 8 + b.speed * 0.042)
    else aim(b, { x: -0.7, z: -1.2 }, 7.6 + b.speed * 0.034)
  }
  function use(s, target, slot) {
    if (!state.launched || state.result || !canCast(s, slot)) return false
    const move = s.set[slot],
      ring = slot === 'special',
      counter = ring && s.index === 2
    s.charge -= move.cost
    s.casts++
    s.active = move.id
    s.chasing = slot === 'attack' || (ring && !counter)
    s.cooldown = s.attackWait = s.recovery = ring ? 3 : 2
    s.parryReady = slot === 'defense'
    s.avoided = false
    prepare(s, target, slot)
    s.buff = s.active === 'shield' ? shieldRules.duration : counter ? 3 : s.chasing ? 1.45 : 2
    if (slot === 'dodge' || slot === 'feint') {
      s.buff = slot === 'dodge' ? 0.32 : 0.62
      s.attackWait = s.cooldown = s.recovery = slot === 'dodge' ? 0.68 : 0.82
    }
    if (slot === 'breaker') {
      s.buff = 2.25
      s.cooldown = s.attackWait = s.recovery = 3
    }
    s.recoil = 0
    s.lastInput = null
    s.grace = 0.45
    if (s.chasing) aim(s, target, (ring ? 13.5 : 11.5) + s.speed * 0.022)
    if (s.active === 'anchor') {
      s.slow = 0
      aim(s, { x: 0, z: 0 }, Math.min(7, 2 * Math.hypot(s.x, s.z)))
    }
    state.events.push({
      kind: 'ability',
      s,
      move,
      slot,
      x: s.x,
      z: s.z,
      angle: Math.atan2(target.z - s.z, target.x - s.x),
    })
    return true
  }
  state.use = (slot = 'special') => use(a, b, slot)
  if (options.pvp) state.useRival = (slot) => use(b, a, slot)
  function botTurn() {
    if (b.stun > 0) return
    const d = Math.hypot(b.x - a.x, b.z - a.z)
    const smart = b.level >= 4
    const expert = b.level === 5
    const opening = (expert || (b.personality === 'Fırsatçı' && b.level >= 2)) && a.stun > 0
    const pattern = b.read === 'shield' || (a.habits.shield >= 2 && a.habits.shield >= a.habits.casts * 0.5)
    const seesAttack = a.chasing || (a.feint > 0 && a.habits.bluff <= 2)
    if (smart) {
      b.threatAt = seesAttack ? (b.threatAt ?? state.time) : null
      const react = (expert ? 0.16 : 0.26) - (b.personality === 'Savunmacı' ? 0.05 : 0)
      if (
        b.threatAt !== null &&
        state.time - b.threatAt >= react &&
        d < (expert ? 4.7 : 5.6) &&
        (canCast(b, 'defense') || canCast(b, 'dodge'))
      ) {
        b.intent = null
        use(
          b,
          a,
          a.active === 'breaker' || !canCast(b, 'defense') || (b.personality === 'Atak' && b.casts % 3 === 1)
            ? 'dodge'
            : 'defense',
        )
        next = state.time + 2
        return
      }
      b.guardedAt = protectedTop(a) ? (b.guardedAt ?? state.time) : null
      if (b.guardedAt !== null && state.time - b.guardedAt >= react) {
        b.intent = null
        if (a.buff > 1.25 && d > 2.75 && canCast(b, 'breaker')) use(b, a, 'breaker')
        return
      }
    }
    if (b.level >= 2 && !smart && a.feint > 0 && a.feint < 0.12 && d < 5 && canCast(b, 'defense')) {
      b.intent = null
      use(b, a, 'defense')
      next = state.time + 2
      return
    }
    if (b.intent) {
      if (state.time >= b.intent.at) {
        use(b, a, b.intent.slot)
        b.intent = null
        next = state.time + [0, 5, 3.5, 3, 2.65, 2][b.level] + ((seed + b.casts) % 5) * (expert ? 0.08 : 0.45)
        if (b.personality === 'Atak') next -= 0.38
        if (b.personality === 'Sabırlı') next += 0.35
      }
      return
    }
    if (
      (!opening && state.time < next) ||
      (opening ? b.attackWait : b.cooldown) > 0 ||
      b.charge < chargeRules.hit
    )
      return
    if (
      b.level >= 2 &&
      pattern &&
      a.charge >= a.set.defense.cost &&
      d < 5.8 &&
      d > 2.1 &&
      !opening &&
      !a.chasing &&
      canCast(b, 'feint') &&
      b.habits.bluff < 1 + Math.floor(state.time / 12)
    ) {
      b.intent = { slot: 'feint', at: state.time + 0.72 }
      state.events.push({ kind: 'warning', s: b, move: b.set.attack })
      return
    }
    if (isOrbit(b.plan) && b.sling === 0 && !a.chasing && !opening) return
    if (
      b.level >= 3 &&
      b.stationed &&
      d > 3 &&
      !a.chasing &&
      !opening &&
      (b.energy < a.energy - 3 || (a.flow === 'orbit' && b.dwell < 2.6))
    )
      return
    const danger = Math.hypot(b.x, b.z) > 4.4 || b.slow > 0
    const tactic = (b.casts + seed) % 4
    if (smart && a.chasing) return
    if (b.level >= 2 && a.active === 'shield' && a.buff > 1.4 && canCast(b, 'breaker') && d > 2.85) {
      use(b, a, 'breaker')
      next = state.time + 3
      return
    }
    if (
      b.level >= 2 &&
      a.habits.rush >= 2 &&
      !a.charge &&
      d < 4.6 &&
      canCast(b, 'special') &&
      b.index !== 2
    ) {
      b.intent = { slot: 'special', at: state.time + 0.72 }
      state.events.push({ kind: 'warning', s: b, move: b.set.special })
      return
    }
    const closing = ((a.x - b.x) * (b.vx - a.vx) + (a.z - b.z) * (b.vz - a.vz)) / Math.max(0.001, d)
    const incomingSling =
      b.level >= 3 &&
      a.sling > 0 &&
      closing > 2 &&
      d < (a.flow === 'orbit' ? 2.12 : 4.3) &&
      !opening &&
      canCast(b, 'defense')
    const defend =
      (b.personality === 'Savunmacı' && !opening && closing > 3 && d < 3.8) ||
      incomingSling ||
      (smart
        ? danger && !opening
        : danger ||
          (a.chasing && (b.stationed || a.sling > 0 || tactic === 1)) ||
          (b.stationed && b.dwell < 1.4))
    let slot = defend ? 'defense' : tactic === 3 ? 'defense' : 'attack'
    if (!defend && canCast(b, 'special') && tactic !== 2) slot = 'special'
    if (!incomingSling && b.sling > 0 && canCast(b, 'attack')) slot = 'attack'
    if (b.level === 1 && b.charge < 40 && !danger && !b.sling) return
    if (b.level >= 3 && !defend) {
      const useful = b.index === 2 ? a.sling > 0 : b.index === 6 ? b.energy < 95 : true
      slot = canCast(b, 'special') && useful && !opening ? 'special' : 'attack'
      if (
        expert &&
        !opening &&
        a.cooldown === 0 &&
        a.charge >= a.set.defense.cost &&
        b.charge < b.set[slot].cost + b.set.defense.cost &&
        b.energy >= a.energy &&
        !a.flow
      )
        return
    }
    if (
      (d < 4.8 || danger || b.sling > 0 || opening || (b.level >= 3 && (a.flow || b.plan === 'intercept'))) &&
      canCast(b, slot)
    ) {
      if (slot === 'defense' || (slot === 'special' && b.index === 2)) {
        use(b, a, slot)
        next = state.time + 3.8
      } else {
        b.intent = { slot, at: state.time + 0.72 }
        state.events.push({ kind: 'warning', s: b, move: b.set[slot] })
      }
    } else next = state.time + 0.24
  }
  function move(p, q, dt, controls) {
    const d = Math.hypot(p.x, p.z) || 0.0001
    const ratio = p.energy * 0.01
    tickCombat(p, q, dt, state.events, aim)
    p.cooldown = p.cooldown > dt + 1e-9 ? p.cooldown - dt : 0
    p.attackWait = p.attackWait > dt + 1e-9 ? p.attackWait - dt : 0
    p.wallTimer = Math.max(0, p.wallTimer - dt)
    p.wallDrag = Math.max(0, p.wallDrag - dt)
    p.buff = p.buff > dt + 1e-9 ? p.buff - dt : 0
    if (p.buff === 0) {
      p.parryReady = false
      p.active = null
      p.combo = null
      p.chasing = false
    }
    p.stun = p.stun > dt + 1e-9 ? p.stun - dt : 0
    p.recoil = Math.max(0, p.recoil - dt)
    p.stagger = Math.max(0, p.stagger - dt * 2)
    p.slow = Math.max(0, p.slow - dt)
    p.boost = Math.max(0, p.boost - dt)
    const grip =
      (applyField(p, state.field, dt) *
        ((ground === 2 && p.setBonus === 'ice' ? 1.2 : 1) * (0.77 + p.fit * 0.0046))) /
      floor.slide
    if (p.wind || p.evasion || p.retreat || p.feint > 0) {
      const drag = Math.exp(-(p.wind ? 6 : 0.85) * dt)
      p.vx *= drag
      p.vz *= drag
    } else if (p.stun > 0) {
      // A parried top coasts without input until it recovers.
      const drag = Math.exp(-1.9 * grip * dt)
      p.vx *= drag
      p.vz *= drag
    } else {
      const desired = steering(p, q, controls, state.time, seed, dt, state.events)
      if (damaged(p, 4) && !p.chasing) {
        const wobble = 0.32 * Math.sin(state.time * 12) * grip
        desired.tx += wobble
        desired.tz -= wobble
      }
      const chasing = p.chasing
      const shoulder = Math.max(0, d - 4.52)
      const gravity = (1.18 + p.bal * 0.011 + shoulder * shoulder * 4.6) * grip
      const driveForce = chasing ? 42 : (12.9 + p.speed * 0.081) * grip * (0.74 + 0.26 * ratio)
      const steer = p.recoil > 0 ? 0.11 : p.slow > 0 ? 0.45 : 1
      const damping = (p.recoil > 0 ? 0.31 : chasing ? 1.67 : 1.08) * grip * (p.slow > 0 ? 1.45 : 1)
      drive(p, desired, dt, grip, gravity, driveForce, steer, damping)
      const v = Math.hypot(p.vx, p.vz),
        limit = chasing ? 16 : p.recoil > 0 ? 21 : (9.8 + p.speed * 0.043) * speedFactor(p)
      if (v > limit) {
        p.vx *= limit / v
        p.vz *= limit / v
      }
    }
    p.x += p.vx * dt
    p.z += p.vz * dt
    const dist = Math.hypot(p.x, p.z)
    if (dist >= R) {
      const nx = p.x / dist,
        nz = p.z / dist,
        radial = p.vx * nx + p.vz * nz
      p.x = nx * (R - 0.02)
      p.z = nz * (R - 0.02)
      if (radial <= 0) return
      // The wall absorbs both radial and tangential speed. Only a follow-up strike can cause a ring-out.
      const bounce = p.stun > 0 ? 0.22 : options.world === 6 ? 0.72 : 0.4
      if (options.world === 6) p.vertical = Math.min(2.8, radial * 0.26)
      const slide = p.stun > 0 ? 0.4 : 0.72
      p.vx = (p.vx - nx * radial) * slide - nx * radial * bounce
      p.vz = (p.vz - nz * radial) * slide - nz * radial * bounce
      p.grace = 0.35
      const intensity = clamp(radial / 10, 0.12, 1)
      p.wallDrag = Math.max(p.wallDrag, intensity)
      if (p.wallTimer > 0) return
      p.energy = Math.max(0, p.energy - spinCost(1.1))
      p.wallTimer = 0.45
      state.events.push({
        kind: 'wall',
        s: p,
        added: gain(p, chargeRules.wall),
        x: p.x,
        z: p.z,
        nx: -nx,
        nz: -nz,
        intensity,
        ground,
      })
    }
  }
  function rotate(p, dt) {
    // Use this physics step's actual trajectory, never a selected route, to award energy.
    if (p.energy > 0 && !p.out) {
      if (p.flow === 'center') {
        p.energy = Math.min(100, p.energy + dt * centerRecovery)
        p.centerClock -= dt
        if (p.centerClock < -1e-9) {
          p.centerClock += 1
          const added = gain(p, chargeRules.center)
          if (added) state.events.push({ kind: 'recharge', s: p, added })
        }
      } else if (!p.flow) {
        const wear = (dt * floor.wear * (1.5 - p.eff / 100) * (1.3 - p.fit / 200)) / 4
        p.energy = Math.max(0, p.energy - spinCost(wear))
      }
    }
    const angular = p.energy > 0 ? spinRate(p) : 0
    p.spin += dt * p.sign * angular
    p.rpm = Math.round((angular * 30) / Math.PI)
  }
  // Keep ordinary recoil separate from the vulnerability created by defense.
  function parry(defender, attacker, nx, nz, speed) {
    attacker.stun = stunDuration
    attacker.intent = null
    attacker.lastInput = null
    attacker.planUntil = 0
    attacker.grace = 0.2
    const rebound = clamp(speed * 0.5, 3, 9)
    const extra = Math.max(0, rebound - (attacker.vx * nx + attacker.vz * nz))
    attacker.vx += extra * nx
    attacker.vz += extra * nz
    defender.attackWait = Math.min(defender.attackWait, hitInterval)
  }
  function finish(p) {
    const launch = 13 / Math.hypot(p.x, p.z)
    p.vx = p.x * launch
    p.vz = p.z * launch
    p.out = true
  }
  function strike() {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      dist = Math.hypot(dx, dz) || 0.00001
    if (dist >= 2 * radius) {
      separated = true
      return
    }
    if (a.evasion || b.evasion) {
      dodgeContact(a, b, state.events)
      dodgeContact(b, a, state.events)
      return
    }
    // Only a distinct impact may use a newly raised shield or an immediate counterattack.
    const contact =
      hitCooldown <= 0 ||
      (separated && (a.active === 'shield' || b.active === 'shield' || lastBlocker?.chasing))
    separated = false
    const nx = dx / dist,
      nz = dz / dist,
      over = (2 * radius - dist) / 2
    // Test the actual contact position, before the separation correction pushes either top outward.
    const atRisk = exposed(b) ? b : exposed(a) ? a : null
    a.x -= nx * over
    a.z -= nz * over
    b.x += nx * over
    b.z += nz * over
    const towardB = a.vx * nx + a.vz * nz
    const towardA = -b.vx * nx - b.vz * nz
    const relative = towardA + towardB
    if (relative <= 0) return
    const impulse = (relative * 1.69) / (1 / a.mass + 1 / b.mass)
    if (contact) {
      for (const [p, q] of [
        [a, b],
        [b, a],
      ]) {
        if (p.active === 'breaker' && p.chasing && (q.active === 'shield' || q.active === 'anchor')) {
          q.active = null
          q.parryReady = false
          q.buff = 0
          p.barriers++
          state.events.push({ kind: 'breakGuard', s: p })
        }
      }
    }
    const attack = (p, q) => {
      const counter = q.active === 'ring' && q.index === 2
      const shield = q.active === 'shield',
        anchor = q.active === 'anchor'
      const ring = p.active === 'ring'
      const strength = (0.6 * p.hit + 0.4 * p.speed) * (0.7 + p.fit * 0.005) * (0.6 + p.energy * 0.004)
      const pow =
        strength *
        (p.fury > 0 ? 1.2 : 1) *
        comboFactor(p) *
        (p.active === 'breaker' && p.chasing ? 2.25 : 1) *
        (p.wind ? 0.5 : 1) *
        (1 + (speedFactor(p) - 1) * 0.68) *
        (counter ? (p.buff > 0 ? 0.42 : 0.7) : 1) *
        clamp(0.48 + relative * 0.055, 0.55, 1.42)
      const ram = inside(q) ? 2.4 : 1.5
      const attackScale = ring
        ? [1, 3.1, 1.55, 2, 1.28, 1.35, 1.4, ram, 1.25, 1.7][p.index]
        : p.active === 'rush'
          ? 1.65
          : 1
      const pushScale = ring
        ? [2.6, 1, 1, 1.6, 1, 1.3, 1, ram, 1.15, 1.35][p.index]
        : p.active === 'shove'
          ? 2.1
          : 1
      const absorb = (shield ? 0.7 : anchor ? 0.3 : 1) * (q.stationed ? 0.8 : 1)
      const impact = pow * 0.034 * (1.5 - q.guard / 100) * attackScale * (p.sling > 0 ? 1.25 : 1)
      const absorbed = shield ? impact * shieldRules.reflect : 0
      const push =
        pow *
        (p.combo === 'Yan darbe' ? 1.5 : 1) *
        0.064 *
        (1.5 - q.bal / 100) *
        floor.slide *
        pushScale *
        (p.sling > 0 ? 1.5 : 1) *
        absorb
      return {
        damage: spinCost(impact - absorbed),
        absorbed: spinCost(absorbed),
        stagger: clamp((impact - absorbed) * 0.076, 0.16, 0.9),
        push,
        recoil: counter ? 0.63 : absorb,
        slow: ring && p.index === 4 && !anchor,
      }
    }
    const ab = attack(a, b),
      ba = attack(b, a)
    function receive(q, atk, dir) {
      const kick =
        ((options.world === 6 ? 1.21 : 1) *
          ((q.setBonus === 'titan' ? 0.82 : 1) * (impulse * atk.recoil + (contact ? atk.push : 0)))) /
        q.mass
      q.vx += dir * nx * kick
      q.vz += dir * nz * kick
      if (!contact) return
      if (options.world === 6 && kick > 5) q.vertical = Math.min(3, kick * 0.24)
      q.grace = 0.45
      q.wind = q.feint = q.retreat = 0
      q.combo = null
      if (q.sling > 0) {
        q.launches++
        q.sling = 0
      }
      q.parryReady = false
      q.recoil = clamp(atk.push * 0.035, 0.03, 0.32)
      q.stagger = atk.stagger
      q.energy = Math.max(0, q.energy - atk.damage)
      if (atk.slow) q.slow = 2.5
      q.loss += atk.damage
      if (q.active !== 'anchor') {
        q.buff = 0
        q.active = null
        q.chasing = false
      }
    }
    const ability = a.active === 'ring' ? a.index : b.active === 'ring' ? b.index : -1
    const special = ability >= 0
    const guarding = protectedTop
    const blocked = guarding(a) || guarding(b)
    // Snapshot before resolving either side. A block cannot itself be a finisher.
    // Driving a raised shield into a retreating or stationary opponent isn't a block.
    const intercepts = (p, q, inbound) =>
      contact && p.parryReady && !guarding(q) && !q.stun && inbound > relative * 0.25
    const defender = intercepts(a, b, towardA) ? a : intercepts(b, a, towardB) ? b : null
    const shield = defender?.active === 'shield' ? defender : null
    const parried = defender && (!shield || perfectShield(shield)) ? (defender === a ? b : a) : null
    // Reflect only the absorbed portion, once. Both hits are resolved together below.
    const reflected = shield === a ? ba.absorbed : shield === b ? ab.absorbed : 0
    if (shield) {
      const returnHit = shield === a ? ab : ba
      returnHit.damage += reflected
      shield.cooldown = shield.attackWait = shield.recovery = 0
      if (shield === b) next = state.time + 0.45
    }
    const ejected = atRisk && (atRisk === b ? towardB : towardA) > 0 ? atRisk : null
    const sling = a.sling > 0 || b.sling > 0
    const boosted = a.chasing || b.chasing || sling
    // Resolve protected hits and special effects before clearing either fighter's move.
    function specialHit(p, q, hit, inbound) {
      if (!contact || guarding(q) || p.stun) return
      const special = p.active === 'ring'
      if (inbound > relative * 0.25 || p.chasing) interruptOrbit(q, state.events, special && p.index === 5)
      if (special && p.index === 8) q.charge = Math.max(0, q.charge - 18)
      if (special && p.index === 9) p.haste = 3
      if (special && p.index === 6) {
        const healed = Math.min(100 - p.energy, 6, hit.damage * 2)
        p.energy += healed
        state.events.push({ kind: 'heal', s: p, healed })
      }
    }
    specialHit(a, b, ab, towardB)
    specialHit(b, a, ba, towardA)
    if (contact) {
      registerHit(a, b, towardB > relative * 0.25 || a.chasing, state.events, guarding(b))
      registerHit(b, a, towardA > relative * 0.25 || b.chasing, state.events, guarding(a))
      if (parried && shield) {
        shield.riposte = 1.5
        shield.parries++
      }
    }
    let critical = false
    if (contact && !ejected) {
      const critA = stress(a, b, ba.damage, state.hits, guarding(a))
      const critB = stress(b, a, ab.damage, state.hits, guarding(b))
      critical = critA || critB
    }
    receive(a, ba, -1)
    receive(b, ab, 1)
    if (contact) {
      state.hits++
      hitCooldown = hitInterval
      lastBlocker = shield
      if (parried === b) parry(a, b, nx, nz, relative)
      if (parried === a) parry(b, a, -nx, -nz, relative)
      if (ejected) finish(ejected)
      state.events.push({
        kind: 'hit',
        critical,
        shield,
        reflected,
        parried,
        ejected,
        sling,
        blocked,
        boosted,
        added: gain(a, chargeRules.hit),
        rivalAdded: gain(b, chargeRules.hit),
        nx,
        nz,
        ground,
        intensity: clamp(0.12 + relative / 20 + (special ? 0.21 : 0), 0.16, 1),
        x: (a.x + b.x) * 0.5,
        z: (a.z + b.z) * 0.5,
        special,
        ability,
        ab: ab.damage,
        ba: ba.damage,
      })
    }
  }
  state.step = (dt, controls, rivalControls = null) => {
    if (!state.launched || state.result) return
    state.time += dt
    state.field = fieldAt(options.world, state.time, state.hits)
    hitCooldown -= dt
    if (!options.pvp) {
      decide(state, seed)
      if (
        b.level >= 3 &&
        state.field?.hot &&
        state.field.lava.some((h) => Math.hypot(h.x - b.x, h.z - b.z) < 1.8)
      ) {
        b.plan = Math.hypot(b.x, b.z) < 2 ? 'left' : 'center'
        b.planUntil = state.time + 0.46
      }
      botTurn()
    }
    move(a, b, dt, controls)
    move(b, a, dt, rivalControls)
    if (['center', 'left', 'right'].includes(a.route)) a.habits[a.route] += dt
    strike()
    track(a, b, dt, state.events)
    track(b, a, dt, state.events)
    rotate(a, dt)
    rotate(b, dt)
    const lost = a.out || a.energy <= 0,
      won = b.out || b.energy <= 0
    if (won || lost || state.time >= 90) {
      const winner = won || lost ? Number(won) - Number(lost) : Math.sign(a.energy - b.energy)
      const reason =
        won && lost
          ? 'Çift eleme'
          : a.out || b.out
            ? 'Arena dışı'
            : a.shattered || b.shattered
              ? 'Parçalanma'
              : won || lost
                ? 'Dönüş durdu'
                : 'Süre doldu'
      state.result = { winner, reason }
    }
  }
  return state
}
