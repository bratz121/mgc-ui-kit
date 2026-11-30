/*
 * Кладёт пакет @mgc/ui и его отдельные файлы в public/download — их раздаёт витрина
 * (страница «Установка»), и пакет можно поставить по ссылке: npm i https://<сайт>/download/mgc-ui-<версия>.tgz
 * Архив также остаётся в dist-pack/. Запуск: npm run pack:lib (после build:lib).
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

const tgz = execSync(`npm pack --pack-destination "${PACK}"`, { cwd: PKG, encoding: "utf-8" }).trim().split("\n").pop()
copyFileSync(join(PACK, tgz), join(OUT, tgz))
for (const f of ["tokens.css", "vuetify.js", "tailwind-preset.cjs", "figma-tokens.json"]) copyFileSync(join(PKG, "dist", f), join(OUT, f))
copyFileSync(join(ROOT, "public/r/mgc.json"), join(OUT, "mgc.json"))

// Инструкция для ИИ-агента: те же файлы, что в пакете, и те же относительные пути
copyFileSync(join(PKG, "AGENTS.md"), join(OUT, "AGENTS.md"))
cpSync(join(PKG, "ai"), join(OUT, "ai"), { recursive: true })

// Последняя версия — агент узнаёт отсюда точный адрес архива. Адреса «latest.tgz» нет намеренно:
// содержимое по нему менялось бы, и lock-файлы проектов перестали бы сходиться по контрольной сумме.
const SITE = "https://bratz121.github.io/mgc-ui-kit/download/"
const { version } = JSON.parse(readFileSync(join(PKG, "package.json"), "utf-8"))
writeFileSync(join(OUT, "latest.json"), JSON.stringify({ version, file: tgz, url: SITE + tgz }, null, 2) + "\n")

console.log("public/download:", readdirSync(OUT).join(", "))
