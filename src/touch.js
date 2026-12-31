// Narrow windows also get the on-screen controls, including desktop responsive mode.
export const touchLayout = '(any-pointer: coarse), (max-width: 800px), (max-height: 540px)'

export const stickMarkup = `<div class="steering" role="group" aria-label="Yön çubuğu">
  <div class="stick">
    <div class="bearing"><i></i><i></i><i></i><i></i></div>
    <div class="knob"><span></span></div>
  </div>
</div>`

// Normalize the circular pad. A small dead zone avoids accidental changes in
// direction. Speed increases continuously, regardless of the physical pad size.
export function stickVector(dx, dy, radius) {
  const length = Math.hypot(dx, dy)
  if (radius <= 0 || length <= radius * 0.13) return { x: 0, z: 0 }
  const gain = Math.min(1, (length / radius - 0.13) / 0.87) / length
  return { x: dx * gain, z: dy * gain }
}

// A drag belongs to a single pointer for its lifetime, even beyond the pad.
// Other fingers are free to cast or to move the camera.
export function joystick(root, on, begin) {
  let owner,
    pad,
    radius,
    x,
    y,
    vector = null
  function cancel() {
    if (!pad) return
    pad.classList.remove('steering-now')
    pad.style.removeProperty('--dx')
    pad.style.removeProperty('--dy')
    pad.style.removeProperty('--angle')
    vector = pad = owner = null
  }
  function move(e) {
    if (!pad || owner !== e.pointerId) return
    const dx = e.clientX - x,
      dy = e.clientY - y
    vector = stickVector(dx, dy, radius)
    const scale = radius / Math.max(radius, Math.hypot(dx, dy))
    pad.style.setProperty('--dx', dx * scale + 'px')
    pad.style.setProperty('--dy', dy * scale + 'px')
    pad.style.setProperty('--angle', Math.atan2(dy, dx) + Math.PI / 2 + 'rad')
  }
  on(root, 'pointerdown', (e) => {
    const area = e.target.closest('.steering')
    if (!area || pad || e.button !== 0 || !begin()) return
    e.preventDefault()
    area.setPointerCapture(e.pointerId)
    owner = e.pointerId
    pad = area.querySelector('.stick')
    const bounds = pad.getBoundingClientRect()
    x = bounds.left + bounds.width / 2
    y = bounds.top + bounds.height / 2
    radius = Math.max(1, bounds.width * 0.32)
    pad.classList.add('steering-now')
    move(e)
  })
  on(root, 'pointermove', move)
  for (const key of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    on(root, key, (e) => {
      if (e.pointerId === owner) cancel()
    })
  }
  return { cancel, read: () => vector }
}
