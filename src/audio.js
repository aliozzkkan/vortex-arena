// Procedural effects: spatial short transients, metal resonances and tip friction.
let ctx,
  bus,
  contacts,
  bearingBed,
  grain,
  muted = false,
  rotors = []
try {
  muted = localStorage.getItem('vortex.sound') === 'off'
} catch {}
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
// Safari may leave the context interrupted after a call or an app switch.
// Retry on the next gesture, never once per render frame.
export async function unlockAudio(event) {
  if (muted || event?.isTrusted === false || !ctx) return
  if (ctx.state !== 'suspended' && ctx.state !== 'interrupted') return
  try {
    await ctx.resume()
  } catch {
    // The OS can still own the audio session. A later gesture can retry.
  }
}
function ready() {
  if (muted || !window.AudioContext) return false
  if (!ctx) {
    try {
      ctx = new AudioContext({ latencyHint: 'interactive' })
    } catch {
      return false
    }
    const compressor = ctx.createDynamicsCompressor()
    compressor.threshold.value = -13
    compressor.ratio.value = 6
    compressor.attack.value = 0.003
    compressor.release.value = 0.14
    bus = ctx.createGain()
    bus.gain.value = 0.44
    bus.connect(compressor).connect(ctx.destination)
    bearingBed = ctx.createGain()
    bearingBed.connect(bus)
    contacts = ctx.createGain()
    contacts.connect(bus)
    // A pair of short, damped reflections puts impacts inside the bowl.
    // UI clicks and the continuous bearing noise stay dry.
    const rim = ctx.createBiquadFilter()
    rim.type = 'lowpass'
    rim.frequency.value = 3200
    rim.channelCount = 1
    rim.channelCountMode = 'explicit'
    contacts.connect(rim)
    for (const [delay, side, level] of [
      [0.021, -4, 0.14],
      [0.043, 4, 0.085],
    ]) {
      const tap = ctx.createDelay(0.05)
      const gain = ctx.createGain()
      tap.delayTime.value = delay
      gain.gain.value = level
      rim.connect(tap).connect(gain).connect(pan(side))
    }
    grain = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = grain.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    unlockAudio()
  }
  // Keep the first tap's transient while starting, but don't queue stale hits
  // against a frozen clock after the game has already been running.
  return ctx.state === 'running' || (ctx.state === 'suspended' && ctx.currentTime === 0)
}
export function toggleSound() {
  muted = !muted
  try {
    localStorage.setItem('vortex.sound', muted ? 'off' : 'on')
  } catch {}
  if (muted) stopSpin()
  else if (ctx) unlockAudio()
  else ready()
  if (bus) bus.gain.setTargetAtTime(muted ? 0 : 0.44, ctx.currentTime, 0.012)
}
export function isMuted() {
  return muted
}
function pan(x, target = bus) {
  const p = ctx.createStereoPanner()
  p.pan.value = clamp(x / 7, -0.85, 0.85)
  p.connect(target)
  return p
}
function noise(freq, q, mode = 'bandpass') {
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter()
  source.buffer = grain
  source.loop = true
  filter.type = mode
  filter.frequency.value = freq
  filter.Q.value = q
  source.connect(filter)
  return { source, filter }
}
function effects(x, gain, target = bus) {
  const out = pan(x, target),
    now = ctx.currentTime
  function env(start, duration, volume, attack) {
    const amp = ctx.createGain()
    const peak = volume * gain
    amp.gain.setValueAtTime(0, start)
    amp.gain.linearRampToValueAtTime(peak, start + attack)
    if (peak > 0) amp.gain.exponentialRampToValueAtTime(peak * 0.002, start + duration * 0.91)
    amp.gain.linearRampToValueAtTime(0, start + duration)
    amp.connect(out)
    return amp
  }
  function tone(a, b, d, v, delay = 0, type = 'sine') {
    const osc = ctx.createOscillator(),
      time = now + delay
    osc.type = type
    osc.frequency.setValueAtTime(a, time)
    osc.frequency.exponentialRampToValueAtTime(b, time + d * 0.84)
    osc.connect(env(time, d, v, 0.0015))
    osc.start(time)
    osc.stop(time + d)
  }
  function spray(a, b, q, d, v, delay = 0, attack = 0.001) {
    const { source, filter } = noise(a, q)
    const time = now + delay
    filter.frequency.setValueAtTime(a, time)
    filter.frequency.exponentialRampToValueAtTime(b, time + d)
    filter.connect(env(time, d, v, attack))
    source.start(time, Math.random())
    source.stop(time + d)
  }
  return { tone, spray }
}
export function impact({
  x,
  intensity,
  kind,
  special,
  ground,
  ability,
  blocked,
  boosted,
  critical,
  parried,
  ejected,
}) {
  if (!ready()) return
  const wall = kind === 'wall',
    k = intensity
  const { tone, spray } = effects(x, (wall ? 0.47 : special ? 1.02 : 0.94) * (0.34 + 0.66 * k), contacts)
  if (!wall) {
    // Leave a brief gap in the rotor sound for the leading edge of a hit.
    const t = ctx.currentTime
    bearingBed.gain.cancelScheduledValues(t)
    bearingBed.gain.setTargetAtTime(1 - 0.56 * k, t, 0.004)
    bearingBed.gain.setTargetAtTime(1, t + 0.034, 0.056)
  }
  // A fast attack, the low thump of the two bodies, then inharmonic partials.
  const pitch = (wall ? 0.66 : 1) * (0.91 + Math.random() * 0.18) * (1.1 - k * 0.17)
  spray([4300, 7350, 6100][ground], 1550, 0.67, 0.056, 1.04)
  spray(1340, 280, 1, 0.13, 0.75, 0.003)
  tone((wall ? 113 : 167) + k * 54, 41, 0.19 + 0.11 * k, boosted ? 0.96 : 0.8)
  const f = pitch * [725, 922, 818][ground]
  ;[1, 1.743, 2.31, 3.76, 5.12].forEach((m, i) => {
    const freq = f * m
    tone(
      freq,
      freq * 0.994,
      ((0.26 + k * 0.12) * [0.9, 1.35, 1.16][ground]) / (1 + 0.22 * i),
      0.23 / (1 + i * 0.56),
      0.002 + i * 0.0009,
    )
  })
  const debris = wall ? 2 : [3, 4, 3][ground]
  for (let i = 0; i < debris; i++) {
    const delay = 0.019 + i * 0.026 + Math.random() * 0.022
    spray(
      [1180, 7580, 4950][ground] * (0.75 + Math.random() * 0.55),
      [380, 4620, 1800][ground],
      1.8,
      0.047,
      0.47 / (1 + i * 0.34),
      delay,
    )
  }
  if (wall) {
    // Give a glancing wall scrape a different grain on dirt, glass and ice.
    spray([940, 3400, 5700][ground], [260, 1400, 2200][ground], 0.85, 0.13 + k * 0.23, 0.63, 0.014, 0.021)
  } else if (ejected) {
    spray(2950, 175, 1.05, 0.68, 0.86, 0.051, 0.098)
    tone(491, 61, 0.54, 0.28, 0.067, 'triangle')
  } else if (parried) {
    // The bright resonant catch announces the brief counterattack window.
    tone(1620, 1700, 0.51, 0.24, 0.017)
    tone(2840, 2824, 0.36, 0.13, 0.021)
    spray(740, 6200, 1.4, 0.3, 0.74, 0.013, 0.04)
  } else if (blocked) {
    tone(770, 430, 0.28, 0.37)
    spray(5600, 250, 0.81, 0.32, 0.59, 0.006)
    if (ability === 2) tone(245, 920, 0.24, 0.21, 0.046, 'triangle') // Kontra
  } else if (special) {
    // One broad low impact, then a short material signature for each ring.
    tone(106, 38, 0.54, 0.78, 0.024)
    switch (ability) {
      case 0: // Meteor
        spray(4200, 150, 0.64, 0.48, 0.95, 0.011, 0.034)
        break
      case 1: // Makas
        for (const delay of [0.012, 0.074]) spray(7100, 1560, 1.7, 0.14, 0.87, delay)
        break
      case 3: // Yıldırım
        for (const delay of [0.018, 0.056, 0.079, 0.153]) spray(8800, 740, 1, 0.076, 0.64, delay)
        break
      case 4: // Kilit
        spray(2200, 7600, 2, 0.49, 0.67, 0.074, 0.078)
        tone(2582, 2334, 0.62, 0.11, 0.079)
        break
      case 5: // Kasırga
        spray(2940, 390, 1.2, 0.4, 0.7, 0.013, 0.06)
        spray(390, 3030, 1.2, 0.28, 0.51, 0.119, 0.048)
        break
      case 6: // Sifon
        spray(210, 2940, 2.1, 0.39, 0.83, 0.027, 0.13)
        tone(256, 836, 0.32, 0.18, 0.075)
        break
      case 7: // Koçbaşı
        tone(290, 82, 0.27, 0.52, 0.048, 'triangle')
        spray(1270, 192, 0.86, 0.25, 0.7, 0.042)
        break
      case 8: // Kırınım
        for (const pitch of [2498, 2527, 4136]) tone(pitch, pitch * 0.95, 0.36, 0.083, 0.035)
        break
      case 9: // Gün Doğumu
        spray(490, 5200, 0.86, 0.45, 0.74, 0.021, 0.096)
        tone(125, 384, 0.39, 0.28, 0.067, 'triangle')
        break
    }
  } else if (critical) {
    spray(4200, 670, 0.85, 0.18, 0.88, 0.013)
    tone(227, 42, 0.42, 0.74, 0.04)
    tone(1650, 680, 0.18, 0.16, 0.074, 'triangle')
  }
}
export function sound(kind = 'click', level = 1, playbackRate = 1) {
  if (!ready()) return
  const { tone, spray } = effects(0, level)
  if (kind === 'warning') {
    spray(550, 3650, 3, 0.32, 0.7)
    tone(215, 550, 0.28, 0.25, 0, 'triangle')
  } else if (kind === 'brake') {
    spray(3200, 280, 1.23, 0.45, 1.1)
    tone(243, 65, 0.37, 0.28, 0, 'triangle')
  } else if (kind === 'claim' || kind === 'lap') {
    spray(380, 2900, 1.6, 0.47, 0.65, 0, 0.1)
    tone(180, kind === 'claim' ? 555 : 908, 0.38, 0.23, 0, 'triangle')
  } else if (kind === 'start') {
    spray(380, 5400, 1.15, 0.65, 1.55, 0, 0.066)
    tone(54, 344, 0.56, 0.38, 0, 'triangle')
    tone(224, 53, 0.33, 0.72, 0.025)
  } else if (kind === 'attack' || kind === 'feint') {
    spray(310, 4120, 1.7, 0.32, 1.46, 0.002, 0.052)
    tone(150, 52, 0.24, 0.65)
  } else if (kind === 'dodge') {
    spray(3700, 530, 1.35, 0.25, 0.93, 0, 0.024)
    spray(470, 3000, 1.6, 0.17, 0.49, 0.061, 0.026)
  } else if (kind === 'avoid') {
    spray(1550, 6650, 1.65, 0.24, 0.57, 0, 0.04)
    tone(790, 1460, 0.19, 0.093, 0.008)
  } else if (kind === 'breaker') {
    // The sustained wind-up comes from the rotor so an interruption cuts it short.
    tone(335, 118, 0.15, 0.32, 0, 'triangle')
    spray(1530, 390, 1.45, 0.18, 0.9, 0.017)
  } else if (kind === 'release') {
    spray(5700, 320, 0.8, 0.3, 1.11, 0, 0.014)
    tone(193, 41, 0.32, 0.66, 0.012)
  } else if (kind === 'breakGuard') {
    spray(6900, 2400, 1.5, 0.13, 0.75, 0.045)
    tone(2360, 418, 0.24, 0.16, 0.038, 'triangle')
  } else if (kind === 'combo') {
    spray(720, 4500, 1.3, 0.23, 0.56, 0.033, 0.054)
    tone(245, 809, 0.21, 0.13, 0.072, 'triangle')
  } else if (kind === 'shatter') {
    // First contact times of the five layers in fragmentPose, in simulation seconds.
    const landings = [0.662, 0.683, 0.713, 0.743, 0.775]
    const rate = clamp(playbackRate, 0.5, 2)
    for (const [i, time] of landings.entries()) {
      const pitch = (810 + Math.random() * 1750) * rate
      tone(pitch, pitch * 0.97, 0.19 / rate, 0.126 / (1 + i * 0.34), time / rate)
      spray(4800 * rate, 650 * rate, 1.1, 0.061 / rate, 0.64 / (1 + i * 0.31), time / rate)
    }
  } else if (kind === 'defense') {
    spray(5200, 720, 1.3, 0.46, 0.88)
    tone(260, 645, 0.33, 0.26)
    tone(911, 1660, 0.21, 0.093)
  } else if (kind === 'special') {
    spray(270, 5100, 0.82, 0.51, 1.42, 0, 0.13)
    tone(76, 622, 0.46, 0.24, 0, 'triangle')
    tone(128, 38, 0.32, 0.63, 0.09)
  } else if (kind === 'equip' || kind === 'upgrade') {
    spray(4100, 540, 1.3, 0.096, 0.43)
    tone(187, 66, 0.19, 0.46)
    tone(1717, 1480, 0.085, 0.096, 0.026)
    if (kind === 'upgrade') {
      spray(320, 3800, 0.73, 0.46, 0.57, 0.02, 0.084)
      tone(286, 917, 0.35, 0.18, 0.07)
      tone(795, 750, 0.44, 0.134, 0.15)
    }
  } else tone(743, 403, 0.075, 0.12, 0, 'triangle')
}
// Two independent, continuously ramped voices follow energy, movement and position.
function rotor() {
  const o = ctx.createOscillator(),
    h = ctx.createOscillator(),
    layer = ctx.createGain()
  const amp = ctx.createGain(),
    balance = pan(0, bearingBed)
  const { source, filter } = noise(520, 1.23)
  const drag = ctx.createGain()
  amp.gain.value = 0
  drag.gain.value = 0.48
  layer.gain.value = 0.26
  o.type = 'triangle'
  o.connect(amp)
  h.connect(layer).connect(amp)
  filter.connect(drag).connect(amp)
  amp.connect(balance)
  o.start()
  h.start()
  source.start(0, Math.random())
  return { o, h, layer, amp, filter, drag, balance, source }
}
export function updateSpin(players, ground, stereo) {
  if (!ready()) return
  const t = ctx.currentTime
  const set = (param, x) => param.setTargetAtTime(x, t, 0.044)
  players.forEach((p, i) => {
    const voice = (rotors[i] ??= rotor())
    const drive = Math.min(1, Math.hypot(p.vx, p.vz) / 11),
      rate = p.rpm / 600
    const loose = p.hp?.[4] <= 50 || p.stun > 0
    const wobble = Math.sin(p.spin ?? 0) * (loose ? 0.12 : 0.015)
    const contact = p.evasion || p.lift > 0 ? 0 : 1
    const wind = p.wind > 0 ? 1 - p.wind : 0
    const f = (36 + rate * 103 + drive * 18 + i * 8) * (1 + wobble)
    set(voice.o.frequency, f)
    set(voice.h.frequency, f * (2.87 + 3.8 * wind))
    set(voice.layer.gain, 0.22 + wind * 0.6 + (p.flow === 'orbit' ? 0.11 : 0))
    set(voice.filter.frequency, [512, 1140, 2100][ground] + drive * 710 + rate * 420)
    set(voice.drag.gain, [0.99, 0.45, 0.72][ground] * (0.82 + drive + wobble * 3) * contact)
    set(voice.amp.gain, 0.021 + rate * 0.05 + drive * 0.024 + (p.buff > 0 ? 0.026 : 0))
    set(voice.balance.pan, clamp(stereo(p) / 7, -0.82, 0.82))
  })
}
export function stopSpin() {
  for (const { o, h, amp, source } of rotors) {
    amp.gain.setTargetAtTime(0, ctx.currentTime, 0.016)
    for (const node of [o, h, source]) node.stop(ctx.currentTime + 0.11)
  }
  rotors = []
}
