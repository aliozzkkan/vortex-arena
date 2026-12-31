import { tricks } from './tactics.js'
export const types = ['Saldırı Halkası', 'Ağırlık Diski', 'Zırh', 'Çekirdek', 'Uç']
export const stats = ['Vuruş', 'Hız', 'Savunma', 'Verim', 'Denge']
export const choices = [
  [
    ['Dişli Çelik', 16, -10, -6, 0, 0],
    ['Çift Kanatlı Karbon', -12, 16, -4, 0, 0],
    ['Hilal Titanyum', -10, -4, 14, 0, 0],
    ['Üçlü Krom', 12, 8, -8, -8, -4],
    ['Sekizgen Nikel', -4, -8, 8, -4, 8],
    ['Spiral Karbon', -6, 14, -6, -6, 4],
    ['Çift Hilal', -6, -4, 8, 8, -6],
    ['Kobalt Pençe', 14, -12, -8, -4, 10],
    ['Prizma', 2, 10, -4, -4, -4],
    ['Güneş Tacı', 10, 2, -4, -6, -2],
  ],
  [
    ['Tungsten', 6, -14, 0, 0, 8],
    ['Alüminyum', 0, 14, 0, 0, -14],
    ['Paslanmaz Çelik', 0, -10, 0, 14, -4],
    ['Bakır Volan', 6, -12, -6, 6, 6],
    ['Magnezyum', -6, 10, -6, 6, -4],
    ['Karbon Petek', -6, 12, -4, 4, -6],
    ['Osmiyum', 6, -12, 4, -6, 8],
  ],
  [
    ['Silikon', -6, 0, 16, -6, -4],
    ['Sert Seramik', 10, 0, -10, 0, 0],
    ['Karbon Fiber', 0, 10, -14, 4, 0],
    ['Kevlar', -4, -4, 10, 4, -6],
    ['Kobalt', 8, -6, 6, -4, -4],
    ['Aerojel', -4, 8, 6, -6, -4],
    ['Pulsar', 2, -6, 12, -4, -4],
  ],
  [
    ['Pirinç', 0, -8, 0, -8, 16],
    ['Seramik Rulman', 0, 0, 0, 14, -14],
    ['Çelik Yay', 8, 0, 4, -12, 0],
    ['Manyetik Mil', -4, 0, -6, 6, 4],
    ['Bronz Rotor', 6, -6, -4, -4, 8],
    ['Bakır Bobin', -4, 0, -4, 10, -2],
    ['Plazma', 6, 0, -6, 4, -4],
  ],
  [
    ['Geniş Polimer', 0, -10, 0, 0, 10],
    ['Sivri Seramik', 0, 0, 0, 10, -10],
    ['Yivli Kauçuk', 0, 10, 0, -10, 0],
    ['Safir Küre', -4, 4, -4, 8, -4],
    ['Tırtıklı Çelik', 6, -6, 0, -6, 6],
    ['Çivili Kauçuk', 0, -8, 4, -6, 10],
    ['Elmas Uç', 2, 4, -6, -4, 4],
  ],
]
export const terrains = [
  {
    name: 'Toprak',
    fit: [95, 26, 60, 49, 84, 80, 58],
    wear: 4.8,
    slide: 0.93,
    tone: 0xff7a2e,
    info: 'Yüksek sürtünme. Geniş polimer uç ve verimli bir çekirdek seç.',
  },
  {
    name: 'Cam',
    fit: [55, 96, 38, 81, 39, 24, 88],
    wear: 3.4,
    slide: 1,
    tone: 0x51e5c9,
    info: 'Hızlı, düzgün zemin. Sivri seramik uç ve yüksek hız avantaj sağlar.',
  },
  {
    name: 'Buz',
    fit: [32, 50, 95, 73, 70, 99, 74],
    wear: 2.8,
    slide: 1.12,
    tone: 0x62c6ff,
    info: 'Sert darbeler daha uzağa savurur. Yivli kauçuk ve denge öne çıkar.',
  },
]
export const skills = [
  {
    name: 'Meteor',
    cost: 60,
    desc: 'Rakibi 2,6 kat daha güçlü iter.',
    hint: 'Rakibi duvara iterek hızını düşür.',
  },
  {
    name: 'Makas',
    cost: 60,
    desc: 'Darbe hasarını 3,1 katına çıkarır.',
    hint: 'Rakibin enerjisini son darbeyle tüket.',
  },
  {
    name: 'Kontra',
    cost: 60,
    desc: 'Darbeyi emer ve 1,55 kat hasar verir.',
    hint: 'Gelen gücü %30 azaltır. Rakip yetenek kullanırsa %58 azaltır.',
  },
  {
    name: 'Yıldırım',
    cost: 60,
    desc: '2 kat hasar ve 1,6 kat itiş sağlar.',
    hint: 'Yakın mesafede hızla hücum et.',
  },
  {
    name: 'Kilit',
    cost: 60,
    desc: 'Rakibi 2,5 saniye yavaşlatır.',
    hint: 'İsabet edince rakibin itiş motoru zayıflar ve dönüşü yavaşlar.',
  },
  {
    name: 'Kasırga',
    cost: 60,
    desc: 'Rakibin turunu ve devir bonuslarını siler.',
    hint: '1,8 saniye boyunca merkez ve tur kazanımlarını durdurur.',
  },
  {
    name: 'Sifon',
    cost: 60,
    desc: 'Verdiğin darbe hasarının iki katı kadar dönüş enerjisi kazanırsın.',
    hint: 'En fazla 6 puan yeniler. Kalkanla durdurulabilir.',
  },
  {
    name: 'Koçbaşı',
    cost: 60,
    desc: 'Darbe gücünü ve itişi 1,5 katına çıkarır.',
    hint: 'Merkezdeki rakibe karşı ikisi de 2,4 katına çıkar.',
  },
  {
    name: 'Kırınım',
    cost: 60,
    desc: 'İlk vuruşta rakibin 18 yetenek enerjisini dağıtır.',
    hint: 'Kalkan ve Çapa engeller.',
  },
  {
    name: 'Gün Doğumu',
    cost: 60,
    desc: 'Vuruş gücü 1,7 katına çıkar.',
    hint: 'İsabet ederse 3 saniye boyunca %20 devir kazanırsın.',
  },
]
export const chargeRules = { max: 100, hit: 20, wall: 5, center: 5 }
export const centerRecovery = 1.5
export const skillIcons = [
  'Flame',
  'Swords',
  'Shield',
  'Zap',
  'Snowflake',
  'Tornado',
  'Orbit',
  'Hammer',
  'Hexagon',
  'Flame',
]
export const shieldRules = { duration: 2, perfect: 0.3, reflect: 0.65 }
export const perfectShield = (p) =>
  p.active === 'shield' && p.buff >= shieldRules.duration - shieldRules.perfect - 1e-9
export const moves = {
  attack: [
    {
      id: 'rush',
      name: 'Hücum',
      icon: 'Swords',
      cost: 20,
      desc: 'Rakibe atılır. İlk vuruş %65 daha fazla hasar verir.',
    },
    {
      id: 'shove',
      name: 'Savur',
      icon: 'ChevronsRight',
      cost: 40,
      desc: 'Rakibe atılır. İlk vuruşun itişini 2,1 katına çıkarır.',
    },
  ],
  defense: [
    {
      id: 'shield',
      name: 'Kalkan',
      icon: 'Shield',
      cost: 20,
      desc: '2 sn içinde gelen ilk darbenin %65’ini yansıtır, itişi %30 azaltır ve bekleme sürelerini sıfırlar. İlk 0,3 sn içinde saldıranı 1,5 sn sersemletir.',
    },
    {
      id: 'anchor',
      name: 'Çapa',
      icon: 'Anchor',
      cost: 40,
      desc: 'Merkeze çeker. 2 saniye Kilit’i önler, savrulmayı %70 azaltır. İlk saldıranı 1,5 saniye sersemletir.',
    },
  ],
}
export function skillSet(ring, loadout = {}) {
  const special = skills[ring]
  return {
    attack: moves.attack[loadout.attack] ?? moves.attack[0],
    defense: moves.defense[loadout.defense] ?? moves.defense[0],
    special: { ...special, id: 'ring', icon: skillIcons[ring] },
    ...tricks,
  }
}
export const paints = [
  '#ff5a0a',
  '#00beff',
  '#a778ff',
  '#ed2458',
  '#89de1d',
  '#e7ebf5',
  '#ffd028',
  '#0ad8ad',
  '#4365ff',
  '#ff86d5',
  '#b47649',
  '#42465a',
  '#68fff5',
  '#fb9944',
  '#d8fe52',
  '#cf59ff',
  '#ffe497',
]
export const paintNames = [
  'Turuncu',
  'Mavi',
  'Mor',
  'Kırmızı',
  'Yeşil',
  'Gümüş',
  'Altın',
  'Turkuaz',
  'Lacivert',
  'Pembe',
  'Bakır',
  'Grafit',
  'Kutup',
  'Amber',
  'Fosfor',
  'Orkide',
  'Şampanya',
]
export function palette(d) {
  return types.map((_, i) => d.colors?.[i] ?? d.color ?? 0)
}
export const presets = [
  { name: 'Kuzgun', ids: [0, 0, 2, 2, 0], color: 0 },
  { name: 'Pars', ids: [2, 2, 2, 0, 1], color: 1 },
  { name: 'Şimşek', ids: [1, 1, 0, 0, 2], color: 4 },
  { name: 'Gölge', ids: [2, 0, 1, 1, 2], color: 2 },
  { name: 'Şafak', ids: [3, 4, 3, 3, 3], color: 6, colors: [6, 5, 3, 6, 11] },
  { name: 'Ayaz', ids: [4, 3, 4, 4, 4], color: 7, colors: [7, 10, 8, 5, 7] },
  {
    name: 'Bora',
    ids: [5, 1, 0, 3, 2],
    color: 9,
    colors: [9, 5, 8, 9, 1],
    loadout: { attack: 0, defense: 0 },
  },
  {
    name: 'Mercan',
    ids: [6, 2, 3, 4, 3],
    color: 4,
    colors: [4, 11, 7, 5, 4],
    loadout: { attack: 0, defense: 1 },
  },
  {
    name: 'Atlas',
    ids: [7, 0, 4, 2, 4],
    color: 3,
    colors: [3, 10, 11, 6, 3],
    loadout: { attack: 1, defense: 0 },
  },
  { name: 'Tayf', ids: [8, 5, 5, 5, 5], color: 8, colors: [8, 1, 7, 6, 5] },
  { name: 'Kutup', ids: [4, 4, 5, 1, 5], color: 5, colors: [5, 1, 8, 7, 1] },
  { name: 'Hayalet', ids: [5, 5, 2, 1, 3], color: 2, colors: [2, 11, 5, 8, 3] },
]
export const bots = [
  { name: 'Pars', ids: [2, 2, 2, 0, 1], color: 1, tip: 2 },
  { name: 'Şafak', ids: [3, 3, 3, 4, 4], color: 6, tip: 3, loadout: { attack: 1, defense: 0 } },
  { name: 'Ayaz', ids: [4, 1, 4, 3, 3], color: 7, tip: 2, loadout: { attack: 0, defense: 1 } },
  ...presets.slice(6, 9).map((top, i) => ({ ...top, tip: [2, 3, 2][i] })),
]
export const sets = [
  {
    id: 'titan',
    name: 'Titan',
    need: 'Çelik veya Kobalt Pençe + Tungsten veya Osmiyum + Kobalt zırh',
    effect: '%18 daha az savrulma',
    parts: [[0, 7], [0, 6], [4], null, null],
  },
  {
    id: 'ghost',
    name: 'Hayalet',
    need: 'Karbon halka + Karbon Petek + Karbon Fiber',
    effect: '%32 daha uzağa kaçış',
    parts: [[1, 5], [5], [2], null, null],
  },
  {
    id: 'reactor',
    name: 'Reaktör',
    need: 'Bakır Volan + Bakır Bobin veya Plazma',
    effect: '%20 fazla yetenek enerjisi, −5 savunma',
    parts: [null, [3], null, [5, 6], null],
  },
  {
    id: 'ice',
    name: 'Buz avcısı',
    need: 'Sekizgen Nikel + Aerojel + Çivili Kauçuk',
    effect: 'Buz üzerinde %20 daha fazla tutuş',
    parts: [[4], null, [5], null, [5]],
  },
]
export const setFor = (ids) =>
  sets.find((set) => set.parts.every((part, i) => !part || part.includes(ids[i])))
export const costs = [50, 90, 150, 240]
export const maxLevel = costs.length + 1
export const levelOf = (levels, slot, id) => levels?.[slot + '-' + id] ?? 1
export const bonus = (level) => (level - 1) * 2
export function build(ids, levels = {}) {
  const scores = stats.map((_, k) => ids.reduce((a, p, i) => a + choices[i][p][k + 1], 50))
  const base = scores.slice()
  ids.forEach((id, i) => {
    scores[i] = Math.min(100, scores[i] + bonus(levelOf(levels, i, id)))
  })
  const [hit, speed, guard, eff, bal] = scores
  const fits = terrains.map(
    (t, i) =>
      Math.round(10 * (t.fit[ids[4]] * 0.5 + [eff, speed, bal][i] * 0.3 + [bal, eff, guard][i] * 0.2)) / 10,
  )
  return {
    setBonus: setFor(ids)?.id,
    base,
    scores,
    hit,
    speed,
    guard,
    eff,
    bal,
    fits,
    skill: skills[ids[0]],
    index: ids[0],
  }
}

export function opponentFor(botId, ground, playerColor) {
  const base = bots[botId]
  const colors = palette(base)
  if (colors[0] === playerColor) colors[0] = playerColor === 3 ? 1 : 3
  const ids = base.ids.slice()
  if (ground === 2) ids[4] = base.tip
  return { ...base, ids, colors }
}
