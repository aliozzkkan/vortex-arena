import { joystick, stickMarkup, touchLayout } from './touch.js'
import { worldName, worlds } from './environments.js'
import { recorder, replayPose } from './replay.js'
import { damageInfo } from './damage.js'
import { comboGuide } from './tactics.js'
import { botLevel, minds, adapt } from './strategy.js'
import { cameraInput } from './camera.js'
import { newDuel, canCast, castDelay, exposed } from './duel.js'
import { getStage } from './arena.js'
import { choices, types, opponentFor, terrains, build, paints, palette, chargeRules } from './rules.js'
import { sound, impact, updateSpin, stopSpin, toggleSound, isMuted } from './audio.js'
import './fight.css'
import { routeKeys, routeButtons, paintRoutes, showMotion, tactics } from './routes.js'
const shortcuts = { attack: 'Q', defense: 'E', special: 'Boşluk', feint: 'B', breaker: 'V', dodge: 'Shift' }
const slots = {
  KeyB: 'feint',
  KeyV: 'breaker',
  ShiftLeft: 'dodge',
  ShiftRight: 'dodge',
  KeyQ: 'attack',
  KeyE: 'defense',
  Space: 'special',
  Digit1: 'attack',
  Digit2: 'defense',
  Digit3: 'special',
}
const $ = (x) => document.querySelector(x)
function text(el, value) {
  const next = String(value)
  if (el.textContent !== next) el.textContent = next
}
export function battleScreen({
  player,
  id,
  series,
  icon,
  goHome,
  esc,
  world = 0,
  match,
  openCareer,
  locked,
  botId = 0,
  difficulty = 0,
  profile,
  reward,
  memory,
  modify,
  stickRight,
  rememberSide,
}) {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const stage = getStage(),
    view = stage.view,
    root = $('#battle'),
    info = $('#battle-info'),
    panel = $('#match')
  let tape,
    replayIndex,
    duel,
    bot,
    screen,
    score,
    spent,
    swapping = false,
    hold = null,
    aimPointer = null,
    route = null,
    time = 0,
    stamp = 0,
    remaining = 0,
    tipTimer = 0,
    readyState,
    earned = 0,
    slowdown = 0
  const listeners = new AbortController()
  const on = (el, key, fn) => el.addEventListener(key, fn, { signal: listeners.signal })
  const clearGesture = cameraInput(
    view,
    stage.canvas,
    on,
    () => view.enabled && ['run', 'ready'].includes(screen),
  )
  const keys = new Set(),
    pName = esc(player.name)
  const touch = matchMedia(touchLayout)
  const stick = joystick(root, on, () => {
    if (screen !== 'run') return false
    selectRoute(null)
    clearAim()
    return true
  })
  function clearAim() {
    hold = aimPointer = null
  }
  function resetInput() {
    keys.clear()
    clearAim()
    clearGesture()
    stick.cancel()
  }
  function layout() {
    root.classList.toggle('touch', touch.matches)
    root.classList.toggle('stick-right', stickRight)
    resetInput()
  }
  layout()
  on(touch, 'change', layout)
  on(window, 'resize', resetInput)
  const btn = (act, txt, style = 'thin') => `<button class="${style}" data-do="${act}">${txt}</button>`
  const roundName = () =>
    match?.label ?? (series ? `Tur ${id + 1}/3 &nbsp; · &nbsp; ${score[0]} – ${score[1]}` : 'Hızlı maç')
  const show = (msg, t = 1.35) => {
    info.textContent = msg
    tipTimer = t
    info.classList.toggle('visible', !!msg)
  }
  function cameraHud() {
    const bar = $('#camera-bar')
    root.classList.toggle('free', view.enabled)
    const tool = (act, label, symbol, text = '') =>
      `<button data-do="${act}" title="${label}" aria-label="${label}">${icon(symbol)}${text}</button>`
    const caption = view.enabled ? 'Sabit kamera' : 'Serbest kamera'
    bar.innerHTML =
      tool('camera', caption + ' (C)', 'Camera', `<span>${caption}</span><kbd>C</kbd>`) +
      (view.enabled
        ? tool('center', 'Ortala (R)', 'RotateCcw') +
          tool('zoom-in', 'Yakınlaş', 'ZoomIn') +
          tool('zoom-out', 'Uzaklaş', 'ZoomOut')
        : '')
  }
  function cameraAction(act) {
    if (!['run', 'ready'].includes(screen)) return
    if (act === 'camera') {
      view.toggle(!view.enabled)
      resetInput()
      cameraHud()
      show(view.enabled ? 'Serbest kamera' : 'Sabit kamera')
    } else if (act === 'center') view.reset()
    else view.dolly(act === 'zoom-in' ? -0.22 : 0.22)
  }
  function selectRoute(next) {
    if (screen !== 'run' && screen !== 'ready') return
    route = route === next ? null : next
    if (route) {
      clearAim()
      stick.cancel()
      if (!view.enabled) keys.clear()
    }
    paintRoutes(route)
  }
  function start() {
    score = [0, 0]
    spent = false
    swapping = false
    if (series) id = 0
    round()
  }
  function round() {
    tape = recorder()
    bot =
      match?.bot ??
      adapt(opponentFor(botId, id, palette(player)[0]), memory, botLevel(profile.wins, difficulty))
    slowdown = 0
    earned = 0
    // One part change for the CPU on entering the ice arena.
    duel = newDuel(
      player.ids,
      bot.ids,
      id,
      1 + Math.floor(Math.random() * 101),
      profile.levels,
      [player.loadout, bot.loadout],
      botLevel(profile.wins, difficulty),
      { world, read: bot.style, personality: match?.personality ?? minds[botId] },
    )
    stage.setup($('#field'), id, [player, bot])
    const head = (d, p, i) =>
      `<div class="fighter" style="--fighter:${paints[palette(d)[0]]}"><div><b>${esc(d.name)}</b><strong id="e${i}">100</strong></div><div class="power"><div class="loss" id="loss${i}"></div><div id="p${i}"></div></div><div class="readout">
      <span class="tach"><span id="rpm${i}">${p.rpm}</span> dev/dk</span>
      <small title="${p.fit.toLocaleString('tr-TR')} uyum">${i ? 'Sv. ' + p.level : 'Sen'} · ${p.skill.name}</small>
      <em class="mini-charge">${icon('Zap')}<span id="charge${i}">0</span></em>
      </div><div class="integrity" id="parts${i}">${types.map((t) => `<i title="${t}"></i>`).join('')}</div><span class="motion-state" id="move${i}"></span></div>`
    $('#hud').innerHTML =
      `${btn('exit', icon('ArrowLeft'), 'icon')}${head(player, duel.a, 0)}<div class="clock"><b id="seconds">1:30</b><small>${worldName(world, terrains[id].name)}</small>${world ? '<span id="weather"></span>' : ''}</div>${head(bot, duel.b, 1)}${btn('pause', icon('Pause'), 'icon')}`
    $('#hud [data-do=exit]').ariaLabel = 'Atölyeye dön'
    $('#hud [data-do=pause]').ariaLabel = 'Duraklat'
    screen = 'ready'
    route = null
    resetInput()
    cameraHud()
    remaining = 0
    stamp = 0
    show(bot.note ? bot.name + ' · ' + bot.note : '', 2.6)
    readyState = `${routeButtons(icon)}<div class="foot playpanel"><div><small>${roundName()}</small><strong><span class="fixed-text">Yön seçmek için arenaya dokun</span><span class="free-text">Kamerayı sürükle, sonra fırlat</span></strong></div>${btn('launch', `Fırlat ${icon('ChevronsRight')}`, 'primary')}</div>`
    panel.innerHTML = readyState
    if (world) text($('#weather'), duel.field.text)
    stage.draw(duel, 0)
  }
  function launch(pos) {
    if (screen !== 'ready') return
    duel.launch(pos?.x, pos?.z)
    sound('start')
    screen = 'run'
    playHud()
  }
  function playHud() {
    const p = duel.a
    const controls = Object.entries(p.set)
      .map(
        ([
          slot,
          m,
        ]) => `<button data-do="${slot}" class="action ${slot}" title="${m.desc}" aria-label="${m.name} · ${m.cost} enerji">
      ${icon(m.icon)}<span><b class="${m.name.length > 8 ? 'long' : ''}">${m.name}</b><small>${icon('Zap')} ${m.cost} <i></i></small></span><kbd>${shortcuts[slot]}</kbd>
    </button>`,
      )
      .join('')
    panel.innerHTML = `${routeButtons(icon)}<div class="deck">${stickMarkup}
      <div class="meter"><b>${icon('Zap')}Yetenek enerjisi</b><div role="meter" aria-label="Yetenek enerjisi" aria-valuemin="0" aria-valuemax="${chargeRules.max}" class="segments"><div></div></div><strong><span id="charge-val"></span> / ${chargeRules.max}</strong><em id="charge-gain"></em></div>
      <div class="actions">${controls}</div>
      </div>
      <div class="piloting"><small>${roundName()}</small><span class="fixed-text">Sürükle veya WASD ile yönlendir</span><span class="free-text">Rota kontrolü</span></div>
      <div class="camera-guide free-text">Sürükle · Döndür<br>WASD · Kaydır<br>Tekerlek · Yakınlaş</div>`
    paintRoutes(route)
    paintHud()
  }
  function cast(slot) {
    if (screen !== 'run') return
    if (!duel.use(slot)) {
      const p = duel.a
      if (p.stun > 0) show('Sersemledin', 0.45)
      else if (castDelay(p, slot) <= 0 && p.charge < p.set[slot].cost)
        show(`${p.set[slot].cost - p.charge} enerji gerekiyor`, 0.72)
      return
    }
    // The player's cast is queued between simulation ticks.
    tape.capture(duel.events.at(-1))
    paintHud()
  }
  function paintHud() {
    const p = duel.a
    const meter = $('.segments')
    if (meter) {
      if (meter.getAttribute('aria-valuenow') !== String(p.charge)) {
        meter.setAttribute('aria-valuenow', p.charge)
        meter.firstElementChild.style.width = p.charge + '%'
        $('#charge-val').textContent = p.charge
      }
      for (const [slot, m] of Object.entries(p.set)) {
        const el = $(`[data-do="${slot}"]`)
        const active = p.active === m.id,
          delay = castDelay(p, slot)
        const wasDisabled = el.disabled
        el.disabled = !canCast(p, slot) || !!duel.result
        if (wasDisabled && !el.disabled && slot === 'special' && !quiet.matches)
          el.animate(
            [
              { filter: 'brightness(1)' },
              { filter: 'brightness(1.68)', offset: 0.31 },
              { filter: 'brightness(1)' },
            ],
            { duration: 475 },
          )
        el.classList.toggle('active', active)
        el.classList.toggle('finish', slot === 'attack' && !el.disabled && exposed(duel.b))
        el.style.setProperty(
          '--wait',
          (delay && p.recovery ? Math.min(100, (100 * delay) / p.recovery) : 0) + '%',
        )
        text(
          el.querySelector('i'),
          active ? 'Aktif' : delay ? (Math.ceil(delay * 10) / 10).toFixed(1).replace('.', ',') + ' sn' : '',
        )
      }
    }
    if (world) text($('#weather'), duel.field.text)
    const sec = Math.max(0, 90 - Math.floor(duel.time))
    text($('#seconds'), Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'))
    ;[duel.a, duel.b].forEach((p, i) => {
      const bars = $('#parts' + i).children
      p.hp.forEach((v, j) => {
        const value = Math.ceil(v),
          bar = bars[j]
        if (bar.dataset.value === String(value)) return
        bar.dataset.value = value
        bar.style.setProperty('--health', value + '%')
        bar.title = types[j] + ' · %' + value + (v <= 50 ? ' · ' + damageInfo[j] : '')
        bar.style.color = v <= 50 ? '#ff6553' : v < 75 ? '#ffc949' : '#93dece'
      })
      showMotion(p, i === 0 ? duel.b : duel.a, i)
      text($('#charge' + i), p.charge)
      text($('#e' + i), Math.ceil(p.energy))
      const rpm = $('#rpm' + i)
      text(rpm, p.rpm)
      if (rpm.parentNode.dataset.flow !== (p.flow ?? '')) rpm.parentNode.dataset.flow = p.flow ?? ''
      const fill = $('#p' + i),
        echo = $('#loss' + i)
      const previous = parseFloat(fill.style.width) || 100
      if (p.energy < previous - 0.6) {
        echo.style.width = previous + '%'
        echo.getAnimations().forEach((a) => a.cancel())
        if (!quiet.matches)
          echo.animate(
            [
              { width: previous + '%', opacity: 0.85 },
              { width: previous + '%', opacity: 0.62, offset: 0.18 },
              { width: p.energy + '%', opacity: 0 },
            ],
            { duration: 410, easing: 'ease-out' },
          )
      }
      fill.style.width = p.energy + '%'
    })
  }
  function damageReport() {
    const showValue = (p, i) => `<b class="${p.hp[i] <= 50 ? 'worn' : ''}">%${Math.ceil(p.hp[i])}</b>`
    return `<details class="condition"><summary>Parça durumu · ${duel.a.combos} kombo · ${duel.a.evades} kaçış</summary>
    <div><b>Sen</b><span>Katman · Hasar etkisi</span><b>Rakip</b></div>
    ${types.map((t, i) => `<div>${showValue(duel.a, i)}<span>${t}<small>${damageInfo[i]}</small></span>${showValue(duel.b, i)}</div>`).join('')}
    <p>Yarı sağlamlıkta zayıflarsın. İki parçan kırıldıktan sonra kritik darbe alırsan parçalanırsın.</p></details>`
  }
  const sideLabel = () => 'Joystick ' + (stickRight ? 'sağda' : 'solda') + ' · Yer değiştir'
  function pause(guide = false) {
    if (screen !== 'run' && screen !== 'ready' && !(screen === 'pause' && guide)) return
    screen = 'pause'
    resetInput()
    show('')
    stopSpin()
    if (guide) {
      panel.innerHTML = `<div class="veil"><div class="result guide">${comboGuide}${tactics}${btn('resume', 'Devam et ' + icon('Play'), 'primary')}</div></div>`
      return
    }
    panel.innerHTML = `<div class="veil"><div class="result"><h2>Maç duraklatıldı</h2>${touch.matches ? `<p>Joystick ile yön ver, diğer elinle hamle yap. Çubuğu bırakınca otomatik takip başlar.</p>${btn('side', icon('Move') + sideLabel())}${btn('guide', 'Hareket ve kombo rehberi')}` : ''}${damageReport()}${world ? `<p>${worlds[world].name} · ${worlds[world].info}</p>` : ''}<p>Temel enerji kazancı çarpışmada 20, duvardan sekmede 5 puandır.</p><div class="pause-skills">${Object.entries(
      duel.a.set,
    )
      .map(
        ([slot, m]) =>
          `<div class="${slot}"><b>${touch.matches ? '' : shortcuts[slot] + ' · '}${m.name} · ${m.cost}</b>${m.desc}</div>`,
      )
      .join(
        '',
      )}</div><p>${touch.matches ? 'Kamera simgesine dokun. Tek parmakla döndür, iki parmakla yakınlaş veya kaydır.' : 'C ile kamerayı değiştir. Serbest kamerada sürükleyerek dön, iki parmakla veya tekerlekle yakınlaş, R ile ortala.'}</p>${btn('resume', 'Devam et ' + icon('Play'), 'primary')}${btn('sound', isMuted() ? 'Sesi aç' : 'Sesi kapat')}${btn('home', 'Atölyeye dön')}</div></div>`
  }
  function resume() {
    if (screen !== 'pause') return
    if (!duel.launched) {
      screen = 'ready'
      panel.innerHTML = readyState
      paintRoutes(route)
      return
    }
    screen = 'run'
    stamp = 0
    playHud()
  }
  function review() {
    screen = 'review'
    root.classList.add('review')
    replayIndex = -1
    time = tape.frames[0].time
    stage.setup($('#field'), id, [player, bot])
    panel.innerHTML = `<div class="review-controls"><small>SON DARBE · ½×</small>${btn('skip', 'Sonuca dön')}</div>`
  }
  function playReview(dt) {
    const frames = tape.frames
    time += dt * 0.5
    while (replayIndex + 1 < frames.length && frames[replayIndex + 1].time <= time) {
      const frame = frames[++replayIndex]
      if (frame.a.shattered || frame.b.shattered) sound('shatter', 1, 0.5)
      for (const e of frame.events) {
        if (e.kind === 'ability' || e.kind === 'release') {
          stage.cast(e)
          sound(e.kind === 'release' ? 'release' : e.slot, 0.78)
          continue
        }
        stage.burst(e)
        impact({ ...e, x: 0 })
      }
    }
    stage.draw(replayPose(frames, replayIndex, time), dt * 0.5, null, true)
    const last = frames.at(-1)
    if (time >= last.time + (last.a.shattered || last.b.shattered ? 1.28 : 0.82)) finish(false)
  }
  function finish(updateScore = true) {
    root.classList.remove('review')
    const { winner, reason } = duel.result
    if (winner && updateScore) score[winner === 1 ? 0 : 1]++
    resetInput()
    screen = 'end'
    show('')
    const last = !series || id === 2
    const total = series && last ? Math.sign(score[0] - score[1]) : winner
    const title =
      series && last
        ? total > 0
          ? 'Seriyi kazandın'
          : total < 0
            ? 'Seriyi kaybettin'
            : 'Seri berabere'
        : total > 0
          ? 'Kazandın'
          : total < 0
            ? 'Kaybettin'
            : 'Berabere'
    const desc =
      reason === 'Arena dışı'
        ? winner === 1
          ? 'Kenarda sersemleyen ' + bot.name + ' dışarı savruldu.'
          : 'Rakip, sersemlediğin sırada seni kenarda yakaladı.'
        : reason === 'Dönüş durdu'
          ? winner === 1
            ? bot.name + ' durdu.'
            : 'Dönüş enerjin tükendi.'
          : reason + '.'
    panel.innerHTML = `<div class="veil"><div class="result"><small>${series ? `Seri &nbsp; ${score[0]} – ${score[1]}` : worldName(world, terrains[id].name)}</small>
  <h1>${title}</h1><p>${desc} ${duel.time.toFixed(1).replace('.', ',')} sn &nbsp; · &nbsp; ${duel.hits} çarpışma</p>
  <div class="scorecard"><span>${pName}<b>${Math.ceil(duel.a.energy)}</b></span><small>Dönüş</small><span>${bot.name}<b>${Math.ceil(duel.b.energy)}</b></span></div>
  <div class="motion-summary"><span>Merkez<b>${duel.a.centerTime.toFixed(1).replace('.', ',')} sn</b></span><span>Tam tur<b>${duel.a.laps}</b></span><span>Sapan vuruşu<b>${duel.a.launches}</b></span></div>
  ${damageReport()}<div class="earned">${icon('Hexagon')} <strong>+${earned} GP</strong><span>Toplam ${profile.points} GP</span></div>
  ${match ? `<p class="prize-msg">${duel.prize}</p>${btn('career', 'Turnuvaya dön ' + icon('Trophy'), 'primary')}` : last ? btn('replay', 'Tekrar oyna ' + icon('RotateCw'), 'primary') : btn('next', terrains[id + 1].name + ' turuna geç ' + icon('ChevronRight'), 'primary')}
  ${btn('highlight', 'Son darbeyi izle ' + icon('Play'))}
  ${last ? btn('upgrade', 'Parçaları geliştir ' + icon('ChevronsUp')) : ''}${!last && !spent ? btn('swap', 'Parça değiştir · 1 hak') : ''}${btn('home', 'Atölyeye dön')}</div></div>`
  }
  function swap() {
    if (spent || id >= 2) return
    swapping = true
    const fit = build(player.ids, profile.levels).fits[id + 1]
    const row = (name, i) =>
      `<div class="swap-row"><small>${name}</small>${choices[i]
        .map(([p], j) => {
          if (locked(i, j)) return ''
          let ids = player.ids.slice()
          ids[i] = j
          const next = build(ids, profile.levels).fits[id + 1]
          return `<button data-do="choose" data-val="${i}${j}" ${j === player.ids[i] ? 'disabled' : ''}>${p} <b>${next.toLocaleString('tr-TR')}</b></button>`
        })
        .join('')}</div>`
    panel.innerHTML = `<div class="veil"><div class="result change"><h2>Tek parça değiştir</h2><p>${terrains[id + 1].name} uyumun ${fit.toLocaleString('tr-TR')}. Seçimin kalan turlarda geçerli.</p>${types.map(row).join('')}${btn('cancel', 'Geri dön')}</div></div>`
  }
  function next() {
    if (!series || id === 2) return
    swapping = false
    id++
    round()
  }
  function event(ev) {
    const self = ev.s === duel.a
    if (ev.kind === 'retreat') {
      show((self ? player.name : bot.name) + ' · Aldatma', 0.74)
      return
    }
    if (ev.kind === 'release') {
      stage.cast(ev)
      sound('release')
      return
    }
    if (ev.kind === 'combo' || ev.kind === 'breakGuard' || ev.kind === 'avoid') {
      const name =
        ev.label ?? (ev.kind === 'breakGuard' ? 'Kalkan kırıldı' : ev.perfect ? 'Kusursuz kaçış' : 'Kaçış')
      show((self ? 'Sen' : bot.name) + ' · ' + name, 1)
      stage.cast({ ...ev, move: { id: 'combo' }, slot: 'combo', x: ev.s.x, z: ev.s.z, angle: 0 })
      sound(ev.kind)
      return
    }
    if (ev.kind === 'interrupt') {
      if (ev.cyclone) show('Kasırga · 1,8 sn hız bonusu yok', 0.86)
      else if (ev.s === duel.a) show('Turun bozuldu', 0.86)
      else if (ev.s === duel.b && !duel.b.intent) show('Rakibin turunu kestin', 0.86)
    } else if (ev.kind === 'heal') {
      if (ev.healed > 0)
        show(
          (ev.s === duel.a ? player.name : bot.name) +
            ' · +' +
            ev.healed.toFixed(1).replace('.', ',') +
            ' dönüş enerjisi',
          1,
        )
    } else if (ev.kind === 'warning') {
      show(bot.name + ' · ' + ev.move.name + ' geliyor!', 0.72)
      sound('warning')
    } else if (['brake', 'lap', 'claim'].includes(ev.kind)) {
      if (ev.s === duel.a) {
        show(
          {
            claim: 'Merkez sende · Enerji doluyor',
            lap: 'Sapan hazır · 4 sn içinde vur',
            brake: 'Sert dönüş · −%25 devir',
          }[ev.kind],
          1.1,
        )
        sound(ev.kind)
      }
    } else if (ev.kind === 'ability') {
      const label = !self && ev.slot === 'feint' ? ev.s.set.attack.name : ev.move.name
      show((self ? player.name : bot.name) + '  ·  ' + label, 1)
      stage.cast(ev)
      sound(ev.slot)
    } else {
      if (ev.added && (ev.kind === 'hit' || ev.s === duel.a)) {
        const tag = $('#charge-gain')
        tag.textContent = '+' + ev.added
        tag.getAnimations().forEach((a) => a.cancel())
        tag.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-18px)' },
          ],
          { duration: 640, easing: 'ease-out' },
        )
      }
      if (ev.kind === 'recharge') return
      impact({ ...ev, x: view.stereo(ev) })
      if (ev.shield) {
        const value = ev.reflected.toFixed(1).replace('.', ',')
        const yours = ev.shield === duel.a
        const feedback = yours ? value + ' hasar yansıttın' : value + ' hasar geri döndü'
        const result = ev.parried
          ? yours
            ? 'Rakip sersemledi'
            : 'Sersemledin'
          : yours
            ? 'Bekleme bitti'
            : 'Rakip hazır'
        show(feedback + ' · ' + result, 1.2)
      } else if (ev.parried) {
        show(
          ev.parried === duel.b ? 'Savunma başarılı · Rakip sersemledi' : 'Savunmaya çarptın · Sersemledin',
          0.95,
        )
      } else if (ev.sling && !duel.events.some((e) => e.kind === 'combo')) show('Sapan vuruşu', 0.75)
      if (ev.critical && !ev.blocked && !ev.sling) show('Kritik vuruş', 0.68)
      if (ev.critical) slowdown = 0.25
      if (ev.parried) slowdown = 0.28
      else if (ev.special || ev.sling) slowdown = Math.max(slowdown, 0.17)
      stage.burst(ev)
    }
  }
  function input() {
    let x =
      Number(keys.has('KeyD') || keys.has('ArrowRight')) - Number(keys.has('KeyA') || keys.has('ArrowLeft'))
    let z =
      Number(keys.has('KeyS') || keys.has('ArrowDown')) - Number(keys.has('KeyW') || keys.has('ArrowUp'))
    if (hold) {
      if (Math.hypot(hold.x, hold.z) < 1.05) return { mode: 'center' }
      x = hold.x - duel.a.x
      z = hold.z - duel.a.z
    }
    const d = Math.hypot(x, z)
    if (hold && d < 0.28) return { x: 0, z: 0 }
    return d > 0.12 ? { x: x / d, z: z / d } : null
  }
  function frame(t) {
    const dt = stamp ? Math.max(0, Math.min(0.22, (t - stamp) / 1000)) : 0
    stamp = t
    if (screen === 'review') {
      playReview(dt)
      return
    }
    if (['ready', 'run'].includes(screen)) {
      if (tipTimer > 0 && (tipTimer -= dt) <= 0) show('')
      if (view.enabled) {
        const delta = input()
        if (delta) view.pan(delta.x * dt * 5.4, delta.z * dt * 5.4)
      }
    }
    if (screen === 'run') {
      remaining += dt * (slowdown > 0 ? 0.37 : 1)
      slowdown = Math.max(0, slowdown - dt)
      const vector = stick.read()
      const steering = vector && view.direction(vector.x, vector.z)
      while (remaining >= 1 / 120 && !duel.result) {
        const prior = duel.events.length
        duel.step(1 / 120, steering ?? (route ? { mode: route } : view.enabled ? null : input()))
        tape.record(duel, prior)
        remaining -= 1 / 120
      }
      for (const ev of duel.events) event(ev)
      duel.events.length = 0
      paintHud()
      if (!duel.result) updateSpin([duel.a, duel.b], id, view.stereo)
      if (duel.result) {
        stopSpin()
        if (duel.a.shattered || duel.b.shattered) sound('shatter')
        earned = reward(duel, {
          match,
          name: bot.name,
          arena: worldName(world, terrains[id].name),
          mode: series ? 'Üçlü seri' : 'Hızlı maç',
        })
        resetInput()
        screen = 'slow'
        time = duel.a.shattered || duel.b.shattered ? 1.28 : 0.82
        show(duel.result.reason === 'Arena dışı' ? 'Bitirici vuruş · Arena dışı' : duel.result.reason)
      }
    } else if (screen === 'slow' && (time -= dt) <= 0) finish()
    if (screen !== 'pause' && screen !== 'end') stage.draw(duel, dt, hold)
  }
  // A second finger rarely gets a compatibility click. Resolve combat at
  // contact time, including the 300 ms shield window. Preserve keyboard,
  // assistive technology and mouse clicks, also on hybrid devices.
  const press = new WeakSet()
  on(root, 'pointerdown', (e) => {
    if (e.pointerType === 'mouse' || e.button !== 0) return
    const button = e.target.closest('.action, [data-route]')
    if (!button) return
    press.add(button)
    e.preventDefault()
    if (button.dataset.route) {
      sound()
      selectRoute(button.dataset.route)
    } else cast(button.dataset.do)
  })
  on(root, 'contextmenu', (e) => {
    if (e.target.closest('#field, .deck, .routes')) e.preventDefault()
  })
  on(root, 'click', (e) => {
    const b = e.target.closest('[data-do]')
    if (!b) return
    if (press.delete(b) && e.detail && e.pointerType !== 'mouse') return
    if (b.dataset.do !== 'launch' && !b.classList.contains('action')) sound()
    switch (b.dataset.do) {
      case 'career':
        goHome()
        openCareer()
        break
      case 'highlight':
        review()
        break
      case 'skip':
        finish(false)
        break
      case 'home':
        goHome()
        break
      case 'exit':
        if (screen === 'run') pause()
        else goHome()
        break
      case 'guide':
        pause(true)
        break
      case 'route':
        selectRoute(b.dataset.route)
        break
      case 'launch':
        launch()
        break
      case 'camera':
      case 'center':
      case 'zoom-in':
      case 'zoom-out':
        cameraAction(b.dataset.do)
        break
      case 'attack':
      case 'defense':
      case 'feint':
      case 'dodge':
      case 'breaker':
      case 'special':
        cast(b.dataset.do)
        break
      case 'pause':
        if (screen === 'pause') resume()
        else pause()
        break
      case 'side':
        stickRight = !stickRight
        rememberSide(stickRight)
        layout()
        b.innerHTML = icon('Move') + sideLabel()
        break
      case 'sound':
        toggleSound()
        b.textContent = isMuted() ? 'Sesi aç' : 'Sesi kapat'
        break
      case 'upgrade':
        goHome()
        modify()
        break
      case 'resume':
        resume()
        break
      case 'next':
        next()
        break
      case 'swap':
        swap()
        break
      case 'cancel':
        swapping = false
        finish(false)
        break
      case 'replay':
        start()
        break
      case 'choose': {
        if (!swapping || spent) return
        const [i, j] = b.dataset.val.split('').map(Number)
        if (locked(i, j)) return
        player.ids[i] = j
        spent = true
        next()
        break
      }
    }
  })
  on(stage.canvas, 'pointerdown', (e) => {
    if (view.enabled || aimPointer !== null || stick.read() || !['run', 'ready'].includes(screen)) return
    aimPointer = e.pointerId
    e.preventDefault()
    stage.canvas.setPointerCapture(e.pointerId)
    selectRoute(null)
    hold = view.target(e)
    if (screen === 'ready') launch(hold)
  })
  on(stage.canvas, 'pointermove', (e) => {
    if (e.pointerId === aimPointer && hold && !view.enabled) hold = view.target(e)
  })
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    on(stage.canvas, name, (e) => {
      if (e.pointerId === aimPointer) clearAim()
    })
  }
  function interrupt() {
    resetInput()
    if (screen === 'run') pause()
    stamp = 0
  }
  on(window, 'blur', interrupt)
  on(window, 'pagehide', interrupt)
  on(document, 'visibilitychange', () => {
    if (document.hidden) interrupt()
  })
  on(window, 'keydown', (e) => {
    if (screen === 'review') {
      if (e.code === 'Escape') finish(false)
      return
    }
    if (e.ctrlKey || e.altKey || e.metaKey) return
    if (routeKeys[e.code]) {
      if (!e.repeat) selectRoute(routeKeys[e.code])
      return
    }
    if (
      !view.enabled &&
      (e.code.startsWith('Arrow') || ['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) &&
      route
    )
      selectRoute(null)
    if (['run', 'ready'].includes(screen) && (slots[e.code] || e.code === 'KeyC' || e.code === 'KeyR')) {
      e.preventDefault()
      if (e.repeat) return
      if (e.code === 'KeyC') cameraAction('camera')
      else if (e.code === 'KeyR') {
        if (view.enabled) cameraAction('center')
      } else if (screen === 'ready') {
        if (e.code === 'Space') launch()
      } else cast(slots[e.code])
      return
    }
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (screen === 'pause') resume()
      else pause()
    }
    if (e.code.startsWith('Arrow')) e.preventDefault()
    keys.add(e.code)
  })
  on(window, 'keyup', (e) => keys.delete(e.code))
  start()
  return {
    frame,
    stop() {
      stopSpin()
      resetInput()
      listeners.abort()
      view.toggle(false)
      root.classList.remove('free', 'review', 'stick-right', 'touch')
      $('#camera-bar').replaceChildren()
      root.querySelector('#field').replaceChildren()
      panel.replaceChildren()
      $('#hud').replaceChildren()
      show('')
    },
    unpause: resume,
  }
}
