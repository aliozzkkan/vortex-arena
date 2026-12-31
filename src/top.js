import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { paints } from './rules.js'
const PI = Math.PI,
  TAU = 2 * PI
const cache = new Map()
const geomCache = new Map()
// Machine marks are in part space. Fade them before the grooves become sub-pixel.
function machined(shader) {
  shader.vertexShader =
    'varying vec3 partPos;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npartPos = position;')
  shader.fragmentShader =
    'varying vec3 partPos;\n' +
    shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      `
    #include <roughnessmap_fragment>
    float lathe=length(partPos.xz)*148.0 + partPos.y*81.0;
    float fine=sin(lathe)*(1.0-smoothstep(.45,2.6,fwidth(lathe)));
    float grain=.013+.032*smoothstep(.55,.88,metalness);
    roughnessFactor = clamp(roughnessFactor+fine*grain,.13,1.);
    diffuseColor.rgb *= 1.0 + .031*fine;
  `,
    )
}
function finish(color, metal = 0.72, rough = 0.27, glow = 0) {
  const key = [color, metal, rough, glow].join()
  if (!cache.has(key)) {
    cache.set(
      key,
      new T.MeshStandardMaterial({
        color,
        metalness: metal,
        roughness: rough,
        emissive: color,
        emissiveIntensity: glow,
      }),
    )
    cache.get(key).onBeforeCompile = machined
  }
  return cache.get(key)
}
const alu = finish(0xb4bfce, 0.91, 0.24),
  chrome = finish(0xe7edf2, 0.95, 0.18),
  iron = finish(0x697280, 0.92, 0.31),
  gun = finish(0x292f39, 0.78, 0.265),
  carbon = finish(0x161923, 0.48, 0.32),
  black = finish(0x05060b, 0.38, 0.43),
  brass = finish(0xe49035, 0.78, 0.26)
const polish = finish(0xe2e3e6, 0.36, 0.23)
export function studio(scene, renderer) {
  renderer.toneMapping = T.NeutralToneMapping
  renderer.toneMappingExposure = 1.08
  // HDR studio reflection cards. Long strip lights highlight each machined bevel.
  const W = 512,
    H = 256,
    data = new Float32Array(W * H * 4)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const u = x / W,
        v = y / H,
        i = (x + y * W) * 4
      let a = 0.035 + 0.18 * v + 0.37 * Math.pow(v, 6)
      if (
        v > 0.53 &&
        v < 0.89 &&
        ((u > 0.045 && u < 0.11) || (u > 0.47 && u < 0.61) || (u > 0.765 && u < 0.81))
      )
        a = 3.5
      if (v > 0.73 && v < 0.82 && u > 0.15 && u < 0.38) a = 5
      if (v > 0.3 && v < 0.47 && (u > 0.8 || u < 0.21)) a = 1.7
      if (v > 0.44 && v < 0.5 && u > 0.28 && u < 0.74) a = 1.8
      if (v > 0.89) a = 1.12
      if (v < 0.15) a = 0.07
      // A narrow cool rim and warm key move across the bevels while the model turns.
      const strip = Math.max(0, 1 - Math.abs(u - 0.712) * 67) * Math.max(0, 1 - Math.abs(v - 0.58) * 3.7)
      const warm = Math.max(0, 1 - Math.abs(u - 0.24) * 49) * Math.max(0, 1 - Math.abs(v - 0.57) * 4.8)
      data.set(
        [
          a * 0.92 + strip * 2 + warm * 4,
          a * 0.98 + strip * 3.1 + warm * 2.4,
          a * 1.12 + strip * 5 + warm,
          1,
        ],
        i,
      )
    }
  const t = new T.DataTexture(data, W, H, T.RGBAFormat, T.FloatType)
  t.mapping = T.EquirectangularReflectionMapping
  t.needsUpdate = true
  const p = new T.PMREMGenerator(renderer)
  scene.environment = p.fromEquirectangular(t).texture
  t.dispose()
  p.dispose()
  scene.environmentIntensity = 0.72
  const light = (pos, c, v) => {
    let d = new T.DirectionalLight(c, v)
    d.position.set(...pos)
    scene.add(d)
  }
  light([-3, 6, 4], 0xfff5e5, 1.76)
  light([2, 2, -3], 0xaacfff, 2.62)
  light([-4, -2, -2], 0xff6a1c, 1.18)
  scene.add(new T.HemisphereLight(0xe8ecff, 0x986443, 0.43))
}
function section(layer, variant) {
  const key = layer + '-' + variant
  if (geomCache.has(key)) return geomCache.get(key)
  const mesh = new Map()
  function add(geo, mat, x = 0, y = 0, z = 0, ang = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo
    g.translate(x, y, z).rotateY(ang)
    if (!mesh.has(mat)) mesh.set(mat, [])
    mesh.get(mat).push(g)
  }
  function disc(r, low, hi, mat, r2 = r, n = 80, x = 0, z = 0, ang = 0) {
    add(new T.CylinderGeometry(r2, r, hi - low, n), mat, x, (low + hi) * 0.5, z, ang)
  }
  function torus(r, t, y, mat, n = 80) {
    add(new T.TorusGeometry(r, t, 6, n).rotateX(PI / 2), mat, 0, y)
  }
  function blade(points, y, h, b, mat, ang = 0, slope = 0) {
    let shape = new T.Shape(points.map(([x, z]) => new T.Vector2(x, -z)))
    let geo = new T.ExtrudeGeometry(shape, {
      depth: h,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 1,
      curveSegments: 4,
    })
    geo.rotateX(-PI / 2)
    if (slope) geo.applyMatrix4(new T.Matrix4().makeShear(slope, 0, 0, 0, 0, 0)).computeVertexNormals()
    add(geo, mat, 0, y, 0, ang)
  }
  function screw(x, z, y, a, rad = 0.084) {
    disc(rad * 1.2, y - 0.02, y + 0.008, black, rad * 1.2, 12, x, z, a)
    disc(rad, y + 0.009, y + 0.042, alu, rad * 0.94, 8, x, z, a)
    disc(rad * 0.58, y + 0.042, y + 0.044, black, rad * 0.58, 6, x, z, a)
  }
  // Prismatic fins and machined inserts sit on existing mounting profiles.
  if (variant >= (layer === 0 ? 8 : 5)) {
    const rare = variant === (layer === 0 ? 9 : 6)
    const n = rare ? 10 : 6
    const metal = rare ? brass : polish
    for (let k = 0; k < n; k++) {
      const a = (k * TAU) / n
      if (layer === 0) {
        blade(
          [
            [1.1, -0.15],
            [1.94, -0.25],
            [2.41, 0.13],
            [1.65, 0.18],
          ],
          0.68,
          0.1,
          0.035,
          metal,
          a,
        )
        blade(
          [
            [1.28, -0.066],
            [1.88, -0.15],
            [2.26, 0.081],
            [1.72, 0.094],
          ],
          0.81,
          0.05,
          0.018,
          k % 2 ? 'glow' : 'paint',
          a,
        )
        screw(1.46, 0, 0.87, a)
      } else if (layer === 1) {
        disc(0.21, -0.12, 0.135, rare ? gun : carbon, 0.16, 6, 1.7, 0, a)
        screw(1.7, 0, 0.14, a, 0.12)
      } else if (layer === 2) {
        blade(
          [
            [1.33, -0.29],
            [1.66, -0.29],
            [1.84, 0.04],
            [1.61, 0.34],
            [1.33, 0.25],
          ],
          -0.54,
          0.34,
          0.043,
          'paint',
          a,
        )
        disc(0.09, -0.2, -0.144, metal, 0.12, 6, 1.61, 0, a)
      } else if (layer === 3) {
        add(new T.BoxGeometry(0.095, 0.54, 0.135).rotateX(0.34), metal, 0.85, -0.84, 0, a)
      } else disc(0.042, -1.56, -1.39, metal, 0.075, 6, 0.22, 0, a)
    }
    if (layer === 0) torus(1.09, 0.047, 0.88, 'glow', n)
    if (layer === 1) torus(1.81, 0.035, 0.035, 'glow', 40)
    if (layer === 3) for (let j = 0; j < 4; j++) torus(0.83, 0.047, -0.65 - 0.125 * j, j % 2 ? metal : 'glow')
    if (layer === 4) torus(0.28, 0.045, -1.49, 'glow', n)
    variant = (rare ? [3, 0, 3, 4, 3] : [1, 4, 0, 3, 2])[layer]
  }
  if (layer === 0) {
    const n = [6, 4, 5, 3, 8, 6, 2, 4][variant],
      bladeMat = [alu, gun, chrome, chrome, iron, chrome, alu, iron][variant]
    disc(1.65, 0.14, 0.295, black, 1.69, 36)
    disc(1.69, 0.295, 0.36, 'glow', 1.68)
    disc(1.67, 0.36, 0.43, gun, 1.57, 36)
    disc(1.27, 0.425, 0.545, black, 1.12, 24)
    for (let i = 0; i < n; i++) {
      let a = (i * TAU) / n
      const f = [1, 1.18, 1.1, 1.32, 0.74, 1, 1, 1][variant]
      const poly = (points, y, h, b, mat, s = 0) =>
        blade(
          points.map(([x, z]) => [x, z * f]),
          y,
          h,
          b,
          mat,
          a,
          s,
        )
      if (variant >= 5) {
        // Swept fins, opposing crescent arms and blunt impact pads share a laminated edge.
        const edge =
          variant === 5
            ? [
                [1, -0.46],
                [1.45, -0.98],
                [2, -1.19],
                [2.27, -1.13],
                [1.96, -0.64],
                [2.08, 0.23],
                [1.75, 0.94],
                [1.2, 0.71],
                [1.55, 0.17],
                [1.48, -0.19],
              ]
            : variant === 6
              ? [
                  [0.24, -1.26],
                  [0.57, -2.13],
                  [1.38, -2.08],
                  [2.1, -1.37],
                  [2.51, -0.48],
                  [2.42, 0.57],
                  [1.92, 1.52],
                  [1.14, 2.05],
                  [0.25, 2.27],
                  [0.99, 1.58],
                  [1.28, 0.61],
                  [1.07, -0.26],
                  [0.49, -0.79],
                ]
              : [
                  [0.8, -0.7],
                  [1.69, -1.18],
                  [2.15, -1.05],
                  [2.4, -0.8],
                  [2.4, -0.27],
                  [2.14, -0.18],
                  [2.14, 0.18],
                  [2.4, 0.27],
                  [2.4, 0.8],
                  [2.15, 1.05],
                  [1.69, 1.18],
                  [0.8, 0.7],
                ]
        const inset = (scale) => edge.map(([x, z]) => [1.52 + (x - 1.52) * scale, z * scale])
        poly(inset(0.96), 0.035, 0.14, 0.035, carbon)
        poly(edge, 0.235, 0.126, 0.051, bladeMat)
        poly(inset(0.9), 0.402, 0.038, 0.019, 'shade')
        if (variant === 5) {
          poly(
            [
              [0.82, -0.34],
              [1.45, -0.83],
              [2.05, -1.04],
              [1.73, -0.51],
              [1.86, 0.24],
              [1.53, 0.65],
              [1.33, 0.47],
              [1.43, 0.06],
              [0.85, 0.13],
            ],
            0.46,
            0.14,
            0.033,
            'paint',
          )
          poly(
            [
              [1.1, -0.32],
              [1.82, -0.88],
              [1.58, -0.4],
              [1.65, 0.18],
              [1.42, -0.17],
            ],
            0.613,
            0.04,
            0.015,
            'glow',
          )
          poly(
            [
              [1.74, 0.51],
              [1.96, 0.19],
              [1.83, -0.4],
              [2.03, 0.2],
            ],
            0.46,
            0.078,
            0.009,
            gun,
          )
          screw(1.12, -0.12, 0.648, a)
        } else if (variant === 6) {
          poly(
            [
              [0.61, -1.46],
              [0.86, -1.93],
              [1.55, -1.66],
              [2.14, -0.84],
              [2.27, 0.16],
              [1.92, 1.19],
              [0.96, 1.88],
              [1.5, 0.95],
              [1.45, 0.28],
              [0.84, -0.02],
              [0.65, -0.64],
            ],
            0.46,
            0.145,
            0.035,
            'paint',
          )
          poly(
            [
              [1.37, -1.67],
              [2.01, -0.79],
              [2.13, 0.09],
              [1.86, 1.03],
              [1.44, 1.41],
              [1.84, 0.33],
              [1.79, -0.54],
            ],
            0.608,
            0.042,
            0.017,
            gun,
          )
          poly(
            [
              [1.91, -0.66],
              [2.07, 0.06],
              [1.86, 0.91],
              [1.95, 0.055],
            ],
            0.65,
            0.014,
            0.012,
            'glow',
          )
          disc(0.33, 0.6, 0.67, brass, 0.295, 12, 1.26, -0.96, a)
          screw(1.26, -0.96, 0.67, a, 0.165)
          screw(1.71, 0.66, 0.627, a)
        } else {
          poly(
            [
              [0.83, -0.6],
              [1.65, -1],
              [1.98, -0.84],
              [1.96, 0.84],
              [1.65, 1],
              [0.83, 0.6],
            ],
            0.455,
            0.145,
            0.04,
            'paint',
          )
          for (const dir of [-1, 1]) {
            poly(
              [
                [1.88, 0.34],
                [2.35, 0.34],
                [2.35, 0.73],
                [2.1, 0.97],
                [1.84, 0.85],
              ].map(([x, z]) => [x, z * dir]),
              0.468,
              0.17,
              0.032,
              chrome,
            )
            screw(1.61, 0.694 * dir, 0.633, a, 0.11)
          }
          poly(
            [
              [1, -0.28],
              [1.32, -0.52],
              [1.88, -0.44],
              [1.88, 0.44],
              [1.32, 0.52],
              [1, 0.28],
            ],
            0.59,
            0.05,
            0.024,
            gun,
          )
          for (let j = 0; j < 3; j++) {
            const x = 1.16 + j * 0.22
            poly(
              [
                [x, -0.31],
                [x + 0.105, -0.31],
                [x + 0.25, 0],
                [x + 0.105, 0.31],
                [x, 0.31],
                [x + 0.13, 0],
              ],
              0.652,
              0.015,
              0.01,
              j === 2 ? 'glow' : brass,
            )
          }
        }
        continue
      }
      // The sharpened edge, dark underside, raised enamel shoulder and inset vent.
      const base =
        variant === 3
          ? [
              [0.88, -0.44],
              [1.61, -1.19],
              [2.35, -0.71],
              [2.56, -0.37],
              [2.18, -0.44],
              [2.04, 0.1],
              [1.32, 1.38],
              [0.99, 1.15],
              [1.13, 0.64],
            ]
          : variant === 4
            ? [
                [1, -0.4],
                [1.94, -1.25],
                [2.4, -0.98],
                [2.41, 0.4],
                [2.06, 1.28],
                [1.4, 1.29],
                [0.89, 0.67],
              ]
            : variant === 2
              ? [
                  [1, -0.3],
                  [1.4, -0.9],
                  [2.26, -0.91],
                  [2.1, -0.46],
                  [2.13, 0.06],
                  [2.5, 0.54],
                  [1.83, 0.6],
                  [1.54, 1.14],
                  [1.17, 0.88],
                ]
              : [
                  [1.13, -0.56],
                  [1.84, -0.91],
                  [2.36, -0.66],
                  [2.47, -0.17],
                  [2.16, -0.23],
                  [2.02, 0.53],
                  [1.44, 1.23],
                  [1.18, 0.95],
                ]
      if (variant === 3) {
        poly(
          [
            [0.63, 1.04],
            [0.79, 1.14],
            [1.15, 1.2],
            [1.32, 1.52],
            [0.56, 1.37],
            [0.33, 1.21],
          ],
          0.185,
          0.16,
          0.035,
          'paint',
        )
        poly(
          [
            [0.53, 1.22],
            [0.87, 1.25],
            [1.06, 1.37],
            [0.66, 1.32],
          ],
          0.37,
          0.012,
          0.008,
          'glow',
        )
        poly(
          [
            [1.58, -0.91],
            [1.68, -1.085],
            [2.25, -0.737],
            [1.97, -0.776],
          ],
          0.404,
          0.02,
          0.012,
          'glow',
        )
      }
      if (variant === 4) {
        poly(
          [
            [2.12, 0.13],
            [2.32, -0.042],
            [2.29, 0.35],
            [2.11, 0.75],
          ],
          0.4,
          0.06,
          0.022,
          'paint',
        )
        screw(2.2, 0.29, 0.483, a, 0.06)
      }
      poly(base, 0.045, 0.225, 0.053, carbon)
      poly(base, 0.268, 0.15, 0.045, bladeMat, -0.03)
      poly(
        [
          [1.06, -0.48],
          [1.56, -0.935],
          [2.01, -0.73],
          [2.225, -0.56],
          [1.99, 0.09],
          [1.72, 0.46],
          [1.33, 0.44],
          [1.12, 0.24],
        ],
        0.409,
        0.117,
        0.045,
        black,
        -0.01,
      )
      poly(
        [
          [1.05, -0.41],
          [1.5, -0.86],
          [1.94, -0.68],
          [2.12, -0.49],
          [1.87, 0.058],
          [1.53, 0.44],
          [1.08, 0.24],
        ],
        0.57,
        0.15,
        0.045,
        'paint',
        -0.074,
      )
      poly(
        [
          [1.31, -0.46],
          [1.56, -0.732],
          [1.91, -0.57],
          [1.78, -0.493],
          [1.52, -0.495],
        ],
        0.766,
        0.013,
        0.01,
        'light',
        -0.074,
      )
      poly(
        [
          [1.63, -0.13],
          [2.0, -0.41],
          [1.82, 0.015],
          [1.53, 0.28],
        ],
        0.767,
        0.014,
        0.01,
        'shade',
        -0.074,
      )
      poly(
        [
          [0.8, -0.486],
          [1.21, -0.56],
          [1.53, -0.41],
          [1.17, 0.12],
          [0.94, 0.69],
          [0.677, 0.49],
        ],
        0.586,
        0.16,
        0.04,
        gun,
        -0.056,
      )
      poly(
        [
          [0.745, 0.335],
          [1.12, -0.266],
          [1.434, -0.39],
          [1.14, 0.04],
          [0.98, 0.45],
        ],
        0.777,
        0.022,
        0.012,
        chrome,
        -0.056,
      )
      poly(
        [
          [1.473, 0.619],
          [1.96, 0.135],
          [1.936, 0.385],
          [1.51, 0.919],
        ],
        0.38,
        0.097,
        0.02,
        gun,
      )
      for (let j = 0; j < 3; j++) {
        const x = 1.57 + 0.104 * j,
          z = 0.642 - 0.11 * j
        poly(
          [
            [x - 0.02, z + 0.046],
            [x + 0.04, z - 0.02],
            [x + 0.061, z + 0.072],
            [x, z + 0.14],
          ],
          0.497,
          0.01,
          0.007,
          black,
        )
      }
      poly(
        [
          [2.074, -0.691],
          [2.314, -0.567],
          [2.374, -0.31],
          [2.27, -0.365],
        ],
        0.418,
        0.05,
        0.012,
        gun,
        -0.025,
      )
      screw(1.34, 0.552, 0.452, a, 0.076)
      screw(1.399, -0.26, 0.672, a, 0.06)
    }
    // Nested hub with recessed, split V insignia
    disc(0.99, 0.43, 0.63, black, 0.959, 12)
    disc(0.944, 0.624, 0.743, iron, 0.87, 12)
    disc(0.88, 0.742, 0.789, 'paint', 0.858, 12)
    disc(0.824, 0.79, 0.829, black, 0.81, 12)
    disc(0.747, 0.83, 0.891, alu, 0.705, 12)
    disc(0.659, 0.89, 0.917, gun, 0.636, 12)
    disc(0.6, 0.912, 0.933, black, 0.581, 12)
    torus(0.558, 0.014, 0.931, 'glow', 48)
    for (let k = 0; k < 12; k++) {
      let a = (k * PI) / 6
      blade(
        [
          [0.746, -0.099],
          [0.809, -0.074],
          [0.805, 0.141],
          [0.757, 0.116],
        ],
        0.83,
        0.016,
        0.006,
        k % 2 ? 'glow' : iron,
        a,
      )
    }
    blade(
      [
        [-0.443, -0.239],
        [-0.217, -0.239],
        [0.011, 0.111],
        [0.22, -0.239],
        [0.435, -0.239],
        [0.067, 0.339],
        [-0.056, 0.339],
      ],
      0.94,
      0.024,
      0.011,
      'paint',
    )
    blade(
      [
        [-0.13, -0.237],
        [0.131, -0.237],
        [0, -0.028],
      ],
      0.944,
      0.023,
      0.006,
      'glow',
    )
  } else if (layer === 1) {
    const metal = [iron, chrome, alu, brass, polish][variant]
    disc(1.71, -0.28, 0.09, black, 1.77)
    disc(1.77, -0.19, 0.045, metal, 1.829, 48)
    torus(1.781, 0.029, -0.098, black)
    const n = [12, 8, 16, 10, 6][variant]
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n
      const w = 4.53 / n
      blade(
        [
          [1.38, -w * 0.96],
          [1.95, -w],
          [2.013, -w * 0.29],
          [1.96, w],
          [1.4, w * 0.9],
        ],
        -0.162,
        0.215,
        0.039,
        metal,
        a,
      )
      blade(
        [
          [1.86, -w * 0.6],
          [2.016, -w * 0.22],
          [1.995, w * 0.37],
          [1.86, w * 0.06],
        ],
        -0.12,
        0.074,
        0.01,
        i % 2 ? gun : 'paint',
        a,
      )
    }
    if (variant === 3) {
      torus(1.55, 0.082, 0.08, brass, 56)
      torus(1.42, 0.021, 0.108, 'glow')
    }
    if (variant === 4) {
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6
        disc(0.22, 0.094, 0.142, black, 0.21, 8, 1.53, 0, a)
        disc(0.125, 0.143, 0.155, 'paint', 0.09, 8, 1.53, 0, a)
      }
    }
    torus(1.24, 0.068, 0.084, gun)
    torus(0.93, 0.025, 0.087, 'paint')
    disc(0.74, 0.087, 0.12, iron, 0.7, 12)
    disc(0.645, 0.12, 0.151, gun, 0.638, 12)
    disc(0.436, 0.151, 0.17, black, 0.423, 8)
    for (let j = 0; j < 8; j++) screw(1.095, 0, 0.079, (j * TAU) / 8)
  } else if (layer === 2) {
    let mat = [carbon, polish, gun, black, iron][variant]
    disc(1.17, -0.645, -0.214, black, 1.74, 48)
    disc(1.386, -0.534, -0.33, mat, 1.695, 36)
    disc(1.54, -0.334, -0.263, 'glow', 1.7)
    disc(1.45, -0.272, -0.19, carbon, 1.65)
    disc(1.39, -0.196, -0.166, mat, 1.34, 24)
    torus(1.42, 0.019, -0.172, 'paint')
    disc(0.93, -0.166, -0.132, black, 0.912, 24)
    torus(0.78, 0.055, -0.126, iron, 24)
    disc(0.52, -0.132, -0.084, gun, 0.48, 12)
    disc(0.34, -0.084, -0.078, black, 0.33, 6)
    let n = [8, 6, 12, 10, 5][variant]
    for (let i = 0; i < n; i++) {
      let a = (i * TAU) / n,
        w = 3.63 / n
      blade(
        [
          [0.93, -0.08],
          [1.255, -0.168],
          [1.32, 0.014],
          [1.21, 0.14],
          [0.94, 0.144],
        ],
        -0.16,
        0.038,
        0.014,
        i % 3 === 0 ? 'paint' : carbon,
        a,
      )
      screw(1.53, -0.04, -0.196, a, 0.062)
      blade(
        [
          [1.08, -w * 0.6],
          [1.56, -w],
          [1.785, -w * 0.73],
          [1.698, w * 0.35],
          [1.325, w],
        ],
        -0.475,
        0.191,
        0.035,
        i % 3 === 0 ? 'paint' : mat,
        a,
      )
      blade(
        [
          [1.49, -w * 0.74],
          [1.799, -w * 0.65],
          [1.732, -w * 0.119],
          [1.57, w * 0.14],
        ],
        -0.453,
        0.09,
        0.014,
        black,
        a,
      )
    }
    disc(1.24, -0.635, -0.546, iron, 1.33, 24)
    if (variant === 3) {
      for (let i = 0; i < 3; i++)
        torus(1.384 + 0.1 * i, 0.043, -0.55 + i * 0.085, i === 1 ? 'paint' : gun, 30)
    }
    if (variant === 4) {
      for (let i = 0; i < 5; i++)
        blade(
          [
            [1.1, -0.38],
            [1.74, -0.5],
            [1.91, 0],
            [1.74, 0.5],
            [1.22, 0.35],
          ],
          -0.51,
          0.149,
          0.052,
          'paint',
          (TAU * i) / 5,
        )
    }
    torus(1.21, 0.036, -0.623, 'paint')
  } else if (layer === 3) {
    let m = [brass, polish, alu, gun, brass][variant]
    disc(0.57, -1.21, -0.5, gun, 1.15, 14)
    disc(1.06, -0.51, -0.471, m, 1.018, 14)
    disc(0.88, -0.471, -0.457, carbon, 0.854, 14)
    torus(0.75, 0.03, -0.455, 'glow')
    disc(0.56, -0.459, -0.398, 'paint', 0.526, 8)
    disc(0.43, -0.397, -0.371, iron, 0.42, 6)
    disc(0.27, -0.37, -0.356, black, 0.26, 6)
    disc(0.68, -1.071, -0.924, 'paint', 0.856, 12)
    disc(0.868, -0.921, -0.76, m, 1.036, 12)
    disc(0.993, -0.79, -0.63, carbon, 1.147, 12)
    for (let i = 0; i < 12; i++) {
      let a = (i * TAU) / 12
      blade(
        [
          [0.573, -0.118],
          [0.8, -0.096],
          [0.841, 0.124],
          [0.632, 0.105],
        ],
        -1.024,
        0.26,
        0.028,
        i % 2 ? 'paint' : m,
        a,
      )
    }
    if (variant === 3) {
      for (let i = 0; i < 3; i++)
        torus(0.686 + i * 0.117, 0.044, -1.04 + i * 0.14, i === 1 ? 'glow' : 'paint', 48)
    }
    if (variant === 4)
      for (let i = 0; i < 8; i++)
        blade(
          [
            [0.51, -0.05],
            [0.97, -0.22],
            [0.88, 0.19],
            [0.63, 0.25],
          ],
          -1.002,
          0.201,
          0.025,
          brass,
          (i * TAU) / 8,
        )
    torus(0.616, 0.048, -1.098, black)
    torus(0.526, 0.058, -1.135, m)
  } else {
    const tip = [0.202, 0.041, 0.255, 0.14, 0.211][variant]
    disc(0.32, -1.31, -1.04, iron, 0.486, 16)
    disc(0.417, -1.047, -1.01, gun, 0.38, 12)
    torus(0.33, 0.022, -1.009, 'paint', 24)
    disc(0.23, -1.014, -0.95, black, 0.208, 8)
    disc(0.12, -0.95, -0.922, alu, 0.112, 6)
    disc(0.33, -1.347, -1.284, 'paint', 0.422, 16)
    if (variant === 3) {
      disc(0.26, -1.426, -1.34, chrome, 0.383, 24)
      add(new T.SphereGeometry(0.195, 32, 16), 'paint', 0, -1.419)
    } else {
      disc(tip, -1.581, -1.346, [carbon, polish, black, polish, alu][variant], 0.392, 16)
    }
    if (variant === 4) {
      for (let i = 0; i < 10; i++)
        blade(
          [
            [0.17, -0.055],
            [0.301, -0.076],
            [0.264, 0.02],
            [0.19, 0.07],
          ],
          -1.568,
          0.122,
          0.012,
          iron,
          (TAU * i) / 10,
        )
    }
    torus(0.342, 0.027, -1.405, gun, 28)
    disc(tip * 0.7, -1.615, -1.575, variant === 1 ? polish : gun, tip, 16)
    if (variant === 2) torus(0.291, 0.034, -1.495, 'paint', 32)
  }
  const parts = Array.from(mesh, ([mat, geos]) => [mat, mergeGeometries(geos)])
  geomCache.set(key, parts)
  return parts
}
export function top(ids, paint = 0) {
  const root = new T.Group()
  ids.forEach((id, i) => {
    const pigment = Array.isArray(paint) ? paint[i] : paint
    const c = new T.Color(paints[pigment])
    const mats = {
      paint: finish(paints[pigment], 0.5, 0.246, 0.12),
      glow: finish(paints[pigment], 0.36, 0.24, 1.25),
      light: finish('#' + c.clone().lerp(new T.Color('#fffcde'), 0.25).getHexString(), 0.63, 0.21),
      shade: finish('#' + c.clone().multiplyScalar(0.29).getHexString(), 0.76, 0.26),
    }
    let part = new T.Group()
    for (const [mat, geo] of section(i, id)) {
      // Keep the machined edges and steel fasteners unpainted.
      const tint =
        i === 1 && [iron, chrome, alu, brass, polish][id] === mat
          ? mats.paint
          : i === 2 && mat === gun
            ? mats.shade
            : i === 4 && mat === iron
              ? mats.paint
              : null
      part.add(new T.Mesh(geo, tint || mats[mat] || mat))
    }
    root.add(part)
  })
  return root
}
