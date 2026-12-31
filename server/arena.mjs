import { WebSocketServer, WebSocket } from 'ws'
import { randomInt } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { newDuel } from '../src/duel.js'
import { worlds } from '../src/environments.js'
import { protocol, tickRate, snapshotRate, slots } from '../src/net.js'
import { choices, paints, terrains, palette } from '../src/rules.js'

const index = (i, list) => Number.isInteger(i) && i >= 0 && i < list.length
const vector = (d, max) => d && Number.isFinite(d.x) && Number.isFinite(d.z) && Math.hypot(d.x, d.z) <= max
const validInput = (d) =>
  d === null || ['left', 'right', 'center'].includes(d?.mode) || (!d?.mode && vector(d, 1.00001))
function design(m) {
  if (!Array.isArray(m.ids) || m.ids.length !== 5 || !m.ids.every((v, i) => index(v, choices[i]))) return
  const { attack = 0, defense = 0 } = m.loadout ?? {}
  if (![attack, defense].every((n) => n === 0 || n === 1) || !vector(m.target, 7)) return
  const colors = palette(m)
  if (!colors.every((i) => index(i, paints))) return
  return { ids: m.ids, colors, loadout: { attack, defense }, target: { x: m.target.x, z: m.target.z } }
}
function frame(p) {
  const {
    x,
    z,
    vx,
    vz,
    energy,
    charge,
    rpm,
    spin,
    stun,
    active,
    buff,
    hp,
    lift,
    out,
    shattered,
    route,
    flow,
    lap,
    capture,
    dwell,
    boost,
    haste,
    fury,
    wind,
    attackWait,
    cooldown,
  } = p
  return {
    x,
    z,
    vx,
    vz,
    energy,
    charge,
    rpm,
    spin,
    stun,
    active,
    buff,
    hp,
    lift,
    out,
    shattered,
    route,
    flow,
    lap,
    capture,
    dwell,
    boost,
    haste,
    fury,
    wind,
    attackWait,
    cooldown,
  }
}
function send(client, type, data = {}) {
  if (client.ws.readyState !== WebSocket.OPEN) return
  if (client.ws.bufferedAmount > 262144) {
    client.ws.terminate()
    return
  }
  client.ws.send(JSON.stringify({ v: protocol, type, ...data }))
}
function broadcast(room, type, data) {
  for (const c of room.players) send(c, type, data)
}
function advance(room) {
  const d = room.game
  if (!d || d.result) return
  const [a, b] = room.players
  if (a.slot) d.use(a.slot)
  if (b.slot) d.useRival(b.slot)
  a.slot = b.slot = null
  d.step(1 / tickRate, a.control, b.control)
  room.tick++
  if (room.tick % (tickRate / snapshotRate) && !d.result) return
  const events = d.events.map((e) => ({
    kind: e.kind,
    side: e.s?.sign,
    slot: e.slot,
    x: e.x,
    z: e.z,
    nx: e.nx,
    nz: e.nz,
    intensity: e.intensity,
    ability: e.ability,
    critical: e.critical,
    parry: e.parried?.sign,
    label: e.label,
  }))
  d.events.length = 0
  broadcast(room, d.result ? 'finish' : 'snapshot', {
    tick: room.tick,
    time: d.time,
    hits: d.hits,
    ack: [a.seq, b.seq],
    players: [frame(d.a), frame(d.b)],
    field: d.field,
    events,
    result: d.result,
  })
  if (d.result) for (const c of room.players) c.design = null
}
function start(room) {
  const [a, b] = room.players.map((c) => c.design)
  room.tick = 0
  room.game = newDuel(a.ids, b.ids, room.ground, randomInt(1, 100000), {}, [a.loadout, b.loadout], 1, {
    pvp: true,
    world: room.world,
  })
  for (const c of room.players) {
    c.slot = null
    c.control = null
  }
  room.game.launch(a.target.x, a.target.z, b.target)
  broadcast(room, 'start', {
    designs: [a, b],
    ground: room.ground,
    world: room.world,
    tickRate,
    snapshotRate,
  })
}
function localOrigin(request) {
  const { origin } = request.headers
  if (!origin) return true
  try {
    return ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname)
  } catch {
    return false
  }
}
export function createArena({ port = 8787, manual = false } = {}) {
  const rooms = new Map()
  const hub = new WebSocketServer({
    port,
    host: '127.0.0.1',
    maxPayload: 2048,
    verifyClient: ({ req }) => localOrigin(req),
  })
  function leave(c) {
    const room = c.room
    if (!room) return
    rooms.delete(room.code)
    for (const player of room.players) {
      player.room = null
      player.design = null
      send(player, 'closed', { reason: c === player ? 'left' : 'opponent-left' })
    }
  }
  hub.on('connection', (ws) => {
    if (hub.clients.size > 64) {
      ws.close(1013)
      return
    }
    const c = { ws, seq: 0, room: null, design: null }
    let count = 0,
      since = Date.now(),
      alive = true
    ws.on('error', () => ws.terminate())
    ws.on('close', () => leave(c))
    ws.on('pong', () => {
      alive = true
    })
    ws.heartbeat = () => {
      if (!alive) {
        ws.terminate()
        return
      }
      alive = false
      ws.ping()
    }
    const reject = (code) => send(c, 'error', { code })
    ws.on('message', (data, binary) => {
      if (Date.now() - since >= 1000) {
        since = Date.now()
        count = 0
      }
      if (++count > 90) {
        ws.close(1008, 'rate')
        return
      }
      let m
      try {
        m = JSON.parse(data.toString())
      } catch {
        return reject('packet')
      }
      if (binary || m?.v !== protocol) return reject('version')
      let room = c.room
      if (m.type === 'leave') return leave(c)
      if (m.type === 'create' || m.type === 'join') {
        if (room) return reject('already-in-room')
        if (m.type === 'create') {
          if (!index(m.world, worlds) || !index(m.ground, terrains)) return reject('arena')
          let code
          do {
            code = randomInt(100000, 1000000).toString()
          } while (rooms.has(code))
          room = { code, ground: worlds[m.world].ground ?? m.ground, world: m.world, players: [] }
          rooms.set(code, room)
        } else room = rooms.get(m.code)
        if (!room || (room.players.length !== 1 && m.type === 'join')) return reject('unavailable')
        c.room = room
        room.players.push(c)
        room.players.forEach((p, seat) =>
          send(p, 'room', {
            code: room.code,
            seat,
            count: room.players.length,
            ground: room.ground,
            world: room.world,
          }),
        )
        return
      }
      if (!room) return reject('no-room')
      if (m.type === 'ready') {
        if (room.game && !room.game.result) return reject('playing')
        const value = design(m)
        if (!value) return reject('design')
        c.design = value
        if (room.players.length === 2 && room.players.every((p) => p.design)) start(room)
        else send(c, 'waiting')
        return
      }
      if (m.type !== 'input' || !room.game || room.game.result) return reject('inactive')
      if (
        !Number.isSafeInteger(m.seq) ||
        m.seq <= c.seq ||
        !validInput(m.direction) ||
        !(m.slot === null || slots.includes(m.slot))
      )
        return reject('input')
      c.seq = m.seq
      c.control = m.direction?.mode
        ? { mode: m.direction.mode }
        : m.direction
          ? { x: m.direction.x, z: m.direction.z }
          : null
      if (m.slot) c.slot = m.slot
    })
  })
  const step = () => {
    for (const r of rooms.values()) advance(r)
  }
  let last = performance.now(),
    carry = 0
  const timer = manual
    ? null
    : setInterval(() => {
        const now = performance.now()
        carry += (Math.min(250, now - last) * tickRate) / 1000
        last = now
        while (carry >= 1) {
          step()
          carry--
        }
      }, 1000 / tickRate)
  const heartbeat = setInterval(() => {
    for (const ws of hub.clients) ws.heartbeat?.()
  }, 15000)
  return {
    hub,
    step,
    close: () => {
      clearInterval(timer)
      clearInterval(heartbeat)
      for (const ws of hub.clients) ws.terminate()
      return new Promise((resolve) => hub.close(resolve))
    },
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { hub } = createArena({ port: Number(process.env.PORT ?? 8787) })
  hub.on('listening', () => console.log('VORTEX · ws://127.0.0.1:' + hub.address().port))
}
