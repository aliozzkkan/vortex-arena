import * as T from 'three'
import { terrains } from './rules.js'

const tau = Math.PI * 2
// A rolled edge with two machined lips. The center of the original arena stays unchanged.
export function stadiumRim(scene) {
  const profile = [
    [6.63, 0.002],
    [6.64, 0.048],
    [6.67, 0.077],
    [6.71, 0.073],
    [6.72, 0.016],
    [6.86, 0.016],
    [6.88, 0.074],
    [6.92, 0.09],
    [7.0, 0.09],
    [7.05, 0.045],
    [7.05, -0.13],
    [7.01, -0.165],
  ]
  const rail = new T.Mesh(
    new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      192,
    ),
    new T.MeshStandardMaterial({ color: 0x596471, metalness: 0.88, roughness: 0.31, side: T.DoubleSide }),
  )
  scene.add(rail)
  const bolts = new T.InstancedMesh(
    new T.CylinderGeometry(0.039, 0.049, 0.026, 6),
    new T.MeshStandardMaterial({ color: 0x202838, metalness: 0.8, roughness: 0.23 }),
    36,
  )
  const pivot = new T.Object3D()
  for (let i = 0; i < 36; i++) {
    const theta = (i * tau) / 36
    pivot.position.set(Math.cos(theta) * 6.96, 0.095, Math.sin(theta) * 6.96)
    pivot.rotation.y = -theta
    pivot.updateMatrix()
    bolts.setMatrixAt(i, pivot.matrix)
  }
  scene.add(bolts)
  // Both players can touch the rail in the same instant. Each pulse travels from its own contact point.
  const pulses = [new T.Vector4(1, 0, 2, 0), new T.Vector4(-1, 0, 2, 0)]
  const hue = new T.Color()
  const strip = new T.Mesh(
    new T.RingGeometry(5.86, 6.89, 192).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms: { pulses: { value: pulses }, hue: { value: hue } },
      vertexShader: `
      varying vec2 loc;
      void main(){
        loc=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec2 loc;
      uniform vec3 hue;
      uniform vec4 pulses[2];
      void main(){
        float radius=length(loc);
        vec2 dir=loc/radius;
        float flash=0.;
        for(int j=0;j<2;j++){
          vec4 wave=pulses[j];
          float front=length(dir-wave.xy);
          float dt=wave.z;
          float fade=1.-smoothstep(0.,.6,dt);
          flash+=wave.w*fade*(exp(-15.*front)+exp(-27.*abs(front-dt*1.52)));
        }
        float led=abs(radius-6.79);
        float rim=exp(-11.*led);
        float gain=.42*rim+flash*(rim+exp(-4.*abs(radius-6.34)));
        vec3 tint=mix(hue,vec3(1.,.87,.65),clamp(flash*.6,0.,.86));
        gl_FragColor=vec4(tint,gain);
        #include <colorspace_fragment>
      }`,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  )
  strip.position.y = 0.025
  scene.add(strip)
  return {
    reset(id) {
      hue.set(terrains[id].tone)
      pulses.forEach((w) => (w.w = 0))
    },
    contact(ev) {
      const r = Math.hypot(ev.x, ev.z) || 1
      pulses[ev.s.sign === 1 ? 0 : 1].set(ev.x / r, ev.z / r, 0, ev.intensity)
    },
    update(dt) {
      for (const p of pulses) p.z = Math.min(0.61, p.z + dt)
    },
  }
}

function gradientTexture(stops) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [at, alpha] of stops) gradient.addColorStop(at, `rgba(255,255,255,${alpha})`)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
}

// Two small decals per top approximate a soft contact shadow and reflected light.
// They follow the tilt and altitude without a mirrored second render of the scene.
export function floorContact(scene) {
  const contact = gradientTexture([
    [0, 1],
    [0.1, 0.95],
    [0.24, 0.72],
    [0.5, 0.59],
    [0.78, 0.22],
    [1, 0],
  ])
  const bounce = gradientTexture([
    [0, 0.07],
    [0.24, 0.28],
    [0.46, 0.48],
    [0.7, 0.13],
    [1, 0],
  ])
  const quad = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2)
  function footprint(map, glow) {
    const decal = new T.Mesh(
      quad,
      new T.MeshBasicMaterial({
        map,
        transparent: true,
        depthWrite: false,
        blending: glow ? T.AdditiveBlending : T.NormalBlending,
        color: glow ? 0xffffff : 0x010409,
        toneMapped: false,
      }),
    )
    scene.add(decal)
    decal.renderOrder = glow ? -1 : -2
    return decal
  }
  return () => {
    const shadow = footprint(contact, false),
      reflection = footprint(bounce, true)
    const ring = new T.Mesh(
      new T.RingGeometry(0.93, 0.98, 80).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    scene.add(ring)
    return (p, pose, ground, hue, launchTime) => {
      const show = !p.out && !p.shattered
      const h = pose.height
      shadow.visible = reflection.visible = show
      shadow.position.set(pose.x + 0.075 + h * 0.16, 0.031, pose.z - 0.039 - h * 0.13)
      shadow.scale.set(1.21 + h * 0.31, 1, 1.07 + h * 0.27)
      shadow.material.opacity = 0.94 / (1 + h * 1.72)
      reflection.position.set(pose.x, 0.034, pose.z + [0.025, 0.24, 0.14][ground])
      reflection.scale.set(1.3, 1, ground === 1 ? 1.72 : 1.36)
      reflection.material.color.set(hue)
      reflection.material.opacity = ([0.19, 0.64, 0.39][ground] + (p.buff ? 0.38 : 0)) / (1 + h)
      if (launchTime < 0) ring.position.set(p.x, 0.045, p.z)
      ring.visible = launchTime >= 0 && launchTime < 0.38
      if (ring.visible) {
        const t = launchTime / 0.38
        ring.material.color.set(hue)
        ring.material.opacity = (1 - t) ** 2
        ring.scale.setScalar(0.62 + 1.52 * (1 - (1 - t) ** 2))
      }
    }
  }
}
