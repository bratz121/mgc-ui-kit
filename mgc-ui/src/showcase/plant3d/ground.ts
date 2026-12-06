/*
 * Цех: одна сетка из карты высот плана (пол, стены, крыши) и её материал.
 *
 * Карта высот из ролика содержала и станки «коробками» — здесь они сплющиваются в пол (вместо них — модели
 * machines.ts), пятна под ними на текстуре заливаются полом, а прозрачная часть плана выкидывается из сетки.
 * Материал — Lambert со своим шейдером: стены красятся из side.png и темнеют к полу (дешёвая замена AO),
 * грейд ролика и цвет фона за краем цеха.
 */
import * as THREE from "three"

import { FLOOR_PAINT } from "./data"

/** Пол на случай, если рядом с пятном вообще нет пола (не бывает, но клетка не должна стать чёрной). */
const FLOOR = [170, 171, 176]
/** Шаг сетки, по которой усредняется пол для заливки пятен. */
const CELL = 12

/**
 * Готовит сетку и текстуру цеха к показу (один раз при загрузке):
 * - станки карты высот (всё ниже 34,5 — выше только стены и крыши) сплющиваются в пол: вместо них стоят модели
 *   machines.ts; боковины сплющенных станков становятся пустыми и выкидываются;
 * - на текстуре пятна под ними (и нарисованные машины из FLOOR_PAINT) заливаются цветом окружающего пола —
 *   средним по клеткам 12×12 без пятен, с плавным переходом, так что швов не видно;
 * - прозрачная часть плана остаётся прозрачной: шейдер красит её в цвет фона (uBg), края сетки за цехом не видны;
 * - сетка покрывает весь план 1920×1080, а сам цех — меньше половины: треугольники пола, все три вершины которых
 *   прозрачны, выкидываются — меньше работы и не нужен alphaTest. Стены остаются всегда: наружная сторона
 *   стоит на границе цеха, её вершины попадают в прозрачную часть плана.
 */
function prepare(pos: Float32Array, uv: Float32Array, normal: Float32Array, index: Uint32Array, image: CanvasImageSource & { width: number; height: number }) {
  const { width: w, height: h } = image
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const ctx = c.getContext("2d", { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0)
  const img = ctx.getImageData(0, 0, w, h)
  const px = img.data
  // текстура перевёрнута по Y (flipY): v = 1 — верхняя строка картинки
  const nv = pos.length / 3
  const keep = new Uint8Array(nv)
  for (let v = 0; v < nv; v++) {
    const x = Math.min(w - 1, Math.max(0, Math.round(uv[v * 2] * (w - 1))))
    const y = Math.min(h - 1, Math.max(0, Math.round((1 - uv[v * 2 + 1]) * (h - 1))))
    keep[v] = px[(y * w + x) * 4 + 3] >= 128 ? 1 : 0
  }
  const tall = new Uint8Array(nv)
  const flat = new Uint8Array(nv)
  for (let v = 0; v < nv; v++) {
    const y = pos[v * 3 + 1]
    tall[v] = y > 0.5 ? 1 : 0
    if (y > 0.5 && y < 34.5) {
      pos[v * 3 + 1] = 0
      flat[v] = 1
    }
  }

  const mask = new Uint8Array(w * h)
  const paint = (x0: number, y0: number, x1: number, y1: number) => {
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, Math.ceil(y1)); y++) mask.fill(1, y * w + Math.max(0, Math.floor(x0)), y * w + Math.min(w, Math.ceil(x1)))
  }
  const out = new Uint32Array(index.length)
  let n = 0
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i], b = index[i + 1], d = index[i + 2]
    const up = Math.abs(normal[a * 3 + 1]) > 0.5
    if (flat[a] && flat[b] && flat[d] && up) {
      // крыша сплющенного станка → пятно на текстуре (с запасом в 3 пикселя на обводку)
      const xs = [pos[a * 3], pos[b * 3], pos[d * 3]]
      const zs = [pos[a * 3 + 2], pos[b * 3 + 2], pos[d * 3 + 2]]
      paint(Math.min(...xs) + 957, Math.min(...zs) + 537, Math.max(...xs) + 963, Math.max(...zs) + 543)
    }
    // боковина сплющенного станка: все вершины на полу — нулевой площади
    if (!up && pos[a * 3 + 1] === 0 && pos[b * 3 + 1] === 0 && pos[d * 3 + 1] === 0) continue
    const wall = !up && (tall[a] || tall[b] || tall[d])
    if (!wall && !(keep[a] || keep[b] || keep[d])) continue
    out[n++] = a
    out[n++] = b
    out[n++] = d
  }
  for (const r of FLOOR_PAINT) paint(...r)

  // средний цвет пола по клеткам — без пятен и без прозрачного
  const gw = Math.ceil(w / CELL)
  const gh = Math.ceil(h / CELL)
  const sum = new Float32Array(gw * gh * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (mask[i] || px[i * 4 + 3] < 128) continue
      // только серый пол: жёлтая разметка и цветные мелочи дали бы на заливке рыжие разводы
      const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2]
      if (Math.max(r, g, b) - Math.min(r, g, b) > 22 || r + g + b < 330) continue
      const k = (((y / CELL) | 0) * gw + ((x / CELL) | 0)) * 4
      sum[k] += px[i * 4]
      sum[k + 1] += px[i * 4 + 1]
      sum[k + 2] += px[i * 4 + 2]
      sum[k + 3]++
    }
  // пустые клетки (целиком под станком) берут цвет соседей — растим, пока не заполнится всё
  for (let pass = 0, empty = 1; empty && pass < 64; pass++) {
    empty = 0
    const next = sum.slice()
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; x++) {
        const k = (y * gw + x) * 4
        if (sum[k + 3]) continue
        empty++
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + dx, yy = y + dy
          if (xx < 0 || yy < 0 || xx >= gw || yy >= gh) continue
          const j = (yy * gw + xx) * 4
          if (!sum[j + 3]) continue
          for (let q = 0; q < 3; q++) next[k + q] += sum[j + q] / sum[j + 3]
          next[k + 3]++
        }
      }
    sum.set(next)
  }
  const cell = (x: number, y: number, q: number) => {
    const k = (Math.min(gh - 1, Math.max(0, y)) * gw + Math.min(gw - 1, Math.max(0, x))) * 4
    return sum[k + 3] ? sum[k + q] / sum[k + 3] : FLOOR[q]
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (mask[i]) {
        // билинейно между центрами клеток — плавный переход
        const fx = x / CELL - 0.5, fy = y / CELL - 0.5
        const x0 = Math.floor(fx), y0 = Math.floor(fy)
        const tx = fx - x0, ty = fy - y0
        for (let q = 0; q < 3; q++)
          px[i * 4 + q] = (cell(x0, y0, q) * (1 - tx) + cell(x0 + 1, y0, q) * tx) * (1 - ty) + (cell(x0, y0 + 1, q) * (1 - tx) + cell(x0 + 1, y0 + 1, q) * tx) * ty
        px[i * 4 + 3] = 255
      }
    }
  ctx.putImageData(img, 0, 0)
  return { index: out.slice(0, n), canvas: c }
}

export type Ground = {
  mesh: THREE.Mesh
  /** Грейд ролика (яркость, насыщенность, контраст) — ночью темнее. */
  grade: { value: THREE.Vector3 }
  /**
   * Сборка при открытии (build.ts): x — радиус луча-сканера от центра плана (за ним цех виден, перед ним — фон),
   * y — высота стен и крыш (0 — в полу, 1 — как есть), z — яркость сетки и кромки сканера (0 — выключено).
   */
  build: { value: THREE.Vector3 }
  dispose: () => void
}

/** Сетка цеха из mesh.bin (позиции, uv, нормали, индекс) с текстурой плана и боковин; background — цвет фона сцены. */
export function createGround({ meta, buf, tex, side, renderer, background }: {
  meta: { nv: number; ni: number }
  buf: ArrayBuffer
  tex: THREE.Texture
  side: THREE.Texture
  renderer: THREE.WebGLRenderer
  background: string
}): Ground {
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  side.colorSpace = THREE.SRGBColorSpace
  side.minFilter = THREE.LinearFilter
  side.magFilter = THREE.LinearFilter
  side.generateMipmaps = false
  const uGrade = { value: new THREE.Vector3(0.72, 0.72, 1.08) }
  const uBuild = { value: new THREE.Vector3(1e5, 1, 0) }

  const { nv, ni } = meta
  const geo = new THREE.BufferGeometry()
  const position = new Float32Array(buf, 0, nv * 3)
  const uv = new Float32Array(buf, nv * 12, nv * 2)
  const normal = new Float32Array(buf, nv * 20, nv * 3)
  const prepared = prepare(position, uv, normal, new Uint32Array(buf, nv * 32, ni), tex.image as HTMLImageElement)
  tex.image = prepared.canvas as unknown as typeof tex.image // холст с залитыми пятнами вместо картинки
  tex.needsUpdate = true
  geo.setAttribute("position", new THREE.BufferAttribute(position, 3))
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
  geo.setAttribute("normal", new THREE.BufferAttribute(normal, 3))
  geo.setIndex(new THREE.BufferAttribute(prepared.index, 1))
  geo.computeBoundingSphere()
  // без alphaTest: discard в шейдере выключает раннее отсечение по глубине — на встроенной видеокарте это главный тормоз
  const pm = new THREE.MeshLambertMaterial({ map: tex })
  pm.onBeforeCompile = (sh) => {
    sh.uniforms.uSide = { value: side }
    sh.uniforms.uGrade = uGrade
    sh.uniforms.uBg = { value: new THREE.Color(background) }
    sh.uniforms.uBuild = uBuild
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;\nvarying float vH;\nvarying vec2 vXZ;\nuniform vec3 uBuild;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nvUp = abs(objectNormal.y);\nvH = position.y;\nvXZ = position.xz;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.y *= uBuild.y;")
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;\nvarying float vH;\nvarying vec2 vXZ;\nuniform sampler2D uSide;\nuniform vec3 uGrade;\nuniform vec3 uBg;\nuniform vec3 uBuild;")
      .replace(
        "#include <map_fragment>",
        // боковины: цвет из side.png и затенение к полу (дешёвая замена AO — станки читаются объёмом);
        // крыши станков чуть светлее пола, чтобы силуэт отделялся сверху
        "#include <map_fragment>\nfloat texA = diffuseColor.a;\nfloat wall = smoothstep(0.0, 0.6, 1.0 - vUp);\ndiffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uSide, vMapUv).rgb, wall);\ndiffuseColor.rgb *= mix(1.0, mix(0.42, 1.08, smoothstep(0.0, 26.0, vH)), wall);\ndiffuseColor.rgb *= 1.0 + 0.08 * (1.0 - wall) * smoothstep(1.0, 6.0, vH);"
      )
      // грейд ролика: темнее и спокойнее сырого рендера
      .replace(
        "#include <opaque_fragment>",
        "#include <opaque_fragment>\nvec3 cc = gl_FragColor.rgb;\nfloat lm = dot(cc, vec3(0.2126,0.7152,0.0722));\ncc = mix(vec3(lm), cc, uGrade.y) * uGrade.x;\ncc = (cc - 0.18) * uGrade.z + 0.18;\ngl_FragColor.rgb = max(cc, 0.0);\ngl_FragColor.rgb = mix(uBg, gl_FragColor.rgb, max(smoothstep(0.2, 0.8, texA), wall));" +
          // сборка: за фронтом сканера — цех, перед ним — фон; у фронта — светящаяся кромка и инженерная сетка
          "\nif (uBuild.z > 0.0) {\n  float behind = uBuild.x - length(vXZ);\n  gl_FragColor.rgb = mix(uBg, gl_FragColor.rgb, smoothstep(0.0, 40.0, behind));\n  vec2 gl = abs(fract(vXZ / 40.0 + 0.5) - 0.5) * 40.0;\n  float grid = (1.0 - smoothstep(0.0, 1.8, min(gl.x, gl.y))) * smoothstep(320.0, 0.0, behind) * step(0.0, behind);\n  float edge = smoothstep(16.0, 0.0, abs(behind));\n  gl_FragColor.rgb += vec3(0.25, 0.72, 1.0) * (grid * 0.8 + edge * 1.5) * uBuild.z * max(smoothstep(0.2, 0.8, texA), wall);\n}"
      )
  }
  const mesh = new THREE.Mesh(geo, pm)
  mesh.castShadow = mesh.receiveShadow = true
  mesh.matrixAutoUpdate = false
  return {
    mesh,
    grade: uGrade,
    build: uBuild,
    dispose() {
      geo.dispose()
      pm.dispose()
    },
  }
}
