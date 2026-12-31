import { worldName, worlds } from './environments.js'
import { today, bracket, prizeText, rounds, titles, champions } from './career.js'
import { sets, paints, terrains, setFor } from './rules.js'
export function synergy(ids) {
  const active = setFor(ids)
  return `<details class="sets" ${active ? 'open' : ''}><summary>Set bonusu · ${active?.name ?? '4 kombinasyon'}</summary>${sets.map((s) => `<p class="${s === active ? 'lit' : ''}"><b>${s.name} ${s === active ? '✓' : ''}</b> · ${s.effect}<br>${s.need}</p>`).join('')}</details>`
}
export function careerView(c, player, memory, tab, { icon, preview, esc }) {
  const match = bracket(c, player, memory)
  const { rank, round, bot, level } = match
  const quests = today(c)
  const tabs = ['Turnuva', 'Görevler', 'Garaj', 'Geçmiş']
  const banner = `<div class="champion" style="--medal:${paints[12 + rank]}"><div>${icon('Trophy')}</div><section><small>${c.cups} KUPA · 8 YARIŞMACI</small><h3>${titles[rank]} Ligi</h3><p>${rounds[round]} · ${worldName(match.world, terrains[match.ground].name)} · Sv. ${level}</p></section><img src="${preview.photo(bot)}" alt="${bot.name}"></div>`
  const nav = `<div class="career-tabs">${tabs.map((t, i) => `<button data-act="career" data-id="${i}" aria-pressed="${tab === i}">${t}${i === 1 && quests.some((q) => q.progress >= q.goal && !q.taken) ? ' •' : ''}</button>`).join('')}</div>`
  let body
  if (tab === 0) {
    const tree = match.stages
      .map(
        (stage, i) =>
          `<div class="${round === i ? 'now' : ''}"><small>${rounds[i]}</small>${stage.map((n, j) => (j % 2 ? '' : `<span>${j === 0 || i <= round ? esc(n) : 'Bekliyor'}<b>${i <= round ? esc(stage[j + 1]) : '—'}</b></span>`)).join('')}</div>`,
      )
      .join('')
    body = `${banner}<div class="tree">${tree}</div>
 <p>${match.world ? worlds[match.world].info + '<br>' : ''}Şampiyon <b>${match.boss.name}</b> · ${c.cups < 5 ? prizeText(rank) : 'Usta kupası'}<br>Üç maç kazanarak kupayı al. Yenilirsen çeyrek finale dönersin. Her turdan önce topacını düzenleyebilirsin.</p>
 <button class="primary" data-act="tournament">${bot.name} ile savaş ${icon('ChevronsRight')}</button>`
  } else if (tab === 1) {
    body = `<p>Her gün yerel saatle gece yarısında yenilenir. Tüm oyun modlarında ilerleyebilirsin.</p>${quests.map((q, i) => `<div class="quest"><div><b>${q.text}</b><small>${q.progress} / ${q.goal}</small><div class="track"><div style="width:${(100 * q.progress) / q.goal}%"></div></div></div><button class="thin" data-act="claim" data-id="${i}" ${q.progress < q.goal || q.taken ? 'disabled' : ''}>${q.taken ? 'Alındı' : (q.progress >= q.goal ? 'Al · ' : '') + q.gp + ' GP'}</button></div>`).join('')}`
  } else if (tab === 2) {
    body = `<div class="cups">${titles.map((title, i) => `<span style="--medal:${paints[12 + i]}" class="${i < c.cups ? 'won' : ''}">${icon('Trophy')}${title}</span>`).join('')}</div>
 <p>Şampiyonları yenerek nadir parçaları ve özel boyaları aç.</p>${titles.map((t, i) => `<div class="prize"><i style="background:${paints[i + 12]}"></i><b>${champions[i].name}</b><span>${prizeText(i)}</span>${icon(i < c.cups ? 'Check' : 'Lock')}</div>`).join('')}${synergy(player.ids)}`
  } else {
    const stats = {
      wins: 'Zafer',
      combos: 'Kombo',
      center: 'Merkez (sn)',
      laps: 'Tam tur',
      parries: 'Altın kalkan',
      evades: 'Kaçış',
      critical: 'Kritik',
      breaks: 'Parçalama',
    }
    body = `<div class="totals">${Object.entries(stats)
      .map(([k, t]) => `<span>${t}<b>${Math.floor(c.totals[k] || 0)}</b></span>`)
      .join('')}</div>
 <p>Kariyer istatistikleri · Son 20 düello</p>${c.log.map((row) => `<div class="history"><b data-w="${Number(row.result)}">${['Yenilgi', 'Berabere', 'Zafer'][row.result + 1]}</b><div>${esc(row.bot)} · ${esc(row.arena)}<small>${esc(row.mode)} · ${esc(row.reason)}</small></div><span>${Number(row.duration)} sn<small>${esc(row.date)}</small></span></div>`).join('') || '<p>İlk maçını tamamladığında geçmişin burada görünecek.</p>'}`
  }
  return nav + body
}
