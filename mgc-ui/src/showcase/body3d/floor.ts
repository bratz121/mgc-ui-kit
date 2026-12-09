/*
 * Пол цеха «Системы кузова»: бетон с разметкой, нарисованной на холсте.
 * Холст — план сверху: левый верхний угол — дальний левый угол цеха (x −60, z −36), 1 м = scale пикселей.
 * Холст большой (по умолчанию 4080×2380 ≈ 50 МБ видеопамяти), поэтому слабым машинам — меньше пикселей на метр.
 */
import * as THREE from "three"

import { hash } from "@/showcase/plant3d/util"

import type { hallLightTexture } from "./hall-light"
import { HALL, LANE, SPOTS, ZONES } from "./layout"

export { HALL }
const W = HALL.x1 - HALL.x0
const D = HALL.z1 - HALL.z0
/** Пикселей холста на метр: полное качество, слабые машины, без видеокарты и ТВ. */
export const FLOOR_SCALE = { full: 34, weak: 24, lite: 17 }

export type FloorMaps = { diff: THREE.Texture; nor: THREE.Texture; rough: THREE.Texture }

/** Сколько раз плитка бетона (1×1 текстуры) укладывается на пол: ~3 м на плитку. */
const TILE: [number, number] = [W / 3, D / 3]

export function createFloor(s: number, maps: FloorMaps | null, hallLight: ReturnType<typeof hallLightTexture>) {
  const lite = s <= FLOOR_SCALE.lite
  const c = document.createElement("canvas")
  c.width = W * s
  c.height = D * s
  const ctx = c.getContext("2d")!
  const X = (x: number) => (x - HALL.x0) * s
  const Z = (z: number) => (z - HALL.z0) * s

  const slab = 6
  for (let z = HALL.z0; z < HALL.z1; z += slab) {
    for (let x = HALL.x0; x < HALL.x1; x += slab) {
      const tone = Math.round(69 + 3 * Math.sin(x / 13 + z / 11) + 6 * (hash(x * 13 + z * 7) - 0.5))
      ctx.fillStyle = `rgb(${tone}, ${tone + 1}, ${tone + 3})`
      ctx.fillRect(X(x), Z(z), slab * s, slab * s)
    }
  }
  // Вытертость и пятна распределены по поверхности независимо от светильников.
  for (let i = 0; i < 210; i++) {
    const x = hash(i) * c.width
    const y = hash(i + 500) * c.height
    const r = (0.65 + hash(i + 900) * 5) * s
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const dark = hash(i + 1300) > 0.5
    g.addColorStop(0, dark ? "rgba(33,34,37,0.19)" : "rgba(148,143,133,0.13)")
    g.addColorStop(0.48, dark ? "rgba(33,34,37,0.09)" : "rgba(148,143,133,0.06)")
    g.addColorStop(1, "rgba(0,0,0,0)")
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  const traceLanes = (wheel: number) => {
    ctx.beginPath()
    // У тележек два замкнутых маршрута, поэтому следы плавно огибают повороты.
    ctx.roundRect(X(-56 + wheel), Z(LANE.z[0] + wheel), (112 - 2 * wheel) * s, (LANE.z[1] - LANE.z[0] - 2 * wheel) * s, (1.1 - wheel / 2) * s)
    const [x0, x1] = LANE.loopX
    const [z0, z1] = LANE.loopZ
    ctx.roundRect(X(x0 + wheel), Z(z0 + wheel), (x1 - x0 - 2 * wheel) * s, (z1 - z0 - 2 * wheel) * s, (1.5 - wheel / 2) * s)
  }
  traceLanes(0)
  ctx.strokeStyle = "rgba(121,117,107,0.09)"
  ctx.lineWidth = 1.65 * s
  ctx.stroke()
  ctx.lineCap = "round"
  for (const wheel of [-0.4, 0.4]) {
    traceLanes(wheel)
    ctx.lineWidth = 0.36 * s
    ctx.strokeStyle = "rgba(44,42,38,0.09)"
    ctx.stroke()
    ctx.setLineDash([2.4, 1.8, 0.4, 2.7, 4.1, 0.9].map(n => n * s))
    ctx.lineDashOffset = wheel * 13 * s
    ctx.lineWidth = 0.15 * s
    ctx.strokeStyle = "rgba(36,35,32,0.17)"
    ctx.stroke()
    ctx.setLineDash([])
  }
  ctx.lineDashOffset = 0
  ctx.lineCap = "butt"

  /* Узкая прорезь и светлая кромка деформационного шва бетонной плиты. */
  for (const [offset, color] of [[0, "rgba(27,28,30,0.46)"], [.032, "rgba(149,146,136,0.11)"]] as const) {
    ctx.strokeStyle = color
    ctx.lineWidth = Math.max(.7, .021 * s)
    ctx.beginPath()
    for (let x = HALL.x0 + slab; x < HALL.x1; x += slab) {
      ctx.moveTo(X(x + offset), 0)
      ctx.lineTo(X(x + offset), c.height)
    }
    for (let z = HALL.z0 + slab; z < HALL.z1; z += slab) {
      ctx.moveTo(0, Z(z + offset))
      ctx.lineTo(c.width, Z(z + offset))
    }
    ctx.stroke()
  }
  /* мелкая крошка */
  const dots = lite ? 6000 : 26000
  for (let i = 0; i < dots; i++) {
    ctx.fillStyle = hash(i * 3.1) > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.07)"
    ctx.fillRect(hash(i * 7.3) * c.width, hash(i * 1.7 + 4) * c.height, 2, 2)
  }

  /* разметка: зоны участков, места тары, полоса AGV и пешеходная дорожка вдоль фронта */
  const line = (color: string, w: number, dash: number[] = []) => {
    ctx.strokeStyle = color
    ctx.lineWidth = w * s
    ctx.setLineDash(dash.map((d) => d * s))
  }
  const rect = (x0: number, z0: number, x1: number, z1: number, r = 0) => {
    ctx.beginPath()
    ctx.roundRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s, r * s)
    ctx.stroke()
  }
  const YEL = "#d9a51c"
  const WHT = "rgba(225,226,223,0.88)"
  for (const zn of ZONES) {
    line(zn.color === "yellow" ? YEL : WHT, zn.color === "yellow" ? 0.14 : 0.1, zn.dash ? [1.2, 0.6] : [])
    rect(zn.x0, zn.z0, zn.x1, zn.z1, 0.4)
  }
  line(WHT, 0.08)
  for (const r of Object.values(SPOTS).flat()) rect(r.x - r.w / 2 + 0.1, r.z - r.d / 2 + 0.1, r.x + r.w / 2 - 0.1, r.z + r.d / 2 - 0.1)
  // полоса AGV: жёлтые края, стрелки по ходу
  line(YEL, 0.12)
  for (const z of [LANE.z[0] - 0.8, LANE.z[1] + 0.8]) {
    ctx.beginPath()
    ctx.moveTo(X(-57), Z(z))
    ctx.lineTo(X(57), Z(z))
    ctx.stroke()
  }
  // пешеходная дорожка: белый пунктир
  line(WHT, 0.1, [0.9, 0.6])
  ctx.beginPath()
  ctx.moveTo(X(-57), Z(30.2))
  ctx.lineTo(X(57), Z(30.2))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = "rgba(236,238,240,0.75)"
  for (let x = -48; x <= 48; x += 16)
    for (const [z, dir] of [[LANE.z[0], 1], [LANE.z[1], -1]] as const) {
      ctx.beginPath()
      ctx.moveTo(X(x + dir * 1.4), Z(z))
      ctx.lineTo(X(x), Z(z - 0.7))
      ctx.lineTo(X(x), Z(z + 0.7))
      ctx.fill()
      ctx.fillRect(X(dir > 0 ? x - 1.6 : x), Z(z - 0.15), 1.6 * s, 0.3 * s)
    }

  const map = new THREE.CanvasTexture(c)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 16
  /*
   * Бетон: разметка с холста + плитка настоящего бетона (цвет — тонкой модуляцией, нормали и шероховатость — как есть)
   * + отражение цеха (Reflector рендерит отражённую камеру; здесь — размытие по шероховатости и Френель).
   */
  const material = new THREE.MeshStandardMaterial({ map, roughness: 0.79, metalness: 0.0, envMapIntensity: 0.56 })
  const uniforms = {
    tDetail: { value: maps?.diff ?? null },
    detailRepeat: { value: new THREE.Vector2(...TILE) },
    tRefl: { value: null as THREE.Texture | null },
    reflMatrix: { value: new THREE.Matrix4() },
    reflStrength: { value: 0 },
    tHallLight: { value: hallLight.texture },
    lampHeights: { value: hallLight.heights },
    invHallSize: { value: new THREE.Vector2(1 / W, -1 / D) },
  }
  if (maps) {
    for (const t of [maps.diff, maps.nor, maps.rough]) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(...TILE)
      t.anisotropy = 8
    }
    maps.diff.colorSpace = THREE.SRGBColorSpace
    maps.nor.colorSpace = maps.rough.colorSpace = THREE.NoColorSpace
    material.normalMap = maps.nor
    material.normalScale.set(0.62, 0.62)
    material.roughnessMap = maps.rough
  }
  material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms)
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
uniform mat4 reflMatrix;
varying vec4 vReflCoord;
varying vec2 vFloorUv;
varying vec3 vFloorWorld;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
vReflCoord = reflMatrix * vec4( position, 1.0 );
vFloorUv = uv;
vFloorWorld = ( modelMatrix * vec4( position, 1.0 ) ).xyz;`)
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform sampler2D tDetail;
uniform vec2 detailRepeat;
uniform sampler2D tRefl;
uniform float reflStrength;
uniform sampler2D tHallLight;
uniform vec2 lampHeights;
uniform vec2 invHallSize;
varying vec4 vReflCoord;
varying vec2 vFloorUv;
varying vec3 vFloorWorld;

vec3 sampleHallLight( vec2 uv ) {
  if ( any( lessThan( uv, vec2( 0.0 ) ) ) || any( greaterThan( uv, vec2( 1.0 ) ) ) ) return vec3( 0.0 );
  return texture2D( tHallLight, uv ).rgb;
}`
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
${maps ? "vec3 det = texture2D( tDetail, vFloorUv * detailRepeat ).rgb; diffuseColor.rgb *= mix( vec3( 1.0 ), det * 2.1, 0.45 );" : ""}`
      )
      .replace(
        "#include <opaque_fragment>",
        `float lampIrradiance = texture2D( tHallLight, vFloorUv ).r;
outgoingLight += diffuseColor.rgb * vec3( 1.0, 0.96, 0.89 ) * lampIrradiance * 0.74;

// Пересекаем отражённый луч с плоскостями подвесных и пристенных светильников.
vec3 worldNormal = normalize( mix( vec3( 0.0, 1.0, 0.0 ), transformDirectionByInverseViewMatrix( normal, viewMatrix ), 0.042 ) );
vec3 toEye = normalize( cameraPosition - vFloorWorld );
vec3 lampRay = reflect( -toEye, worldNormal );
if ( lampRay.y > 0.025 ) {
  vec2 slope = lampRay.xz * invHallSize / lampRay.y;
  float bay = sampleHallLight( vFloorUv + slope * ( lampHeights.x - vFloorWorld.y ) ).g;
  float wall = sampleHallLight( vFloorUv + slope * ( lampHeights.y - vFloorWorld.y ) ).b;
  float fresnel = 0.32 + 0.68 * pow( 1.0 - saturate( dot( worldNormal, toEye ) ), 3.0 );
  outgoingLight += vec3( 1.0, 0.92, 0.81 ) * ( bay * 0.24 + wall * 0.34 ) * fresnel
    * ( 1.0 - 0.5 * roughnessFactor ) * ( 1.0 - reflStrength );
}
if ( reflStrength > 0.0 ) {
  vec2 ruv = vReflCoord.xy / vReflCoord.w + normal.xz * 0.018;
  float spread = 0.0025 + roughnessFactor * 0.012;
  vec3 refl = texture2D( tRefl, ruv ).rgb * 0.36;
  refl += texture2D( tRefl, ruv + vec2( spread, 0.0 ) ).rgb * 0.16;
  refl += texture2D( tRefl, ruv - vec2( spread, 0.0 ) ).rgb * 0.16;
  refl += texture2D( tRefl, ruv + vec2( 0.0, spread * 2.0 ) ).rgb * 0.16;
  refl += texture2D( tRefl, ruv - vec2( 0.0, spread * 2.0 ) ).rgb * 0.16;
  float fres = 0.18 + 0.62 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 4.0 );
  outgoingLight = mix( outgoingLight, outgoingLight + refl, fres * reflStrength * ( 1.0 - roughnessFactor * 0.7 ) );
}
#include <opaque_fragment>`
      )
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set((HALL.x0 + HALL.x1) / 2, 0, (HALL.z0 + HALL.z1) / 2)
  return {
    mesh,
    /** Отражение: текстура и матрица Reflector; strength 0 — выключено. */
    reflect(tex: THREE.Texture | null, matrix: THREE.Matrix4 | null, strength: number) {
      uniforms.tRefl.value = tex
      if (matrix) uniforms.reflMatrix.value.copy(matrix)
      uniforms.reflStrength.value = tex ? strength : 0
    },
    dispose() {
      map.dispose()
      hallLight.texture.dispose()
      mesh.geometry.dispose()
      material.dispose()
    },
  }
}
