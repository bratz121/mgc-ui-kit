/*
 * План цеха (src/showcase/body3d/layout.ts) → layout.json для Blender: генератор строит неподвижный цех
 * по тем же координатам, что и живая сцена (роботы, люди, AGV). Запуск: node blender/body-shop/export-layout.mjs
 */
import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const L = await import("../../src/showcase/body3d/layout.ts")
const out = fileURLToPath(new URL("./layout.json", import.meta.url))
const { HALL, LINES, CELLS, SPOTS, ZONES, LANE } = L
writeFileSync(out, JSON.stringify({ HALL, LINES, CELLS, SPOTS, ZONES, LANE }, null, 1))
console.log("layout.json:", LINES.length, "линии,", Object.values(SPOTS).flat().length, "мест тары")
