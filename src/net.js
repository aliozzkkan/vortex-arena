// Transport adapter. The single-player page never opens a socket.
export const protocol = 1
export const tickRate = 120
export const snapshotRate = 20
export const slots = ['attack', 'defense', 'special', 'feint', 'dodge', 'breaker']

export function connectArena(url, onPacket) {
  const socket = new WebSocket(url)
  let sequence = 0
  const connected = new Promise((resolve, reject) => {
    socket.addEventListener('open', () => resolve(), { once: true })
    socket.addEventListener('error', () => reject(new Error('Sunucuya erişilemedi')), { once: true })
  })
  socket.addEventListener('message', (event) => {
    const packet = JSON.parse(event.data)
    if (packet.v !== protocol) {
      socket.close(1000, 'Sürüm farkı')
      return
    }
    onPacket(packet)
  })
  const send = (type, body = {}) => socket.send(JSON.stringify({ v: protocol, type, ...body }))
  return {
    connected,
    create: (ground = 0, world = 0) => send('create', { ground, world }),
    join: (code) => send('join', { code }),
    ready: ({ ids, loadout, colors, color }, target = { x: 0, z: 0 }) =>
      send('ready', { ids, loadout, colors, color, target }),
    input: (direction = null, slot = null) => send('input', { direction, slot, seq: ++sequence }),
    leave: () => send('leave'),
    close: () => socket.close(),
  }
}
