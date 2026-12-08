/*
 * Пол цеха «Системы кузова»: глянцевый бетон с разметкой, нарисованный на холсте.
 * Холст — план сверху: левый верхний угол — дальний левый угол цеха (x −60, z −36), 1 м = S пикселей.
 */
import * as THREE from "three"

import { hash } from "@/showcase/plant3d/util"

export const HALL = { x0: -60, x1: 60, z0: -36, z1: 34, h: 11 }
const W = HALL.x1 - HALL.x0
const D = HALL.z1 - HALL.z0
const S = 34

export function createFloor(lite: boolean) {
  const s = lite ? S / 2 : S
  const c = document.createElement("canvas")
  c.width = W * s
  c.height = D * s
  const ctx = c.getContext("2d")!
  const X = (x: number) => (x - HALL.x0) * s
  const Z = (z: number) => (z - HALL.z0) * s

  /* бетон: ровный тон, пятна, следы колёс, швы */
  ctx.fillStyle = "#4e5257"
  ctx.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < 260; i++) {
    const x = hash(i) * c.width
    const y = hash(i + 500) * c.height
    const r = (2 + hash(i + 900) * 9) * s
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const dark = hash(i + 1300) > 0.5
    g.addColorStop(0, dark ? "rgba(30,32,36,0.10)" : "rgba(160,165,172,0.08)")
    g.addColorStop(1, "rgba(0,0,0,0)")
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  /* блики светильников вдоль дальней стены и по залу — пол глянцевый */
  for (let x = -54; x <= 54; x += 12)
    for (const z of [-30, -12, 6, 22]) {
      const r = 7 * s
      const g = ctx.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), r)
      g.addColorStop(0, "rgba(205,210,218,0.20)")
      g.addColorStop(1, "rgba(205,210,218,0)")
      ctx.fillStyle = g
      ctx.fillRect(X(x) - r, Z(z) - r, r * 2, r * 2)
    }
  /* следы шин по проездам */
  ctx.strokeStyle = "rgba(25,27,30,0.10)"
  ctx.lineWidth = 0.25 * s
  for (const off of [-0.6, 0.6]) {
    ctx.beginPath()
    ctx.moveTo(X(-50), Z(24 + off))
    ctx.lineTo(X(50), Z(24 + off))
    ctx.moveTo(X(-23 + off), Z(-33))
    ctx.lineTo(X(-23 + off), Z(24))
    ctx.moveTo(X(35 + off), Z(-33))
    ctx.lineTo(X(35 + off), Z(24))
    ctx.stroke()
  }
  /* деформационные швы плит 6×6 м */
  ctx.strokeStyle = "rgba(30,32,35,0.35)"
  ctx.lineWidth = 1
  for (let x = HALL.x0; x <= HALL.x1; x += 6) {
    ctx.beginPath()
    ctx.moveTo(X(x), 0)
    ctx.lineTo(X(x), c.height)
    ctx.stroke()
  }
  for (let z = HALL.z0; z <= HALL.z1; z += 6) {
    ctx.beginPath()
    ctx.moveTo(0, Z(z))
    ctx.lineTo(c.width, Z(z))
    ctx.stroke()
  }
  /* мелкая крошка */
  const dots = lite ? 6000 : 26000
  for (let i = 0; i < dots; i++) {
    ctx.fillStyle = hash(i * 3.1) > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.07)"
    ctx.fillRect(hash(i * 7.3) * c.width, hash(i * 1.7 + 4) * c.height, 2, 2)
  }

  /* разметка */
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
  const seg = (pts: [number, number][]) => {
    ctx.beginPath()
    pts.forEach(([x, z], i) => (i ? ctx.lineTo(X(x), Z(z)) : ctx.moveTo(X(x), Z(z))))
    ctx.stroke()
  }
  const YEL = "#e8b10e"
  const WHT = "rgba(236,238,240,0.92)"

  // пешеходные дорожки вдоль стен
  line(YEL, 0.14)
  seg([[-56, 32], [-56, -33.5], [56, -33.5], [56, 32]])
  // линия 1 — жёлтая зона вокруг
  line(YEL, 0.12)
  rect(-51, -27.5, -26, 21, 0.6)
  line(WHT, 0.08)
  rect(-46.2, -21, -42.6, 13.6)
  rect(-33.4, -21, -29.8, 13.6)
  // линия 2 — белые места под тару слева и справа
  line(WHT, 0.1)
  rect(-20, -24, 9, 23.5, 0.4)
  for (let z = -19; z <= 12; z += 3.1) {
    rect(-17.6, z, -15.6, z + 2.3)
    rect(-15.1, z, -13.1, z + 2.3)
    rect(2.4, z, 4.6, z + 2.3)
    rect(5.0, z, 7.2, z + 2.3)
  }
  // линия 3 — тонкая белая рамка
  line(WHT, 0.08)
  rect(13.5, -24.5, 31.5, 21.5, 0.3)
  line(WHT, 0.07, [0.6, 0.4])
  rect(14.6, -21.5, 17.6, 16)
  // ячейки — белая пунктирная рамка и жёлтая «стоп-линия»
  line(WHT, 0.1, [1, 0.6])
  rect(38.5, -27, 58, 15, 1.2)
  line(YEL, 0.25, [0.8, 0.5])
  seg([[43, 11], [54, 11]])
  // стоянка AGV у фронта
  line(YEL, 0.1)
  rect(-11.5, 17.5, -3, 23)
  ctx.setLineDash([])
  // стрелки направления движения в проезде
  ctx.fillStyle = "rgba(236,238,240,0.75)"
  for (let x = -40; x <= 30; x += 14) {
    ctx.beginPath()
    ctx.moveTo(X(x + 1.4), Z(26.3))
    ctx.lineTo(X(x), Z(25.6))
    ctx.lineTo(X(x), Z(27))
    ctx.fill()
    ctx.fillRect(X(x - 1.6), Z(26.15), 1.6 * s, 0.3 * s)
  }

  const map = new THREE.CanvasTexture(c)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 16
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(W, D),
    new THREE.MeshStandardMaterial({ map, roughness: 0.32, metalness: 0.05, envMapIntensity: 0.9 })
  )
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set((HALL.x0 + HALL.x1) / 2, 0, (HALL.z0 + HALL.z1) / 2)
  mesh.receiveShadow = true
  return {
    mesh,
    dispose() {
      map.dispose()
      mesh.geometry.dispose()
      mesh.material.dispose()
    },
  }
}
