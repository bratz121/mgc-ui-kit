/*
 * Дособирает пакет @mgc/ui-vue после vite build -c vite.lib.config.ts:
 *
 *   dist/index.d.ts  точка входа типов; типы данных модулей (modules.ts, assets.ts из src/ кита)
 *                    генерируются tsc рядом, в dist/types/src/components/platform.
 *   dist/theme.css   для проектов на Tailwind v4: подключает @mgc/ui/theme.css (токены, тема) и
 *                    говорит Tailwind собрать классы Vue-компонентов (@source "./index.js").
 *   dist/styles.css  готовые стили для проектов без Tailwind (Vuetify и т. п.).
 *
 * Значения токенов здесь не задаются: styles.css собирается из @mgc/ui/theme.css установленной версии.
 * Шрифты не копируются — styles.css подключает @mgc/ui/fonts.css.
 *
 *   node scripts/postbuild.mjs
 */
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { createRequire } from "node:module"

const ROOT = resolve(import.meta.dirname, "..")
const DIST = join(ROOT, "dist")
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf-8"))
const require = createRequire(import.meta.url)

if (!existsSync(join(DIST, "index.js"))) {
  console.error("Нет dist/index.js — сначала vite build -c vite.lib.config.ts")
  process.exit(1)
}

const mgcTheme = join(ROOT, "node_modules/@mgc/ui/dist/theme.css")
if (!existsSync(mgcTheme)) {
  console.error("Нет @mgc/ui/dist/theme.css — соберите @mgc/ui: npm run build:lib в mgc-ui/")
  process.exit(1)
}
const header = (what) => `/* @mgc/ui-vue ${pkg.version} — ${what}. Сгенерировано scripts/postbuild.mjs. */\n`

/* ── Типы ───────────────────────────────────────────────────────────────── */
const KIT = resolve(ROOT, "../..")
execFileSync(
  process.execPath,
  [
    require.resolve("typescript/bin/tsc"),
    join(KIT, "src/components/platform/modules.ts"),
    "--ignoreConfig",
    "--declaration",
    "--emitDeclarationOnly",
    "--skipLibCheck",
    "--target", "es2023",
    "--module", "esnext",
    "--moduleResolution", "bundler",
    "--rootDir", KIT,
    "--outDir", join(DIST, "types"),
  ],
  { cwd: ROOT, stdio: "inherit" }
)
writeFileSync(join(DIST, "index.d.ts"), `export * from "./types/packages/ui-vue/src/index"\n`)
console.log("  dist/index.d.ts")

/* ── theme.css: для Tailwind v4 ─────────────────────────────────────────── */
writeFileSync(
  join(DIST, "theme.css"),
  header("тема для Tailwind v4") +
    `/*
 * Подключение (после tailwindcss):
 *   @import "tailwindcss";
 *   @import "@mgc/ui-vue/theme.css";
 * Токены, акценты модулей и шрифты — из @mgc/ui (peer-зависимость).
 */
@import "@mgc/ui/theme.css";
/* React-компоненты @mgc/ui во Vue не нужны — их классы не собираем (node_modules/@mgc/ui/dist/index.js) */
@source not "../../ui/dist/index.js";
@source "./index.js";
`
)
console.log("  dist/theme.css")

/* ── styles.css: готовые стили ──────────────────────────────────────────── */
// Берём тему @mgc/ui без шрифтов и без @source на React-компоненты, классы ищем только в нашем бандле.
const theme = readFileSync(mgcTheme, "utf-8")
  .replace(/^@import "\.\/fonts\.css";\s*$/m, "")
  .replace(/^@source "\.\/index\.js";\s*$/m, "")
const tmp = mkdtempSync(join(ROOT, ".tmp-css-")) // внутри пакета — чтобы нашлись tailwindcss и @mgc/ui
try {
  writeFileSync(join(tmp, "mgc-theme.css"), theme)
  writeFileSync(
    join(tmp, "input.css"),
    `@import "tailwindcss" source(none);\n@source "${join(DIST, "index.js").replaceAll("\\", "/")}";\n@import "./mgc-theme.css";\n`
  )
  const cli = join(ROOT, "node_modules/@tailwindcss/cli/dist/index.mjs")
  execFileSync(process.execPath, [cli, "-i", join(tmp, "input.css"), "-o", join(tmp, "out.css"), "--minify"], { cwd: ROOT, stdio: "inherit" })
  const out = readFileSync(join(tmp, "out.css"), "utf-8")
  writeFileSync(join(DIST, "styles.css"), header("готовые стили (Tailwind не нужен)") + `@import "@mgc/ui/fonts.css";\n` + out)
  console.log(`  dist/styles.css  ${(Buffer.byteLength(out) / 1024).toFixed(1)} КБ`)
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
