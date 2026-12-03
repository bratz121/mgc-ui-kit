/*
 * Встраивает ресурсы платформы (плитки модулей, знак «ПК», логотипы модулей) в TS-модуль
 * с data-URI: src/components/platform/assets.ts.
 *
 *   node scripts/build-assets.mjs
 *
 * Зачем: компоненты раздаются через реестр shadcn, а реестр передаёт файлы как текст —
 * PNG так не перенести. Data-URI работают и во внутренней сети без доступа к CDN.
 * В пакете @mgc/ui картинки лежат отдельными файлами (vite.lib.config.ts → dist/assets/platform).
 * Исходники лежат в src/assets/platform/ — после их изменения перезапустите скрипт.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { extname, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

const ROOT = resolve(import.meta.dirname, "..")
const SRC = join(ROOT, "src/assets/platform")
const OUT = join(ROOT, "src/components/platform/assets.ts")

const MIME = { ".svg": "image/svg+xml", ".png": "image/png" }

/** Имя файла → идентификатор: logo-andon-dark.png → logoAndonDark */
export function ident(name) {
  const base = name.slice(0, name.length - extname(name).length)
  const [first, ...rest] = base.split(/[^A-Za-z0-9]+/)
  return first + rest.filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join("")
}

function uri(path) {
  const ext = extname(path).toLowerCase()
  const data = readFileSync(path)
  if (ext === ".svg") {
    // SVG компактнее в URL-кодировке, чем в base64
    const text = data.toString("utf-8").replace(/>\s+</g, "><").trim()
    const enc = text.replaceAll("%", "%25").replaceAll("#", "%23").replaceAll('"', "'").replaceAll("\n", " ")
    return `data:${MIME[ext]};charset=utf-8,${enc}`
  }
  return `data:${MIME[ext]};base64,${data.toString("base64")}`
}

/** Все ресурсы платформы: [идентификатор, путь к файлу]. Порядок — как в папке (по имени). */
export function platformAssets() {
  const out = []
  for (const [folder, prefix] of [
    [SRC, ""],
    [join(SRC, "logos"), "logo-"],
  ]) {
    for (const name of readdirSync(folder).sort()) {
      const path = join(folder, name)
      if (!statSync(path).isFile() || !(extname(name).toLowerCase() in MIME)) continue
      out.push([ident(prefix + name), path])
    }
  }
  return out
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const assets = platformAssets()
  const lines = [
    "// Сгенерировано scripts/build-assets.mjs — не править руками.",
    "// Плитки модулей (pc_ui_kit), знак «ПК» и логотипы модулей (promo/logos_pk.zip) как data-URI.",
    "",
    ...assets.map(([id, path]) => `export const ${id} = "${uri(path)}"`),
  ]
  writeFileSync(OUT, lines.join("\n") + "\n", "utf-8")
  console.log(`${OUT}: ${assets.length} ресурсов, ${Math.floor(statSync(OUT).size / 1024)} КБ`)
}
