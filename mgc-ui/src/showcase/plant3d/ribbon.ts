/*
 * Лента вдоль ломаной по плану цеха — поток продукции (status.ts), маршрут мастера (story.ts).
 * Две вершины на точку; uv.x — пройденный путь × uvScale (под бегущие стрелки и «прорисовку» по длине), uv.y — поперёк 0…1.
 */
import * as THREE from "three"

/** paths — в пикселях плана (центр 960×540 — ноль сцены). */
export function ribbon(paths: [number, number][][], { width, y, uvScale = 1 }: { width: number; y: number; uvScale?: number }) {
  const pos: number[] = []
  const uvs: number[] = []
  const idx: number[] = []
  for (const path of paths) {
    let len = 0
    const start = pos.length / 3
    path.forEach(([x, py], i) => {
      const [ax, ay] = path[Math.max(0, i - 1)]
      const [bx, by] = path[Math.min(path.length - 1, i + 1)]
      const l = Math.hypot(bx - ax, by - ay) || 1
      const nx = (-(by - ay) / l) * (width / 2)
      const ny = ((bx - ax) / l) * (width / 2)
      if (i) len += Math.hypot(x - path[i - 1][0], py - path[i - 1][1])
      pos.push(x - 960 + nx, y, py - 540 + ny, x - 960 - nx, y, py - 540 - ny)
      uvs.push(len * uvScale, 1, len * uvScale, 0)
      if (i) {
        const k = start + (i - 1) * 2
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      }
    })
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2))
  g.setIndex(idx)
  return g
}
