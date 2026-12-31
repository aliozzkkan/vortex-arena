import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { setTimeout as wait } from 'node:timers/promises'
import { createArena } from '../server/arena.mjs'
import { connectArena } from '../src/net.js'
import { presets } from '../src/rules.js'

function client(server) {
  const packets = []
  const conn = connectArena('ws://127.0.0.1:' + server.hub.address().port, (p) => packets.push(p))
  async function take(type, filter = () => true) {
    for (let i = 0; i < 400; i++) {
      const at = packets.findIndex((p) => p.type === type && filter(p))
      if (at >= 0) return packets.splice(at, 1)[0]
      await wait(5)
    }
    throw Error('Zaman aşımı · ' + type)
  }
  return { ...conn, take }
}
test('İki istemci aynı sahayı görür, sunucu girdiyi doğrular ve odayı temizler', async (t) => {
  const server = createArena({ port: 0 })
  t.after(() => server.close())
  await once(server.hub, 'listening')
  const a = client(server),
    b = client(server),
    c = client(server)
  await Promise.all([a.connected, b.connected, c.connected])
  a.create(0, 5)
  const { code } = await a.take('room')
  b.join(code)
  assert.equal((await b.take('room')).seat, 1)
  c.join(code)
  assert.equal((await c.take('error')).code, 'unavailable')
  a.ready({ ids: [-1, 0, 0, 0, 3] })
  assert.equal((await a.take('error')).code, 'design')
  a.ready(presets[0])
  b.ready(presets[1])
  const start = await a.take('start')
  assert.equal(start.ground, 1)
  assert.deepEqual(start, await b.take('start'))
  b.input({ x: 99, z: 0 })
  assert.equal((await b.take('error')).code, 'input')
  b.input({ mode: 'left' })
  a.input({ mode: 'right' })
  const frame = await a.take('snapshot', (s) => s.ack[0] === 1 && s.ack[1] === 2)
  assert.deepEqual(frame, await b.take('snapshot', (s) => s.tick === frame.tick))
  assert.equal(frame.field.id, 5)
  assert.deepEqual(
    frame.players.map((p) => p.route),
    ['right', 'left'],
  )
  assert.deepEqual(
    frame.players.map((p) => p.charge),
    [0, 0],
  )
  b.close()
  assert.equal((await a.take('closed')).reason, 'opponent-left')
  c.join(code)
  assert.equal((await c.take('error')).code, 'unavailable')
})
test('Sunucu iki kişiyle maçı sonuçlandırıp aynı odada rövanş başlatır', async (t) => {
  const server = createArena({ port: 0, manual: true })
  t.after(() => server.close())
  await once(server.hub, 'listening')
  const a = client(server),
    b = client(server)
  await Promise.all([a.connected, b.connected])
  a.create()
  b.join((await a.take('room')).code)
  await b.take('room')
  for (const round of [0, 1]) {
    a.ready(presets[0])
    b.ready(presets[1])
    await a.take('start')
    await b.take('start')
    for (let j = 0; j < 60; j++) server.step()
    const frame = await a.take('snapshot', (p) => p.tick === 60)
    assert.equal(frame.hits, 1)
    if (round) break
    const inputs = [...server.hub.clients].map((ws) => once(ws, 'message'))
    a.input(null, 'attack')
    b.input(null, 'defense')
    await Promise.all(inputs)
    for (let i = 0; i < 90; i++) {
      for (let j = 0; j < 120; j++) server.step()
      await wait(1)
    }
    const used = await a.take('snapshot', (p) => p.ack.every((n) => n === 1))
    assert.ok(used.events.some((e) => e.slot === 'attack'))
    assert.ok(used.events.some((e) => e.slot === 'defense'))
    const end = await a.take('finish')
    assert.ok(end.result.reason)
    assert.deepEqual(end, await b.take('finish'))
  }
})
