import { worlds, worldName } from './environments.js'
import { career, claim, today, lock, bracket, recordMatch, titles } from './career.js'
import { careerView, synergy } from './careerView.js'
import { setFor } from './rules.js'
import './style.css'
import './mobile.css'
import './workshop.css'
import { profile as newProfile, award, upgrade } from './progress.js'
import {
  Wrench,
  Boxes,
  Swords,
  Volume2,
  VolumeX,
  CircleHelp,
  Maximize,
  Minimize,
  Pencil,
  Layers,
  RotateCcw,
  Info,
  BookmarkPlus,
  ChevronsRight,
  ChevronRight,
  Shield,
  Gauge,
  Zap,
  Scale,
  X,
  Check,
  Trash2,
  ArrowLeft,
  Pause,
  Play,
  RotateCw,
  Palette,
  ChevronsUp,
  Hexagon,
  ChevronLeft,
  Snowflake,
  Anchor,
  Flame,
  Camera,
  ZoomIn,
  ZoomOut,
  Crosshair,
  Move,
  Tornado,
  Orbit,
  Hammer,
  Trophy,
  Lock,
} from 'lucide'
import {
  stats,
  types,
  choices,
  paints,
  terrains,
  build,
  presets,
  skills,
  skillIcons,
  opponentFor,
  skillSet,
  moves,
  chargeRules,
  palette,
  paintNames,
  levelOf,
  bonus,
  costs,
  maxLevel,
  bots,
} from './rules.js'
import { makePreview } from './preview.js'
import { sound, toggleSound, isMuted, unlockAudio } from './audio.js'
import { battleScreen } from './battle.js'
import { comboGuide } from './tactics.js'
import { botLevel, strategies, learn, adapt, minds } from './strategy.js'
import { launchRPM } from './duel.js'
import './league.css'
import './evolution.css'
import './touchWorkshop.css'
import './touchOverlays.css'
import './touchBattle.css'
import { touchLayout } from './touch.js'

const touch = matchMedia(touchLayout)
document.addEventListener('pointerup', unlockAudio, { capture: true, passive: true })
document.addEventListener('keydown', unlockAudio, { capture: true })
const icons = {
  Wrench,
  Boxes,
  Swords,
  Volume2,
  VolumeX,
  CircleHelp,
  Maximize,
  Minimize,
  Pencil,
  Layers,
  RotateCcw,
  Info,
  BookmarkPlus,
  ChevronsRight,
  ChevronRight,
  Shield,
  Gauge,
  Zap,
  Scale,
  X,
  Check,
  Trash2,
  ArrowLeft,
  Pause,
  Play,
  RotateCw,
  Palette,
  ChevronsUp,
  Hexagon,
  ChevronLeft,
  Snowflake,
  Anchor,
  Flame,
  Camera,
  ZoomIn,
  ZoomOut,
  Crosshair,
  Move,
  Tornado,
  Orbit,
  Hammer,
  Trophy,
  Lock,
}
export const icon = (n) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[
    n
  ]
    .map(
      ([t, a]) =>
        `<${t} ${Object.entries(a)
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ')}/>`,
    )
    .join('')}</svg>`
const $ = (x) => document.querySelector(x)
const esc = (x) =>
  x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const num = (x) => x.toLocaleString('tr-TR', { maximumFractionDigits: 1 })
document.querySelectorAll('[data-icon]').forEach((i) => (i.outerHTML = icon(i.dataset.icon)))
function load(k, fallback) {
  try {
    return JSON.parse(localStorage.getItem('vx.' + k)) ?? fallback
  } catch {
    return fallback
  }
}
function persist(k, v) {
  try {
    localStorage.setItem('vx.' + k, JSON.stringify(v))
    return true
  } catch {
    return false
  }
}
let current = load('project', structuredClone(presets[0])),
  ground = load('ground', 0),
  world = load('world', 0),
  saved = load('saved', [])
if (!worlds[world]) world = 0
ground = worlds[world].ground ?? (terrains[ground] ? ground : 0)
let separated = false,
  activeLayer = -1,
  fight = null,
  toastTimer
const dialog = $('#dialog')
const profile = newProfile(load('progress', {}))
const careerState = career(load('career', {}))
function openCareer(tab = 0) {
  modal('Kariyer', careerView(careerState, current, memory, tab, { icon, preview, esc }), 'career')
  dialog.scrollTop = 0
}
const memory = load('memory', {})
let difficulty = load('difficulty', 0)
if (!Number.isInteger(difficulty) || difficulty < 0 || difficulty > strategies.length) difficulty = 0
let botId = load('bot', 0)
if (!bots[botId]) botId = 0
function commitProfile() {
  const stored = persist('progress', profile)
  if (!stored) toast('İlerleme yalnızca bu oturumda geçerli')
}
function reward(duel, info) {
  const earned = award(profile, duel)
  if (earned) {
    Object.assign(memory, learn(memory, duel))
    persist('memory', memory)
    duel.prize = recordMatch(careerState, duel, info)
    persist('career', careerState)
    commitProfile()
  }
  return earned
}
const describe = (ids) => build(ids, profile.levels)
function rank(i, id = current.ids[i]) {
  return levelOf(profile.levels, i, id)
}
function initPreview() {
  const canvas = $('#preview')
  if (!canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'high-performance' })) {
    dialog.textContent =
      'VORTEX için WebGL 2 gerekiyor. Tarayıcında donanım hızlandırmayı açıp sayfayı yenile.'
    dialog.showModal()
    throw Error('WebGL2 unavailable')
  }
  return makePreview(canvas)
}
const preview = initPreview()
function toast(s) {
  $('#toast').textContent = s
  $('#toast').className = 'up'
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => ($('#toast').className = ''), 2300)
}
function abilityArt(id) {
  if (id !== 0) return `<span class="skillfx">${icon(skillIcons[id])}</span>`
  return `<svg class="meteor" viewBox="0 0 140 110" fill="none" aria-hidden="true">
 <defs><linearGradient id="streak" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffb011"/><stop offset=".4" stop-color="#ff5200"/><stop offset="1" stop-color="#ff5100" stop-opacity="0"/></linearGradient>
 <filter id="shine"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <g fill="url(#streak)">
 <path d="M39 85L25 77 33 48 115 -8 84 24 140 0 106 30 145 19 68 81Z" filter="url(#shine)"/>
 <path d="M21 73L39 41 110 -5 76 27 150 -2 101 35 130 25 59 79 34 87Z"/>
 <path d="M61 84L99 48 148 26ZM18 61L30 38 89 5ZM74 90L120 52 142 44Z"/>
 </g><g fill="#ff7412"><path d="M23 37l26-17-17 16ZM81 80l14-12-6 10ZM51 96l20-13-14 12ZM3 62l14-13-5 11Z"/><circle cx="73" cy="99" r="2"/><circle cx="9" cy="77" r="2"/></g>
 <path d="M20 71L35 46 60 39 91 24 74 47 110 32 73 64 56 82 31 88Z" fill="#ffbd32"/>
 <path d="M18 68L34 45 56 43 70 58 58 79 34 88 20 81Z" fill="#fffb9a"/>
 <path d="M22 67L36 47 56 46 65 58 55 77 33 84 22 78Z" fill="#a82705"/>
 <path d="M24 69L35 53 47 51 46 65 34 75ZM47 69L60 55 61 62 52 73 38 80Z" fill="#270d09"/>
 <path d="M13 88l7-5-3 6ZM20 95l15-7-7 6ZM52 57l15-13-10 13Z" fill="#fff3b1"/></svg>`
}
function update(d = current) {
  const s = describe(d.ids),
    set = skillSet(s.index, d.loadout)
  preview.update(d)
  $('#name').textContent = d.name
  const opponent = adapt(
    opponentFor(botId, ground, palette(d)[0]),
    memory,
    botLevel(profile.wins, difficulty),
  )
  $('#matchup').innerHTML =
    `${icon('Gauge')} <span>Sen <b>${launchRPM(s.speed)}</b></span><i>VS</i><span>${opponent.name} <b>${launchRPM(build(opponent.ids).speed)}</b></span> dev/dk ${icon('ChevronRight')}`
  $('#funds').textContent = num(profile.points) + ' GP'
  $('[data-act=career]').classList.toggle(
    'payable',
    today(careerState).some((q) => q.progress === q.goal && !q.taken),
  )
  const colors = palette(d)
  $('.partlist').innerHTML = types
    .map(
      (t, i) =>
        `<button data-act="part" data-id="${i}" class="part"><img src="${preview.photo(d, i)}" alt=""><span><small>${t}<em class="rank ${rank(i, d.ids[i]) > 1 ? 'up' : ''}">Sv. ${rank(i, d.ids[i])}</em></small><b>${choices[i][d.ids[i]][0]}</b></span>${icon('ChevronRight')}</button>`,
    )
    .join('')
  $('#stats').innerHTML = stats
    .map(
      (t, i) =>
        `<div class="stat"><div>${icon(['Swords', 'Gauge', 'Shield', 'Zap', 'Scale'][i])}${t}<strong>${s.scores[i]}</strong></div><div class="track"><div style="width:${s.scores[i]}%"></div></div></div>`,
    )
    .join('')
  $('#skill').innerHTML =
    `${abilityArt(s.index)}<small>${setFor(d.ids)?.name ?? 'Yetenek seti'} ${icon('ChevronRight')}</small><b>${s.skill.name}</b><span>${set.attack.name} · ${set.defense.name}</span>`
  $('#paints').innerHTML = paints
    .slice(0, 6)
    .map(
      (c, i) =>
        `<button data-act="paint" data-id="${i}" title="Tümünü boya · ${paintNames[i]}" style="--sw:${c}" aria-pressed="${colors.every((c) => c === i)}"></button>`,
    )
    .join('')
  $('#grounds').innerHTML = terrains
    .map(
      (t, i) =>
        `<button class="terrain land${i}" data-act="terrain" data-id="${i}" aria-pressed="${i === ground}" title="${t.info}"><b>${ground === i ? worldName(world, t.name) : t.name}</b><span>${num(s.fits[i])} <em>uyum</em></span>${i === ground ? icon('Check') : ''}</button>`,
    )
    .join('')
}
function refresh() {
  update()
  persist('project', current)
  persist('ground', ground)
  persist('world', world)
}
function modal(title, body, mode = '') {
  dialog.className = mode
  dialog.innerHTML = `<div class="topline"><h2>${title}</h2><button class="icon" data-act="close" aria-label="Kapat">${icon('X')}</button></div>${body}`
  if (!dialog.open) dialog.showModal()
}
function close() {
  dialog.close()
}
dialog.addEventListener('close', () => {
  if (activeLayer !== -1) {
    activeLayer = -1
    preview.select(-1)
    update()
  }
  if (fight) fight.unpause()
})
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
  }
})
function parts(i, tab = 'parts', upgraded = false) {
  activeLayer = i
  preview.select(i)
  const id = current.ids[i],
    level = rank(i),
    color = palette(current)[i]
  const tabs = `<div class="tabs">${[
    ['parts', 'Parça seç', 'Layers'],
    ['color', 'Boya', 'Palette'],
    ['upgrade', 'Geliştir', 'ChevronsUp'],
  ]
    .map(
      ([key, label, ic]) =>
        `<button data-act="layer-tab" data-tab="${key}" aria-pressed="${key === tab}">${icon(ic)} ${label}</button>`,
    )
    .join('')}</div>`
  const arrows = (dir) =>
    `<button class="icon" data-tab="${tab}" data-act="step-layer" data-id="${dir}" aria-label="${dir > 0 ? 'Sonraki' : 'Önceki'} katman">${icon(dir > 0 ? 'ChevronRight' : 'ChevronLeft')}</button>`
  const featured = `<div class="display-part ${upgraded ? 'raised' : ''}">${arrows(-1)}<img alt="" src="${preview.photo(current, i)}">${arrows(1)}</div>
  <div class="part-label"><h3>${choices[i][id][0]}</h3><b>Sv. ${level}</b></div>`
  let body
  if (tab === 'color') {
    body = `${featured}<p>${types[i]} rengi &nbsp; · &nbsp; <b>${paintNames[color]}</b></p>
    <div class="paint-grid">${paints.map((c, j) => `<button ${j >= 12 + careerState.cups ? 'disabled' : ''} style="--sw:${c}" title="${paintNames[j]}" aria-label="${paintNames[j]}" data-act="dye" data-id="${j}" aria-pressed="${j === color}">${j === color ? icon('Check') : ''}</button>`).join('')}</div>
    <p class="panel-note">Son beş rengi lig kupalarıyla açabilirsin.</p>
    <button class="primary" data-act="close">Tamam ${icon('Check')}</button>`
  } else if (tab === 'upgrade') {
    const cost = costs[level - 1],
      max = level >= maxLevel,
      enough = profile.points >= cost
    const score = describe(current.ids).scores[i]
    const delta = Math.min(100 - score, 2)
    body = `${featured}
     <div class="steps">${Array.from({ length: maxLevel }, (_, k) => `<span class="${k < level ? 'on' : ''}"></span>`).join('')}</div>
     <div class="level-data"><span>${stats[i]} <strong>${score}${max ? '' : ` → ${score + delta}`}</strong></span>
     <span>Bakiye <strong>${num(profile.points)} GP</strong></span></div>
     <p class="panel-note">${upgraded ? 'Seviye yükseldi! ' : ''}${max ? 'Bu parçayı en yüksek seviyeye çıkardın.' : delta === 0 ? 'Bu tasarımda 100 puana ulaştın. Diğer tasarımların gelişmeden yararlanır.' : `Her seviye bu parçayı kullanan tüm tasarımlarına +2 ${stats[i].toLocaleLowerCase('tr-TR')} kazandırır.`}</p>
     <button class="primary" data-act="level" ${enough && !max ? '' : 'disabled'}>${icon('ChevronsUp')}${max ? 'En yüksek seviye' : `Geliştir · ${cost} GP`}</button>
     ${!max && !enough ? `<p class="panel-note">${cost - profile.points} GP daha gerekiyor. Botlarla düello yaparak puan kazan.</p>` : ''}
     <button class="thin all-levels" data-act="wallet">Tüm parçaları gör</button>`
  } else {
    const cards = choices[i]
      .map(([name, ...mods], j) => {
        const d = structuredClone(current)
        d.ids[i] = j
        const fit = describe(d.ids).fits[ground],
          lvl = rank(i, j)
        mods[i] += bonus(lvl)
        const required = lock(careerState, i, j)
        return `<button class="choice" ${required >= 0 ? 'disabled' : ''} data-act="equip" data-id="${j}" aria-pressed="${current.ids[i] === j}">
      <img alt="" src="${preview.photo(d, i)}"><span><b>${name}<em>Sv. ${lvl}</em></b>
      <span class="mods">${mods.map((v, k) => (v ? `<i class="${v < 0 ? 'minus' : ''}">${v > 0 ? '+' : ''}${v} ${stats[k]}</i>` : '')).join('')}</span>
      <span class="muted">${required >= 0 ? titles[required] + ' kupası · ' : ''}${i === 0 ? `${skills[j].name} · ` : ''}${terrains[ground].name} uyumu ${num(fit)}</span></span>${j === id ? icon('Check') : icon('ChevronRight')}</button>`
      })
      .join('')
    body = `<div class="choices">${cards}</div>${synergy(current.ids)}`
  }
  modal(types[i], tabs + body, 'drawer workshop')
  dialog.scrollTop = 0
  dialog.querySelectorAll('.choice').forEach((el, j) => {
    el.onmouseenter = () => {
      const d = structuredClone(current)
      d.ids[i] = j
      preview.update(d)
    }
    el.onmouseleave = () => preview.update(current)
  })
}
function wallet() {
  activeLayer = -1
  preview.select(-1)
  preview.update(current)
  modal(
    'Parçaları geliştir',
    `<div class="balance"><span>${icon('Hexagon')} ${num(profile.points)} GP</span><small>${profile.rounds} maç &nbsp; · &nbsp; ${profile.wins} zafer</small></div>
  <p>Geliştirme puanı her biten turda verilir. Galibiyet 100, beraberlik 70, mağlubiyet 50 GP kazandırır.</p>
  ${types
    .map((t, i) => {
      const level = rank(i),
        cost = costs[level - 1]
      return `<button class="choice summary-row" data-act="select-level" data-id="${i}"><img src="${preview.photo(current, i)}" alt=""><span><small>${t} · Sv. ${level}</small><b>${choices[i][current.ids[i]][0]}</b></span><strong class="${cost <= profile.points ? 'can' : ''}">${cost ? cost + ' GP' : 'Maks.'}</strong>${icon('ChevronRight')}</button>`
    })
    .join('')}`,
    'wallet-modal',
  )
}
function configureSkills() {
  const set = skillSet(current.ids[0], current.loadout)
  const row = (
    slot,
    m,
    i,
  ) => `<button class="ability-card ${slot}" data-act="kit" data-slot="${slot}" data-id="${i}" aria-pressed="${m === set[slot]}">
   <div>${icon(m.icon)}<b>${m.name}</b><em>${icon('Zap')}${m.cost}</em></div><span>${m.desc}</span>
 </button>`
  const pair = (slot, title, key) =>
    `<h3>${title}<kbd>${key}</kbd></h3><div class="ability-options">${moves[slot].map((m, i) => row(slot, m, i)).join('')}</div>`
  const pos = dialog.open ? dialog.scrollTop : 0
  modal(
    'Yetenek seti',
    `<p>Her çarpışma +${chargeRules.hit}, duvardan sekme +${chargeRules.wall} yetenek enerjisi verir. Merkezde saniyede +5 kazanırsın. Bir saldırı ve bir savunma seç.</p>
 ${pair('attack', 'Saldırı', 'Q')}${pair('defense', 'Savunma', 'E')}
 <h3>Özel · ${choices[0][current.ids[0]][0]}<kbd>Boşluk</kbd></h3>
 <div class="ability-card special"><div>${icon(set.special.icon)}<b>${set.special.name}</b><em>${icon('Zap')}${set.special.cost}</em></div><span>${set.special.desc} ${set.special.hint}</span></div>
 ${synergy(current.ids)}<details><summary>Kaçınma, aldatma ve kombolar</summary>${comboGuide}</details>
 <p class="tip">Özel yetenek saldırı halkasına bağlıdır. Normal bekleme süresi 2 sn, özel yetenekte 3 sn. Kalkan gelen saldırıyı yansıtırsa bekleme biter.</p>
 <button class="primary" data-act="close">Tamam ${icon('Check')}</button>`,
    'skills-modal',
  )
  dialog.scrollTop = pos
}
function arenaMenu() {
  const level = botLevel(profile.wins, difficulty)
  const rivals = bots.map((b, i) => adapt(opponentFor(i, ground, palette(current)[0]), memory, level))
  const levels = ['Oto', ...strategies.map((_, i) => i + 1)]
  modal(
    'Arena',
    `<p>Rakibini seç</p><div class="bots">${rivals.map((bot, i) => `<button data-act="bot" data-id="${i}" aria-pressed="${i === botId}"><img alt="" src="${preview.photo(bot)}"><b>${bot.name}</b><small>${build(bot.ids).skill.name}</small></button>`).join('')}</div>
  <div class="difficulty-heading">Bot seviyesi <span>${difficulty ? 'Sabit' : 'Her 3 galibiyette bir seviye'} · Sv. ${level}</span></div>
  <div class="difficulty">${levels.map((label, i) => `<button data-act="difficulty" data-id="${i}" aria-pressed="${difficulty === i}">${label}</button>`).join('')}</div>
  <p class="strategy">${minds[botId]} · ${strategies[level - 1]} ${rivals[botId].note}</p>
  <div class="world-select">${worlds.map((w, i) => `<button data-act="world" data-id="${i}" aria-pressed="${i === world}" style="--tint:${w.tint}">${icon(w.icon)}${w.name}</button>`).join('')}</div>
  <p class="field-guide">${worlds[world].info} <b>${terrains[ground].name} · ${num(describe(current.ids).fits[ground])} uyum</b></p>
  <button class="mode" data-act="play">${icon('Swords')}<span><b>Hızlı maç</b>${worldName(world, terrains[ground].name)} arenasında tek düello.</span>${icon('ChevronRight')}</button>
  <button class="mode" data-act="series">${icon('Layers')}<span><b>Üçlü seri</b>Toprak, cam ve buzda üç tur. Bir parça değiştirebilirsin.</span>${icon('ChevronRight')}</button>`,
    'arena-menu',
  )
}
function library() {
  const group = ([d, n]) =>
    `<div class="saved"><button data-act="load" data-id="${n}"><img src="${preview.photo(d)}" alt=""><b>${esc(d.name)}</b><small>${describe(d.ids).skill.name}</small></button>${n >= presets.length ? `<button data-act="delete" data-id="${n}" title="Sil" class="icon">${icon('Trash2')}</button>` : ''}</div>`
  modal(
    'Koleksiyon',
    `<p>Bir tasarımı seçerek atölyede düzenle.</p><div class="shelf">${presets.map((d, i) => group([d, i])).join('')}</div>
 <div class="topline"><h3>Kayıtlı tasarımlar</h3><button class="thin" data-act="save">${icon('BookmarkPlus')}Kaydet</button></div>
 ${saved.length ? `<div class="shelf">${saved.map((d, i) => group([d, i + presets.length])).join('')}</div>` : '<p>Topaçların bu cihazdaki tarayıcıya kaydedilir.</p>'}`,
    'wide',
  )
}
function split(toggle) {
  separated = toggle
  preview.explode(toggle)
  $('[data-act="explode"] span').textContent = toggle ? 'Birleştir' : 'Katmanları ayır'
  $('[data-act="explode"]').setAttribute('aria-pressed', toggle)
}
function editName(save) {
  modal(
    save ? 'Koleksiyona kaydet' : 'Topacın adı',
    `<form><input aria-label="Topacın adı" required maxlength="14" value="${esc(current.name)}" autocomplete="off"><button type="submit" class="primary">${save ? 'Kaydet' : 'Uygula'} ${icon('Check')}</button></form>`,
  )
  const input = $('dialog input')
  input.select()
  $('dialog form').onsubmit = (e) => {
    e.preventDefault()
    const val = input.value.trim()
    if (!val) {
      input.focus()
      return
    }
    current.name = val
    if (save) {
      saved.unshift(structuredClone(current))
      toast(persist('saved', saved) ? 'Koleksiyona kaydedildi' : 'Kayıt yalnızca bu oturumda geçerli')
    }
    close()
    refresh()
  }
}
function setAudio() {
  const b = $('[data-act="audio"]')
  b.innerHTML = icon(isMuted() ? 'VolumeX' : 'Volume2')
  b.title = isMuted() ? 'Sesi aç' : 'Sesi kapat'
}
let workshopScroll = 0
function goHome() {
  if (fight) fight.stop()
  fight = null
  $('#home').hidden = false
  $('#battle').hidden = true
  preview.visible(true)
  refresh()
  document.body.classList.remove('playing')
  window.scrollTo(0, workshopScroll)
  setAudio()
}
function start(series = false, match = null) {
  if (dialog.open) close()
  workshopScroll = window.scrollY
  window.scrollTo(0, 0)
  $('#home').hidden = true
  $('#battle').hidden = false
  preview.visible(false)
  document.body.classList.add('playing')
  fight = battleScreen({
    stickRight: load('stickRight', false) === true,
    rememberSide: (right) => persist('stickRight', right),
    player: structuredClone(current),
    botId,
    match,
    openCareer,
    locked: (slot, id) => lock(careerState, slot, id) >= 0,
    difficulty: match?.level ?? difficulty,
    memory,
    profile,
    reward,
    modify: wallet,
    world: match?.world ?? (series ? 0 : world),
    id: match?.ground ?? (series ? 0 : ground),
    series,
    icon,
    goHome,
    esc,
  })
}
document.addEventListener('click', async (e) => {
  let b = e.target.closest('button[data-act]')
  if (!b) return
  const action = b.dataset.act,
    i = Number(b.dataset.id)
  if (action !== 'audio') sound()
  switch (action) {
    case 'career':
      openCareer(i)
      break
    case 'claim':
      if (claim(careerState, profile, i)) {
        commitProfile()
        persist('career', careerState)
        sound('upgrade')
        update()
      }
      openCareer(1)
      break
    case 'tournament':
      start(false, bracket(careerState, current, memory))
      break
    case 'audio':
      toggleSound()
      setAudio()
      sound()
      break
    case 'fullscreen':
      try {
        if (document.fullscreenElement) await document.exitFullscreen()
        else await document.documentElement.requestFullscreen()
      } catch {
        toast('Tam ekran bu tarayıcıda desteklenmiyor.')
      }
      break
    case 'garage':
      window.scrollTo(0, 0)
      split(false)
      break
    case 'explode':
      split(!separated)
      break
    case 'paint':
      current.color = i
      delete current.colors
      refresh()
      break
    case 'difficulty':
      difficulty = i
      persist('difficulty', i)
      arenaMenu()
      break
    case 'bot':
      botId = i
      persist('bot', i)
      update()
      arenaMenu()
      break
    case 'wallet':
      wallet()
      break
    case 'select-level':
      parts(i, 'upgrade')
      break
    case 'palette':
      parts(0, 'color')
      break
    case 'layer-tab':
      parts(activeLayer, b.dataset.tab)
      break
    case 'step-layer':
      parts((activeLayer + i + types.length) % types.length, b.dataset.tab)
      break
    case 'dye': {
      if (i >= 12 + careerState.cups) break
      const colors = palette(current)
      colors[activeLayer] = i
      current.colors = colors
      current.color = colors[0]
      sound('equip')
      refresh()
      parts(activeLayer, 'color')
      break
    }
    case 'level': {
      const slot = activeLayer
      if (!upgrade(profile, slot, current.ids[slot])) break
      commitProfile()
      sound('upgrade')
      refresh()
      parts(slot, 'upgrade', true)
      break
    }
    case 'part':
      parts(i)
      break
    case 'world':
      world = i
      ground = worlds[i].ground ?? ground
      refresh()
      arenaMenu()
      break
    case 'terrain':
      world = 0
      ground = i
      refresh()
      break
    case 'equip':
      if (lock(careerState, activeLayer, i) >= 0) break
      current.ids[activeLayer] = i
      close()
      sound('equip')
      refresh()
      break
    case 'reset':
      current = structuredClone(presets[0])
      split(false)
      refresh()
      toast('Kuzgun parçaları geri yüklendi')
      break
    case 'close':
      close()
      break
    case 'skill':
      configureSkills()
      break
    case 'kit': {
      const slot = b.dataset.slot
      current.loadout = { ...current.loadout, [slot]: i }
      refresh()
      configureSkills()
      dialog.querySelector(`[data-slot="${slot}"][data-id="${i}"]`).focus({ preventScroll: true })
      break
    }
    case 'performance':
      modal(
        'Performans',
        `<p>Her özellik 50 puandan başlar. Seçtiğin parçalar 250 temel puanı beş özelliğe dağıtır. Her ek seviye o katmanın özelliğini 2 puan artırır. Bir özelliğin üst sınırı 100 puandır.</p>${stats.map((t, k) => `<p><b>${t}</b> &nbsp;${['Çarpışmanın gücünü artırır.', 'Hareketini ve saldırı gücünü artırır.', 'Darbelerden daha az enerji kaybedersin.', 'Dönerken daha az enerji harcarsın.', 'Daha az savrulur, merkeze daha kolay dönersin.'][k]}</p>`).join('')}<h3>${terrains[ground].name} uyumu</h3><p>${terrains[ground].info} Uyum puanının yarısı uçtan, kalanı ${['verim ve dengeden', 'hız ve verimden', 'denge ve savunmadan'][ground]} gelir.</p>`,
      )
      break
    case 'help':
      modal(
        'Nasıl oynanır?',
        `<h3>01 &nbsp; Topacını kur</h3><p>Beş parçadan birini seç ve materyalini değiştir. Boya sekmesinde her katmana ayrı renk ver. Modeli sürükleyerek döndür. Uç ile zemin uyumu, gücü ve enerji kaybını etkiler.</p>
 <h3>02 &nbsp; Fırlat ve yönlendir</h3><p>Arenada hedefe dokunarak fırlat. ${touch.matches ? 'Yön çubuğunu sürükle. Ne kadar uzağa çekersen o kadar kuvvetli yön verirsin. Bıraktığında rakibi otomatik takip edersin. Duraklatma menüsünden çubuğun tarafını değiştirebilirsin.' : 'Basılı tutup sürükle veya WASD ve ok tuşlarıyla yön ver. Topaç kendi ivmesini korur.'}</p>
 <h3>03 &nbsp; Yeteneklerini kullan</h3><p>Atölyedeki Yetenek seti kartından saldırı ve savunmanı seç. Çarpışmalar 20, duvardan sekmeler 5 enerji verir. ${touch.matches ? 'Bir parmağınla yön verirken diğer parmağınla hücum, savunma veya özel yeteneğine dokun. Şimşek işaretinin yanındaki sayı enerji bedelidir.' : 'Q ile saldır, E ile savun veya Boşluk ile halkanın özel yeteneğini kullan.'}</p>
 <h3>04 &nbsp; Merkez veya tur</h3><p>Merkezi tut düğmesiyle yeşil halkaya yerleş. 0,85 saniye tek başına kalırsan devrin %30’a kadar artar. Saniyede 1,5 dönüş enerjisi ve 5 yetenek enerjisi toplar, %20 daha az savrulursun. Sol tur veya Sağ tur düğmesiyle dönebilirsin. Kesintisiz turda zemin enerji tüketmez. Her tur %20 devir kazandırır, sınır %40. Darbe alan rakibin turu bozulur. Dört saniye içinde çarparsan Sapan vuruşu yaparsın. Ani ters dönüş hızını düşürür. Aynı düğmeye tekrar dokunmak otomatik takibe döndürür.</p>
 <h3>05 &nbsp; Kamerayı yönet</h3><p>${touch.matches ? 'Kamera simgesine dokun. Tek parmakla döndür, iki parmağınla kaydır veya yakınlaş. Joystick her zaman ekrandaki yöne göre çalışır.' : 'C veya kamera düğmesiyle serbest kameraya geç. Sürükleyerek döndür, tekerlekle yakınlaş. WASD veya sağ tuşla sürükleyerek kaydır. R ile ortala.'}</p>
 <h3>06 &nbsp; Düelloyu kazan</h3><p>Duvara çarpan topaç yavaşlar. Kalkan açarsan gelen saldırının %65’i rakibe döner ve bekleme sürelerin sıfırlanır. Darbe ilk 0,3 saniyede gelirse rakip 1,5 saniye sersemler. Çapa da ilk saldıranı sersemletir. Kırmızı şeritte “Vur!” işaretini görünce tekrar vurup onu dışarı atabilirsin. Rakibin dönüşü biterse de kazanırsın. 90 saniye sonunda dönüş enerjisi yüksek olan kazanır.</p>
 ${comboGuide}
 <h3>Parça hasarı</h3><p>İsmin altındaki beş çizgi sırasıyla halka, disk, zırh, çekirdek ve ucu gösterir. Yarı cana inince vuruş, devir, savunma, enerji kazanımı veya yön tutuşu zayıflar. İki parça tamamen kırılmışsa kritik darbe topacı parçalar. Her maç yeni parçalarla başlar.</p>
 <h3>07 &nbsp; Geliştir</h3><p>Her biten turda galibiyet için 100, beraberlik için 70, mağlubiyet için 50 geliştirme puanı (GP) kazanırsın. Sağ üstteki GP düğmesinden bir parça seç. Bir parçanın seviyesi onu kullanan tüm topaçlarına yansır. Arena’da bot seviyesi otomatikse her 3 galibiyette bir artar. İstersen 1 ile 5 arasında sabitleyebilirsin.</p>`,
      )
      break
    case 'save':
      editName(true)
      break
    case 'rename':
      editName(false)
      break
    case 'library':
      library()
      break
    case 'load':
      current = structuredClone([...presets, ...saved][i])
      refresh()
      close()
      break
    case 'delete': {
      if (!b.dataset.confirm) {
        b.dataset.confirm = '1'
        b.innerHTML = icon('Check')
        b.title = 'Silmeyi onayla'
        b.style.color = 'var(--orange)'
        return
      }
      saved.splice(i - presets.length, 1)
      persist('saved', saved)
      library()
      break
    }
    case 'play':
      start()
      break
    case 'series':
      start(true)
      break
    case 'matchup':
    case 'arena':
      arenaMenu()
      break
  }
})
if (!document.fullscreenEnabled) $('[data-act="fullscreen"]').hidden = true
document.addEventListener('fullscreenchange', () => {
  $('[data-act="fullscreen"]').innerHTML = icon(document.fullscreenElement ? 'Minimize' : 'Maximize')
})
update()
setAudio()
function tick(t) {
  if (fight) fight.frame(t)
  else preview.render(t)
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
