import { speedFactor, inside, isOrbit, routes } from './motion.js'
import { exposed } from './duel.js'
import { perfectShield } from './rules.js'
import './routes.css'
export const routeKeys = { KeyF: 'center', KeyZ: 'left', KeyX: 'right' }
export function routeButtons(icon) {
  const button = (mode, key, label, symbol, title) =>
    `<button data-do="route" data-route="${mode}" title="${title}" aria-pressed="false">${icon(symbol)}<span>${label}</span><kbd>${key}</kbd></button>`
  return `<div class="routes"><div class="route-heading">Rota <button class="route-help" aria-label="Hareket taktikleri" data-do="guide">${icon('CircleHelp')}</button></div>
 ${button('center', 'F', 'Merkezi tut', 'Crosshair', 'Ortayı 0,85 sn tut. Devir ve enerji kazan.')}
 ${button('left', 'Z', 'Sol tur', 'RotateCcw', 'Saat yönünün tersine tur at. Tam turdan sonra 4 sn içinde vur.')}
 ${button('right', 'X', 'Sağ tur', 'RotateCw', 'Saat yönünde tur at. Tam turdan sonra 4 sn içinde vur.')}
 <span id="route-hint">Bir rota seç veya kendin yönlendir</span></div>`
}
export function paintRoutes(route) {
  for (const el of document.querySelectorAll('[data-route]'))
    el.setAttribute('aria-pressed', String(el.dataset.route === route))
  const prompt = document.querySelector('#route-hint')
  if (prompt)
    prompt.textContent =
      route === 'center'
        ? 'Tek başına kal, hız ve enerji kazan'
        : route
          ? 'Tam turdan sonra saldır'
          : 'Bir rota seç veya kendin yönlendir'
}
function status(p, q) {
  if (p.stun > 0) return 'Sersem · ' + (Math.ceil(p.stun * 10) / 10).toFixed(1).replace('.', ',') + ' sn'
  if (p.wind) return 'Kırıcı · ' + p.wind.toFixed(1).replace('.', ',') + ' sn'
  if (p.evasion) return 'Kaçış'
  if (p.feint > 0) return 'Hücum'
  if (p.fury) return 'Üçlü seri · +%20'
  if (p.boost) return 'Hız şeridi'
  if (p.haste) return p.index === 9 ? 'Devir artışı' : 'Kusursuz kaçış'
  if (p.riposte) return 'İntikam hazır'
  if (p.dwell >= 5) return 'Yıldız hazır'
  if (p.intent) return p.set[p.intent.slot === 'feint' ? 'attack' : p.intent.slot].name + ' geliyor!'
  if (p.disrupted) return 'Kasırga · ' + p.disrupted.toFixed(1).replace('.', ',') + ' sn'
  if (p.slow) return 'Kilitlendi'
  if (p.wallDrag > 0.1) return 'Duvardan sekti'
  if (p.braking > 0) return 'Sert dönüş'
  if (p.sling > 0) return 'Sapan · ' + p.sling.toFixed(1).replace('.', ',') + ' sn'
  if (inside(p) && inside(q)) return 'Merkez çekişmeli'
  if (p.stationed) return p.charge < 100 ? 'Merkez +5/sn' : 'Merkez · Tam şarj'
  if (p.capture > 0) return 'Merkez %' + Math.floor(100 * p.capture)
  if (p.chasing) return 'Hücum'
  if (isOrbit(p.route) || p.lap > 0.18)
    return (p.winding < 0 ? '↺' : '↻') + ' Tur %' + Math.floor(p.lap * 100)
  return routes[p.route] ?? 'Elle kontrol'
}
export function showMotion(p, q, i) {
  const el = document.getElementById('move' + i)
  if (p.active === 'shield') {
    const perfect = perfectShield(p)
    const tone = perfect ? 'perfect' : 'shield'
    const message = perfect
      ? 'Kalkan · Sersemletir'
      : 'Kalkan · ' + (Math.ceil(p.buff * 10) / 10).toFixed(1).replace('.', ',') + ' sn'
    if (el.dataset.tone !== tone) el.dataset.tone = tone
    if (el.textContent !== message) el.textContent = message
    return
  }
  const label = status(p, q),
    boost = Math.round((speedFactor(p) - 1) * 100)
  const tone = exposed(p)
    ? 'exposed'
    : p.stun > 0 || p.wallDrag > 0.1 || p.braking > 0 || p.intent
      ? 'warning'
      : p.sling > 0
        ? 'sling'
        : p.capture > 0
          ? 'claim'
          : ''
  if (el.dataset.tone !== tone) el.dataset.tone = tone
  const message =
    label + (!p.stun && !p.intent && boost ? '  ·  ' + (boost > 0 ? '+' : '−') + '%' + Math.abs(boost) : '')
  if (el.textContent !== message) el.textContent = message
}
export const tactics = `<h2>Hareket taktikleri</h2>
 <h3><span class="key-hint">E · </span>Kalkanla karşıla</h3><p>Kalkan 2 saniye içinde gelen ilk saldırının %65’ini geri yansıtır. Tüm bekleme sürelerin sıfırlanır. Kalkan ilk 0,3 saniye altın rengindedir. Bu anda isabet eden rakip 1,5 saniye sersemler. Maviye dönünce yalnızca hasarı yansıtır ve süreleri sıfırlar.</p>
 <h3>Kenarda bitir</h3><p>Sersemleyen rakip kırmızı şeride girince “Vur!” işareti çıkar. Saldırı tuşuna basarak ya da kendin yönlendirerek tekrar vur. Çapa da ilk saldıranı sersemletir. Normal vuruşta duvara çarpan topaç yavaşlayarak seker.</p>
 <h3><span class="key-hint">F · </span>Merkezi tut</h3><p>Yeşil halkada 0,85 saniye tek başına ve yavaş kal. Devrin önce %15, sonra %30’a kadar artar. Merkezi tutarken her saniye 1,5 dönüş enerjisi ve 5 yetenek enerjisi kazanır, %20 daha az savrulursun. Rakip de girerse üstünlük kesilir.</p>
 <h3><span class="key-hint">Z / X · </span>Sol veya sağ tur</h3><p>Kesintisiz dönerken zemin enerjini tüketmez. Her tam tur +%20 devir kazandırır. İki turda +%40’a ulaşırsın. Rakibin yolunu kesip vurursan tur ilerlemesi ve tur bonusu sıfırlanır. Tam turdan sonra 4 saniye içinde çarp. Sapan vuruşu %25 daha fazla hasar ve %50 daha güçlü itiş sağlar.</p>
 <h3>Ani yön değişimi</h3><p>Hızla ters yöne çekersen biriken tur avantajını kaybedersin. Devrin %25 düşer ve 1,2 saniyede toparlanır. Geniş dönerek hızını koru.</p>
 <p>Aynı rotaya yeniden basarak takibe dön. Serbest kamerada da rota seçebilirsin. Altın kalkan için darbeden hemen önce savunma tuşuna bas.</p>`
