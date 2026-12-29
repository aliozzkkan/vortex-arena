export const strategies = [
  'Temel rotalarla yaklaşır, aralıklı saldırır.',
  'Boş merkezi tutar ve enerji toplamaya çalışır.',
  'Tur yönünü okuyup bir sonraki virajda önünü keser.',
  'Kalkanından sakınır, hücumlarına savunmayla karşılık verir.',
  'Savunma açıklarını kollar ve kenardaki sersemlemeleri değerlendirir.',
]
export function botLevel(wins, setting = 0) {
  return Number.isInteger(setting) && setting >= 1 && setting <= strategies.length
    ? setting
    : Math.min(strategies.length, 1 + Math.floor(wins / 3))
}
export const protectedTop = (p) =>
  p.active === 'shield' || p.active === 'anchor' || (p.active === 'ring' && p.index === 2)

// Sample the visible state at a limited rate. No access to future input or extra thrust.
export function tacticalRoute(a, b, time) {
  if (b.level < 2) return null
  if (time < b.thinkAt) return b.tactic
  b.thinkAt = time + [0, 0, 0.55, 0.36, 0.24, 0.16][b.level]
  const gap = Math.hypot(a.x - b.x, a.z - b.z)
  const flank = a.flow === 'orbit' && (a.lap > 0.18 || a.orbitBoost > 0.065)
  const recover = b.energy < a.energy - 3 || b.charge < 40
  const hold = b.capture > 0 && (recover || b.dwell < 3.8) && a.lap < 0.84
  let route = null
  if (b.level >= 4 && protectedTop(a)) route = gap < 3.9 ? 'evade' : 'center'
  else if (b.level === 5 && (a.stun > 0 || (a.cooldown > 0.7 && !a.chasing && gap < 4.5))) route = 'cut'
  else if (b.level >= 3 && flank && !hold && (!recover || (a.lap > 0.68 && gap < 4))) route = 'intercept'
  else if (a.capture > (b.level === 2 ? 0.72 : 0.15) || a.stationed) route = 'cut'
  else if (b.sling > 0) route = 'cut'
  else if ((b.capture > 0 || recover) && gap > 2.1 && a.capture === 0 && (b.level > 2 || b.dwell < 3))
    route = 'center'
  b.tactic = route
  return route
}

// Extrapolate angular motion around the arena instead of leading along the tangent.
export function interceptAngle(p, q, gap, flight) {
  const r2 = q.x * q.x + q.z * q.z
  const omega = (q.x * q.vz - q.z * q.vx) / Math.max(1, r2)
  const t = flight ?? Math.min(0.68, Math.max(0.08, (gap - 1) / 10 + 0.13))
  const c = Math.cos(omega * t),
    s = Math.sin(omega * t)
  return Math.atan2(q.z * c + q.x * s - p.z, q.x * c - q.z * s - p.x)
}
