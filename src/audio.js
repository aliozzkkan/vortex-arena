// Procedural effects: spatial short transients, metal resonances and tip friction.
let ctx,
  bus,
  grain,
  muted = false,
  rotors = []
try {
  muted = localStorage.getItem('vortex.sound') === 'off'
} catch {}
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
function ready() {
  if (muted || !window.AudioContext) return false
  if (!ctx) {
    ctx = new AudioContext()
    const compressor = ctx.createDynamicsCompressor()
    compressor.threshold.value = -13
    compressor.ratio.value = 6
    compressor.attack.value = 0.003
    compressor.release.value = 0.14
    bus = ctx.createGain()
    bus.gain.value = 0.44
    bus.connect(compressor).connect(ctx.destination)
    grain = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = grain.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') ctx.resume()
  return true
}
export function toggleSound() {
  muted = !muted
  try {
    localStorage.setItem('vortex.sound', muted ? 'off' : 'on')
  } catch {}
  if (bus) bus.gain.setTargetAtTime(muted ? 0 : 0.44, ctx.currentTime, 0.012)
  if (muted) stopSpin()
}
export function isMuted() {
  return muted
}
function pan(x) {
  const p = ctx.createStereoPanner()
  p.pan.value = clamp(x / 7, -0.85, 0.85)
  p.connect(bus)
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
function effects(x, gain) {
  const out = pan(x),
    now = ctx.currentTime
  function env(start, duration, volume, attack) {
    const amp = ctx.createGain()
    amp.gain.setValueAtTime(0, start)
    amp.gain.linearRampToValueAtTime(volume * gain, start + attack)
    amp.gain.exponentialRampToValueAtTime(0.00001, start + duration)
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
export function impact({ x, intensity, kind, special, ground, ability, blocked, boosted, critical }) {
  if (!ready()) return
  const wall = kind === 'wall',
    k = intensity
  const { tone, spray } = effects(x, (wall ? 0.46 : special ? 1.12 : 0.94) * (0.34 + 0.66 * k))
  if (critical) {
    spray(4200, 670, 0.85, 0.18, 1.05, 0.013)
    tone(227, 42, 0.42, 0.87, 0.04)
    for (let j = 0; j < 4; j++) tone(1320 + j * 310, 680, 0.1, 0.18, 0.05 + j * 0.035, 'triangle')
  }
  // A fast attack, the low thump of the two bodies, then inharmonic partials.
  const pitch = (wall ? 0.66 : 1) * (0.91 + Math.random() * 0.18) * (1.1 - k * 0.17)
  spray(6750, 1550, 0.67, 0.056, 1.23)
  spray(1340, 280, 1, 0.13, 0.86, 0.003)
  tone((wall ? 113 : 167) + k * 54, 39, 0.19 + 0.11 * k, 0.82)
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
  const debris = [3, 5, 4][ground]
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
  if (blocked) {
    tone(770, 430, 0.28, 0.37)
    spray(5600, 250, 0.81, 0.32, 0.59, 0.006)
  } else if (boosted) tone(179, 34, 0.26, 0.98)
  if (special) {
    tone(106, 24, 0.66, 1.21, 0.022)
    spray(4650, 108, 0.75, 0.56, 1.05, 0.009, 0.022)
    tone(326, 320, 0.51, 0.27, 0.038)
    if (ability === 3) {
      for (const delay of [0.018, 0.056, 0.079, 0.153, 0.208]) spray(8800, 740, 1, 0.076, 0.64, delay)
    } else if (ability === 4) {
      spray(2200, 7600, 2, 0.49, 0.67, 0.074, 0.078)
      tone(2582, 2334, 0.62, 0.11, 0.079)
    }
  }
}
export function sound(kind = 'click', level = 1) {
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
  } else if (kind === 'attack') {
    spray(310, 4120, 1.7, 0.32, 1.46, 0.002, 0.052)
    tone(150, 52, 0.24, 0.65)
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
    balance = pan(0)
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
  return { o, h, amp, filter, drag, balance, source }
}
export function updateSpin(players, ground, stereo) {
  if (!ready()) return
  const t = ctx.currentTime
  players.forEach((p, i) => {
    const voice = (rotors[i] ??= rotor())
    const drive = Math.min(1, Math.hypot(p.vx, p.vz) / 11),
      rate = p.rpm / 600
    const f = 36 + rate * 103 + drive * 18 + i * 8
    const set = (param, x) => param.setTargetAtTime(x, t, 0.055)
    set(voice.o.frequency, f)
    set(voice.h.frequency, f * 2.87)
    set(voice.filter.frequency, [512, 1140, 2100][ground] + drive * 710 + rate * 420)
    set(voice.drag.gain, [0.99, 0.45, 0.72][ground] * (1 + drive))
    set(voice.amp.gain, 0.022 + rate * 0.054 + drive * 0.026 + (p.buff > 0 ? 0.03 : 0))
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
