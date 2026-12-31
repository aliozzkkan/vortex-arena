import { worlds } from './environments.js'
import { bots, choices, paintNames, opponentFor, palette } from './rules.js'
import { adapt, minds } from './strategy.js'
export const titles = ['Bronz', 'Gümüş', 'Altın', 'Elmas', 'Usta']
export const rounds = ['Çeyrek final', 'Yarı final', 'Final']
export const prizes = [
  [4, 6],
  [1, 6],
  [2, 6],
  [3, 6],
  [0, 9],
]
export const champions = [
  { name: 'Kıvılcım', ids: [3, 4, 3, 1, 6], color: 12, style: 'Atak' },
  { name: 'Bazalt', ids: [7, 6, 4, 4, 4], color: 13, style: 'Sabırlı' },
  { name: 'Siper', ids: [2, 3, 6, 5, 5], color: 14, style: 'Savunmacı' },
  { name: 'Vega', ids: [8, 3, 2, 6, 6], color: 15, style: 'Fırsatçı' },
  { name: 'Helios', ids: [9, 6, 6, 6, 6], color: 16, style: 'Atak' },
]
export const quests = [
  ['rounds', 'İki düelloyu tamamla', 2, 60],
  ['wins', 'Bir düello kazan', 1, 50],
  ['laps', 'Üç tam tur at', 3, 70],
  ['center', 'Merkezi 8 saniye tut', 8, 75],
  ['combos', 'İki kombo yap', 2, 90],
  ['parries', 'Bir altın kalkan yap', 1, 95],
  ['skillHits', 'Üç saldırı isabet ettir', 3, 70],
]
export function career(raw = {}) {
  return {
    cups: Math.max(0, Math.floor(raw?.cups || 0)),
    round: [0, 1, 2].includes(raw?.round) ? raw.round : 0,
    attempt: Math.max(0, Math.floor(raw?.attempt || 0)),
    totals: raw?.totals || {},
    log: Array.isArray(raw?.log) ? raw.log.slice(0, 20) : [],
    daily: raw?.daily ?? {},
  }
}
export const league = (c) => Math.min(4, c.cups)
export const lock = (c, i, j) => prizes.findIndex(([slot, id], k) => k >= c.cups && i === slot && j === id)
export const prizeText = (i) => choices[prizes[i][0]][prizes[i][1]][0] + ' + ' + paintNames[12 + i] + ' boya'
export function today(c, now = new Date()) {
  const date = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate()
  if (c.daily.date !== date) c.daily = { date, progress: {}, taken: [] }
  return [quests[0], quests[1 + (date % 3)], quests[4 + (date % 3)]].map(([key, text, goal, gp]) => ({
    key,
    text,
    goal,
    gp,
    progress: Math.min(goal, Math.floor(c.daily.progress[key] || 0)),
    taken: c.daily.taken.includes(key),
  }))
}
export function claim(c, profile, id, now) {
  const item = today(c, now)[id]
  if (!item || item.taken || item.progress < item.goal) return false
  c.daily.taken.push(item.key)
  profile.points += item.gp
  return true
}
export function bracket(c, player, memory) {
  const rank = league(c),
    round = c.round,
    level = Math.min(5, rank + 1 + (round === 2 ? 1 : 0))
  const order = bots.map((_, i) => (i + rank + c.attempt) % bots.length)
  const semi = order[1 + ((rank + c.attempt) % 2)],
    other = order[3 + (c.attempt % 2)]
  const boss = champions[rank]
  const names = ['Sen', ...order.map((i) => bots[i].name), boss.name]
  const stages = [names, ['Sen', bots[semi].name, bots[other].name, boss.name], ['Sen', boss.name]]
  const botId = round === 0 ? order[0] : semi
  const world = [
    [0, 0, 1],
    [0, 2, 5],
    [4, 1, 3],
    [3, 5, 6],
    [2, 4, 6],
  ][rank][round]
  const ground = worlds[world].ground ?? (round + rank) % 3,
    hue = palette(player)[0]
  const bot =
    round === 2
      ? {
          ...boss,
          colors: [boss.color === hue ? 3 : boss.color, 11, 5, boss.color, 6],
          note: 'Lig şampiyonu',
        }
      : adapt(opponentFor(botId, ground, hue), memory, level)
  return {
    stages,
    rank,
    round,
    level,
    bot,
    ground,
    world,
    boss,
    personality: round === 2 ? boss.style : minds[botId],
    label: titles[rank] + ' · ' + rounds[round],
  }
}
export function recordMatch(c, d, info, now = new Date()) {
  if (!d.result || d.recorded) return ''
  d.recorded = true
  today(c, now)
  const p = d.a,
    won = d.result.winner === 1
  const stats = {
    rounds: 1,
    wins: +won,
    center: p.centerTime,
    laps: p.laps,
    combos: p.combos,
    parries: p.parries,
    skillHits: p.skillHits,
    evades: p.evades,
    critical: p.critical,
    breaks: +(won && d.b.shattered),
    hits: d.hits,
  }
  for (const [k, v] of Object.entries(stats)) {
    for (const result of [c.totals, c.daily.progress]) result[k] = (result[k] || 0) + v
  }
  c.log.unshift({
    bot: info.name,
    arena: info.arena,
    mode: info.match?.label ?? info.mode,
    result: d.result.winner,
    reason: d.result.reason,
    duration: Math.round(d.time),
    combos: p.combos,
    date: now.toLocaleDateString('tr-TR'),
  })
  c.log.length = Math.min(c.log.length, 20)
  if (!info.match) return ''
  if (!d.result.winner) return 'Beraberlik · Aynı turu tekrar oyna'
  if (!won) {
    c.round = 0
    c.attempt++
    return 'Elendin · Yeni eşleşmeler hazır'
  }
  if (++c.round < 3) return rounds[c.round] + ' için hazırsın'
  c.round = 0
  c.attempt++
  const i = c.cups++
  return i < 5
    ? titles[i] + ' kupası · ' + prizeText(i) + ' açıldı'
    : 'Usta kupası · ' + c.cups + '. şampiyonluk'
}
