// Keep only the lead-in and follow-through of the last hit, even on a timeout.
export function recorder() {
  let lead = [],
    clip = [],
    tick = 0,
    pending = []
  const snapshot = (p) => ({ ...p, hp: p.hp.slice() })
  function capture(e) {
    if (e.kind === 'ability' || e.kind === 'release') {
      pending.push({ ...e, s: { sign: e.s.sign, index: e.s.index } })
    } else if (e.kind === 'hit' || e.kind === 'wall') pending.push({ ...e })
  }
  function record(d, start) {
    for (let i = start; i < d.events.length; i++) capture(d.events[i])
    if (++tick % 3 && !d.result && !pending.length) return
    const frame = {
      a: snapshot(d.a),
      b: snapshot(d.b),
      time: d.time,
      field: d.field,
      result: d.result,
      launched: true,
      events: pending,
    }
    if (pending.some((e) => e.kind === 'hit')) clip = [...lead, frame]
    else if (clip.length && frame.time - clip[0].time < 2.3) clip.push(frame)
    pending = []
    lead.push(frame)
    while (lead[0].time < d.time - 1.55) lead.shift()
  }
  return {
    record,
    capture,
    get frames() {
      return clip.length ? clip : lead
    },
  }
}

// Interpolate continuous values only. Timed effects still trigger on their recorded frame.
const channels = ['x', 'z', 'spin', 'lift', 'stagger', 'energy', 'vx', 'vz']
function between(a, b, u) {
  const sample = { ...a }
  for (const k of channels) sample[k] = a[k] + (b[k] - a[k]) * u
  return sample
}
export function replayPose(frames, index, time) {
  const frame = frames[index],
    next = frames[index + 1]
  if (!next || time <= frame.time) return frame
  const u = Math.min(1, (time - frame.time) / (next.time - frame.time))
  return { ...frame, time, a: between(frame.a, next.a, u), b: between(frame.b, next.b, u) }
}
