/*
 * Генерирует входы пакета: src/generated/{index,charts,icons}.ts — обёртки всех компонентов @mgc/ui-vue
 * (и графиков vccs, и значков lucide). Список берётся из самих пакетов, поэтому состав Vue 2 = состав Vue 3.
 *   node scripts/build-entry.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

import { exportsOf } from "../../../scripts/check-parity.mjs"
import { RESERVED } from "./reserved.mjs"

const ROOT = resolve(import.meta.dirname, "..")
const VUE3 = resolve(ROOT, "../ui-vue")
const OUT = join(ROOT, "src/generated")
const TYPES = join(ROOT, "types")


const isComponent = (n) => /^[A-Z][a-z0-9]*[A-Za-z0-9]*$/.test(n) && n !== n.toUpperCase()
const header = `/* Сгенерировано scripts/build-entry.mjs — не править руками. */\n`
const wrapLine = (n) => `export const ${n} = /* @__PURE__ */ wrap("${n}", Kit.${n} as never)\n${RESERVED.has(n) ? `export const Mgc${n} = ${n}\n` : ""}`

const kit = [...exportsOf(join(VUE3, "src/index.ts"))].sort()
const components = kit.filter(isComponent)
const composables = kit.filter((n) => /^use[A-Z]/.test(n))
const values = kit.filter((n) => !components.includes(n) && !composables.includes(n))

/** Имена экспортов установленной зависимости пакета Vue 3. */
async function packageExports(name) {
  const dir = join(VUE3, "node_modules", name)
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf-8"))
  const entry = pkg.exports?.["."]
  const file = (typeof entry === "string" ? entry : (entry?.import?.default ?? entry?.import ?? entry?.default)) ?? pkg.module ?? pkg.main
  return Object.keys(await import(pathToFileURL(join(dir, file)).href))
}
const charts = (await packageExports("vccs")).filter(isComponent).sort()
const icons = (await packageExports("@lucide/vue")).filter((n) => /^[A-Z].*Icon$/.test(n) && !/^Lucide/.test(n) && n !== "Icon").sort()

mkdirSync(OUT, { recursive: true })
mkdirSync(TYPES, { recursive: true })
writeFileSync(
  join(OUT, "index.ts"),
  `${header}import * as Kit from "@mgc/ui-vue"
import "./sonner.css"
import { wrap } from "../bridge"
import { composable } from "../composables"

${components.map(wrapLine).join("")}
${composables.map((n) => `export const ${n} = /* @__PURE__ */ composable("${n}", Kit.${n} as never)`).join("\n")}

export { ${values.join(", ")} } from "@mgc/ui-vue"
export { h } from "../h"
`
)
// уведомления: стили vue-sonner входят в styles.css пакета
writeFileSync(join(OUT, "sonner.css"), readFileSync(join(VUE3, "node_modules/vue-sonner/lib/index.css"), "utf-8"))
writeFileSync(join(OUT, "charts.ts"), `${header}import * as Kit from "vccs"\nimport { wrap } from "../bridge"\n\n${charts.map(wrapLine).join("")}`)
writeFileSync(join(OUT, "icons.ts"), `${header}import * as Kit from "@lucide/vue"\nimport { wrap } from "../bridge"\n\n${icons.map(wrapLine).join("")}`)

/* Типы: компоненты — Component из Vue 2, остальное — any (пропсы описаны в документации). */
const typed = (names) => names.flatMap((n) => (RESERVED.has(n) ? [n, `Mgc${n}`] : [n])).map((n) => `export declare const ${n}: Component`).join("\n")
const types = `${header}import type { Component } from "vue"\n\n`
writeFileSync(
  join(TYPES, "index.d.ts"),
  `${types}${typed(components)}\n\n${[...composables, ...values, "h"].map((n) => `export declare const ${n}: any`).join("\n")}\n`
)
writeFileSync(join(TYPES, "charts.d.ts"), `${types}${typed(charts)}\n`)
writeFileSync(join(TYPES, "icons.d.ts"), `${types}${typed(icons)}\n`)

console.log(`  ${dirname("generated/x")}: компонентов ${components.length}, функций ${composables.length}, графиков ${charts.length}, значков ${icons.length}`)
