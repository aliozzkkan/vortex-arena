// All timers use the same 120 Hz clock as collisions.
export const tricks = {
  feint: {
    id: 'feint',
    name: 'Aldat',
    icon: 'Move',
    cost: 10,
    desc: 'Rakibe hamle yapıp 0,3 sn sonra geri çekil. Erken kalkanı boşa çıkar.',
  },
  dodge: {
    id: 'dodge',
    name: 'Kaçın',
    icon: 'ChevronsRight',
    cost: 15,
    desc: '0,32 sn yana sıçra. İlk 0,2 sn içinde darbeden kaçarsan 2,5 sn boyunca +%20 devir kazan.',
  },
  breaker: {
    id: 'breaker',
    name: 'Kırıcı',
    icon: 'Hammer',
    cost: 35,
    desc: '1 sn hazırlan, ardından kalkanı del. Hazırlanırken vurulursan hamle iptal olur.',
  },
}
export function combatState() {
  return {
    wind: 0,
    evasion: 0,
    retreat: 0,
    feint: 0,
    haste: 0,
    dodgeWindow: 0,
    riposte: 0,
    combo: null,
    chain: 0,
    chainTime: 0,
    fury: 0,
    combos: 0,
    parries: 0,
    evades: 0,
    barriers: 0,
    skillHits: 0,
    critical: 0,
    habits: { center: 0, left: 0, right: 0, shield: 0, casts: 0, rush: 0, bluff: 0 },
  }
}
export function prepare(s, target, slot) {
  const dx = target.x - s.x,
    dz = target.z - s.z,
    d = Math.hypot(dx, dz) || 1
  if (slot === 'feint') {
    s.feint = 0.3
    s.vx = (dx / d) * 5
    s.vz = (dz / d) * 5
    s.habits.bluff++
  } else if (slot === 'breaker') {
    s.wind = 1
    s.vx *= 0.25
    s.vz *= 0.25
  } else if (slot === 'dodge') {
    // Choose the side with more space on a crowded rim.
    const sign = s.x * dz - s.z * dx >= 0 ? 1 : -1
    const force = s.setBonus === 'ghost' ? 12.5 : 9.5
    s.evasion = 0.32
    s.dodgeWindow = 1.6
    s.vx = (-dz / d) * force * sign
    s.vz = (dx / d) * force * sign
  }
  s.habits.casts++
  if (slot === 'defense') s.habits.shield++
  if (slot === 'attack') s.habits.rush++
  s.combo =
    slot === 'attack' && s.riposte > 0
      ? 'İntikam'
      : slot === 'attack' && s.dodgeWindow > 0 && s.active === 'shove'
        ? 'Yan darbe'
        : slot === 'attack' && s.sling > 0
          ? 'Girdap'
          : slot === 'special' && s.dwell >= 5
            ? 'Yıldız patlaması'
            : null
}
export function tickCombat(s, q, dt, events, aim) {
  for (const key of timers) if (s[key] > 0) s[key] = s[key] > dt + 1e-9 ? s[key] - dt : 0
  if (!s.chainTime) s.chain = 0
  if (s.wind > 0) {
    s.wind = Math.max(0, s.wind - dt)
    if (s.wind < 1e-8) {
      s.wind = 0
      s.chasing = true
      s.buff = 1.25
      aim(s, q, 15.5)
      events.push({
        kind: 'release',
        s,
        move: tricks.breaker,
        slot: 'breaker',
        angle: Math.atan2(q.z - s.z, q.x - s.x),
        x: s.x,
        z: s.z,
      })
    }
  }
  if (s.feint > 0 && (s.feint -= dt) < 1e-8) {
    s.feint = 0
    s.retreat = 0.32
    aim(s, q, -8.5)
    events.push({ kind: 'retreat', s })
  }
}
const timers = ['evasion', 'retreat', 'dodgeWindow', 'haste', 'riposte', 'chainTime', 'fury']
export function dodgeContact(p, q, events) {
  if (!p.evasion || q.evasion || p.avoided) return
  p.avoided = true
  const perfect = p.evasion >= 0.12 - 1e-9
  if (perfect) p.haste = 2.5
  p.evades++
  if (q.chasing) {
    q.chasing = false
    q.active = null
    q.buff = 0
    q.combo = null
  }
  events.push({ kind: 'avoid', s: p, perfect })
}
export function registerHit(p, q, inbound, events, guarded) {
  if (guarded || p.stun || !inbound) {
    p.chain = 0
    return
  }
  if (p.chasing) p.skillHits++
  if (p.combo && p.active) {
    p.combos++
    events.push({ kind: 'combo', s: p, label: p.combo })
  }
  if (++p.chain === 3) {
    p.chain = 0
    p.fury = 3
    p.combos++
    events.push({ kind: 'combo', s: p, label: 'Üçlü seri' })
  }
  p.chainTime = 4
}
export const comboFactor = (p) =>
  p.combo === 'İntikam'
    ? 1.45
    : p.combo === 'Yıldız patlaması'
      ? 1.6
      : p.combo === 'Girdap'
        ? 1.3
        : p.combo === 'Yan darbe'
          ? 1.2
          : 1
export const comboGuide = `<h3>Yeni hamleler</h3><p><span class="key-hint">B · </span>Aldat (10) ile rakibi kalkan açmaya zorla. <span class="key-hint">V · </span>Kırıcı (35) bir saniye sonra kalkana ve Çapa’ya işler. Hazırlık sırasında darbe alırsa iptal olur. <span class="key-hint">Shift · </span>Kaçın (15) ile 0,32 saniye yana sıçra. İlk 0,2 saniyedeki isabeti atlatırsan 2,5 saniye +%20 devir kazanırsın.</p>
<h3>Kombo rehberi</h3><p>Tam turdan sonra saldırı tuşuyla Girdap (+%30 hasar), altın kalkandan sonra 1,5 sn içinde saldırı tuşuyla İntikam (+%45), Kaçın’dan sonra 1,6 sn içinde Savur ile Yan darbe (+%20 hasar, +%50 itiş) yap. Merkezi 5 sn tutup özel hamle kullanırsan Yıldız patlaması (+%60) açılır. En fazla 4 sn arayla üç isabet, 3 sn boyunca +%20 vuruş gücü verir.</p>`
