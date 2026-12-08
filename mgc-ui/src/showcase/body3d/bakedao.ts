/*
 * Затенение в углах и у оснований, посчитанное один раз при загрузке (вместо экранного AO на слабых машинах).
 *
 * Как считается: неподвижный цех рисуется сверху ортокамерой в карту высот (до CAP метров; что выше — срезано,
 * а «внутренность» срезанного тела — задние грани — считается высотой CAP). На процессоре карта размывается
 * в двух радиусах и кладётся в текстуру. В шейдере точка темнеет, если она ниже средней высоты вокруг:
 * пол у станка, низ стоек, щели между шкафами. Цена в кадре — одна выборка текстуры на пиксель, без проходов.
 * Работает и с инстансами, и с движущимися деталями: им достаётся затенение от неподвижного окружения.
 */
import * as THREE from "three"

import { HALL } from "./floor"

/** Высота среза: выше — фермы и лампы, они не должны затенять пол. */
const CAP = 5
/** Пикселей на метр в карте высот. */
const RES = 4
/** Радиусы размытия, м: ближний — щели и основания, дальний — общий полумрак между станками. */
const NEAR_R = 0.8
const FAR_R = 2.6

export type BakedAo = ReturnType<typeof createBakedAo>

export function createBakedAo() {
  const uniforms = {
    tBakedAo: { value: null as THREE.Texture | null },
    // строка 0 карты — низ кадра, то есть передняя стена (z1): v растёт к дальней стене
    bakedAoOrigin: { value: new THREE.Vector2(HALL.x0, HALL.z1) },
    bakedAoSize: { value: new THREE.Vector2(HALL.x1 - HALL.x0, HALL.z0 - HALL.z1) },
    bakedAoStrength: { value: 0 },
  }

  /** Вставка в шейдер MeshStandardMaterial (onBeforeCompile). */
  function patch(sh: THREE.WebGLProgramParametersWithUniforms) {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vBakedAoW;`)
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>
vec4 bakedAoP = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
bakedAoP = batchingMatrix * bakedAoP;
#endif
#ifdef USE_INSTANCING
bakedAoP = instanceMatrix * bakedAoP;
#endif
vBakedAoW = ( modelMatrix * bakedAoP ).xyz;`
      )
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform sampler2D tBakedAo;
uniform vec2 bakedAoOrigin;
uniform vec2 bakedAoSize;
uniform float bakedAoStrength;
varying vec3 vBakedAoW;`
      )
      .replace(
        "#include <aomap_fragment>",
        `#include <aomap_fragment>
if ( bakedAoStrength > 0.0 ) {
  vec2 h = texture2D( tBakedAo, ( vBakedAoW.xz - bakedAoOrigin ) / bakedAoSize ).rg * ${CAP.toFixed(1)};
  float y = max( vBakedAoW.y, 0.0 );
  float occ = 0.5 * saturate( ( h.r - y ) / 1.1 ) + 0.38 * saturate( ( h.g - y ) / 2.6 );
  float bakedOcc = 1.0 - bakedAoStrength * occ;
  reflectedLight.indirectDiffuse *= bakedOcc;
  reflectedLight.indirectSpecular *= bakedOcc;
  reflectedLight.directDiffuse *= mix( 1.0, bakedOcc, 0.55 );
}`
      )
  }

  /** Подключить к материалу (у всех один ключ программы — шейдеры не множатся). */
  function attach(m: THREE.Material) {
    if (!(m as THREE.MeshStandardMaterial).isMeshStandardMaterial || m.transparent) return
    m.onBeforeCompile = patch
    m.customProgramCacheKey = () => "bakedAo"
  }

  /** Карта высот сверху по объектам на слое layer. Вызывать после sync() инстансов. */
  function bake(renderer: THREE.WebGLRenderer, scene: THREE.Scene, layer: number) {
    const W = Math.round((HALL.x1 - HALL.x0) * RES)
    const D = Math.round((HALL.z1 - HALL.z0) * RES)
    const target = new THREE.WebGLRenderTarget(W, D, { depthBuffer: true })
    // камера на высоте среза, смотрит вниз; верх кадра — дальняя стена (z0)
    const cam = new THREE.OrthographicCamera(HALL.x0, HALL.x1, -HALL.z0, -HALL.z1, 0, CAP + 1)
    cam.position.set(0, CAP, 0)
    cam.up.set(0, 0, -1)
    cam.lookAt(0, 0, 0)
    cam.layers.set(layer)
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      vertexShader: `varying float vY;
void main() {
  vec4 p = vec4( position, 1.0 );
  #ifdef USE_INSTANCING
  p = instanceMatrix * p;
  #endif
  vec4 w = modelMatrix * p;
  vY = w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
      fragmentShader: `varying float vY;
void main() {
  // задняя грань видна только внутри срезанного тела — там «высота среза»
  float h = gl_FrontFacing ? clamp( vY / ${CAP.toFixed(1)}, 0.0, 1.0 ) : 1.0;
  gl_FragColor = vec4( h, 0.0, 0.0, 1.0 );
}`,
    })
    const was = {
      bg: scene.background,
      fog: scene.fog,
      override: scene.overrideMaterial,
      shadows: renderer.shadowMap.needsUpdate,
      autoShadows: renderer.shadowMap.autoUpdate,
      clear: renderer.getClearColor(new THREE.Color()),
      alpha: renderer.getClearAlpha(),
    }
    scene.background = null
    scene.fog = null
    scene.overrideMaterial = mat
    // карта теней не должна пересчитаться с этой камерой
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.needsUpdate = false
    renderer.setClearColor(0x000000, 1)
    renderer.setRenderTarget(target)
    renderer.clear()
    renderer.render(scene, cam)
    renderer.setRenderTarget(null)
    const px = new Uint8Array(W * D * 4)
    renderer.readRenderTargetPixels(target, 0, 0, W, D, px)
    scene.background = was.bg
    scene.fog = was.fog
    scene.overrideMaterial = was.override
    renderer.shadowMap.autoUpdate = was.autoShadows
    renderer.shadowMap.needsUpdate = was.shadows
    renderer.setClearColor(was.clear, was.alpha)
    target.dispose()
    mat.dispose()

    const h = new Float32Array(W * D)
    for (let i = 0; i < W * D; i++) h[i] = px[i * 4] / 255
    const near = blur(h, W, D, Math.round(NEAR_R * RES))
    const far = blur(h, W, D, Math.round(FAR_R * RES))
    const data = new Uint8Array(W * D * 4)
    for (let i = 0; i < W * D; i++) {
      // в точке ниже окружения — затенение; своя высота точки учитывается в шейдере по y
      data[i * 4] = Math.round(near[i] * 255)
      data[i * 4 + 1] = Math.round(far[i] * 255)
      data[i * 4 + 3] = 255
    }
    const tex = new THREE.DataTexture(data, W, D, THREE.RGBAFormat)
    tex.magFilter = THREE.LinearFilter
    tex.minFilter = THREE.LinearFilter
    tex.needsUpdate = true
    uniforms.tBakedAo.value?.dispose()
    uniforms.tBakedAo.value = tex
  }

  return {
    attach,
    patch,
    bake,
    /** 0 — выключено (работает экранный AO), 1 — полная сила. */
    strength(v: number) {
      uniforms.bakedAoStrength.value = v
    },
    dispose() {
      uniforms.tBakedAo.value?.dispose()
    },
  }
}

/** Разделимое прямоугольное размытие дважды (≈ гаусс) по карте w×d. */
function blur(src: Float32Array, w: number, d: number, r: number) {
  let a = src
  for (let pass = 0; pass < 2; pass++) {
    a = boxLine(a, w, d, r, 1, w) // по x
    a = boxLine(a, w, d, r, w, 1) // по z
  }
  return a
}

function boxLine(src: Float32Array, w: number, d: number, r: number, stride: number, lineStride: number) {
  const out = new Float32Array(src.length)
  const len = stride === 1 ? w : d
  const lines = stride === 1 ? d : w
  const n = 2 * r + 1
  for (let l = 0; l < lines; l++) {
    const o = l * lineStride
    let sum = 0
    for (let k = -r; k <= r; k++) sum += src[o + Math.min(len - 1, Math.max(0, k)) * stride]
    for (let i = 0; i < len; i++) {
      out[o + i * stride] = sum / n
      sum += src[o + Math.min(len - 1, i + r + 1) * stride] - src[o + Math.max(0, i - r) * stride]
    }
  }
  return out
}
