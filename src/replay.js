// Keep only the lead-in and follow-through of the last hit, even on a timeout.
export function recorder() {
  let lead = [],
    clip = [],
    tick = 0,
    pending = []
  const snapshot = (p) => ({ ...p, hp: p.hp.slice() })
  function record(d, start) {
    for (let i = start; i < d.events.length; i++) {
      const e = d.events[i]
      if (e.kind === 'hit' || e.kind === 'wall') pending.push({ ...e })
    }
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
    get frames() {
      return clip.length ? clip : lead
    },
  }
}
