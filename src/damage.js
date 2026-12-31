// Integrity belongs to a single bout. Only progression belongs in the garage.
export const damageInfo = [
  'Vuruş −%25',
  'Devir −%15',
  'Savunma −%25',
  'Enerji kazanımı −%25',
  'Yön tutuşu zayıf',
]
export const damaged = (p, i) => p.hp[i] <= 50
export function stress(target, attacker, damage, hit, protectedHit) {
  const critical = !protectedHit && !attacker.stun && (attacker.chasing || attacker.sling > 0) && damage >= 2
  if (critical) attacker.critical++
  // Concentrate fatigue at the contact layer. Other parts absorb the remaining shock.
  const focus = (hit + (attacker.index % 5)) % 5
  const shock = (damage * 4.8 + 1.2) * (critical ? 1.4 : 1)
  for (let k = 0; k < 5; k++) {
    const was = damaged(target, k)
    target.hp[k] = Math.max(0, target.hp[k] - shock * (k === focus ? 0.64 : 0.09))
    if (!was && damaged(target, k)) {
      if (k === 0) target.hit *= 0.75
      if (k === 2) target.guard *= 0.75
    }
  }
  if (critical && target.hp.filter((v) => v === 0).length >= 2) {
    target.shattered = true
    target.energy = 0
  }
  return critical
}
