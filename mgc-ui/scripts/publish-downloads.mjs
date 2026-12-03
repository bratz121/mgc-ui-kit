/*
 * Кладёт пакеты @mgc/ui, @mgc/tokens, @mgc/ui-vue, @mgc/ui-vue2 и отдельные файлы в public/download — их раздаёт витрина
 * (страница «Установка»), и пакет можно поставить по ссылке: npm i https://<сайт>/download/mgc-ui-<версия>.tgz
 * Архив также остаётся в dist-pack/. Запуск: npm run pack:lib (после сборки пакетов).
 */
import { execSync } from "node:child_process"
import { copyFileSync, cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")
const PKG = join(ROOT, "packages/ui")
const OUT = join(ROOT, "public/download")
const PACK = join(ROOT, "dist-pack")

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
mkdirSync(PACK, { recursive: true })

/** Собрать архив пакета и положить на сайт. */
function pack(dir) {
  const file = execSync(`npm pack --pack-destination "${PACK}"`, { cwd: dir, encoding: "utf-8" }).trim().split("\n").pop()
  copyFileSync(join(PACK, file), join(OUT, file))
  return { ...JSON.parse(readFileSync(join(dir, "package.json"), "utf-8")), file }
}
const packages = [PKG, join(ROOT, "packages/tokens"), join(ROOT, "packages/ui-vue"), join(ROOT, "packages/ui-vue2")].map(pack)
for (const f of ["tokens.css", "vuetify.js", "tailwind-preset.cjs", "figma-tokens.json"]) copyFileSync(join(PKG, "dist", f), join(OUT, f))
copyFileSync(join(ROOT, "public/r/mgc.json"), join(OUT, "mgc.json"))

// Инструкция для ИИ-агента: те же файлы, что в пакете, и те же относительные пути
copyFileSync(join(PKG, "AGENTS.md"), join(OUT, "AGENTS.md"))
cpSync(join(PKG, "ai"), join(OUT, "ai"), { recursive: true })

// Последние версии — агент узнаёт отсюда точные адреса архивов (packages). version/file/url сверху — это @mgc/ui:
// так их читают инструкции, которые были в пакете до 0.10.0. Адреса «latest.tgz» нет намеренно:
// содержимое по нему менялось бы, и lock-файлы проектов перестали бы сходиться по контрольной сумме.
const SITE = "https://bratz121.github.io/mgc-ui-kit/download/"
const info = ({ version, file }) => ({ version, file, url: SITE + file })
const latest = { ...info(packages[0]), packages: Object.fromEntries(packages.map((p) => [p.name, info(p)])) }
writeFileSync(join(OUT, "latest.json"), JSON.stringify(latest, null, 2) + "\n")

console.log("public/download:", readdirSync(OUT).join(", "))
