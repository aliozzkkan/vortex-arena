import { costs, maxLevel, levelOf, choices } from './rules.js'

export function profile(data = {}) {
  const levels = {}
  for (const [slot, parts] of choices.entries())
    for (const id of parts.keys()) {
      const value = levelOf(data?.levels, slot, id)
      if (Number.isInteger(value) && value > 1 && value <= maxLevel) levels[slot + '-' + id] = value
    }
  const count = (v) => (Number.isSafeInteger(v) && v > 0 ? v : 0)
  return { points: count(data?.points), rounds: count(data?.rounds), wins: count(data?.wins), levels }
}
export function award(state, duel) {
  if (!duel.result || duel.paid) return 0
  const win = duel.result.winner
  const earned = win === 1 ? 100 : win === 0 ? 70 : 50
  state.points += earned
  state.rounds++
  if (win === 1) state.wins++
  duel.paid = true
  return earned
}
export function upgrade(state, slot, id) {
  if (!choices[slot]?.[id]) return false
  const level = levelOf(state.levels, slot, id),
    cost = costs[level - 1]
  if (level >= maxLevel || state.points < cost) return false
  state.points -= cost
  state.levels[slot + '-' + id] = level + 1
  return true
}
