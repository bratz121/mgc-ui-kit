/*
 * Дособирает пакет: dist/styles.css (изолированные стили кита + уведомления) и типы.
 *   node scripts/postbuild.mjs
 */
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { gzipSync } from "node:zlib"

const ROOT = resolve(import.meta.dirname, "..")
const DIST = join(ROOT, "dist")
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf-8"))

const kitCss = readFileSync(join(ROOT, "../ui-vue/dist/isolated.css"), "utf-8").replace(/^\/\*[\s\S]*?\*\/\n/, "")
const sonner = readFileSync(join(DIST, "sonner.css"), "utf-8")
writeFileSync(join(DIST, "styles.css"), `/* @mgc/ui-vue2 ${pkg.version} — стили кита. Не трогают стили проекта. Сгенерировано scripts/postbuild.mjs. */\n${kitCss}\n${sonner}`)
rmSync(join(DIST, "sonner.css"))
for (const f of readdirSync(join(ROOT, "types"))) copyFileSync(join(ROOT, "types", f), join(DIST, f))

// Снаружи должен остаться только vue проекта: иначе webpack возьмёт Vue 2 вместо Vue 3
const imports = new Set()
const files = readdirSync(DIST, { recursive: true, encoding: "utf-8" })
for (const f of files.filter((x) => x.endsWith(".js"))) {
  for (const m of readFileSync(join(DIST, f), "utf-8").matchAll(/^(?:import|export)\b[^;"']*?from\s*["']([^"']+)["']/gm)) if (!m[1].startsWith(".")) imports.add(m[1])
}
if ([...imports].join() !== "vue") {
  console.error(`Лишние внешние импорты: ${[...imports].join(", ")}`)
  process.exit(1)
}
if (files.some((f) => f.includes("node_modules"))) {
  console.error("В dist есть папка node_modules — npm не положит её в архив")
  process.exit(1)
}
const missing = Object.values(pkg.exports).flatMap((e) => (typeof e === "string" ? [e] : Object.values(e))).filter((f) => !existsSync(join(ROOT, f)))
if (missing.length) {
  console.error(`Нет файлов из exports: ${missing.join(", ")}`)
  process.exit(1)
}
console.log(`  dist: ${files.filter((f) => f.endsWith(".js")).length} файлов JS`)
for (const f of readdirSync(DIST).filter((x) => /\.(js|css)$/.test(x))) {
  const text = readFileSync(join(DIST, f))
  console.log(`  dist/${f}  ${(text.length / 1024).toFixed(0)} КБ (gzip ${(gzipSync(text).length / 1024).toFixed(0)} КБ)`)
}
