/*
 * Дособирает пакет @mgc/ui-vue после vite build -c vite.lib.config.ts:
 *
 *   dist/index.d.ts  точка входа типов; типы данных модулей (modules.ts, assets.ts из src/ кита)
 *                    генерируются tsc рядом, в dist/types/src/components/platform.
 *   dist/theme.css   для проектов на Tailwind v4: подключает @mgc/tokens/theme.css (токены, тема) и
 *                    говорит Tailwind собрать классы Vue-компонентов (@source "./index.js").
 *   dist/styles.css  готовые стили для проектов без Tailwind (Vuetify и т. п.).
 *
 *   dist/isolated.js, dist/isolated.css  то же, но классы с приставкой mgc: — для проектов с Vuetify
 *                    и другими стилями (scripts/isolate.mjs).
 *
 * Значения токенов здесь не задаются: styles.css собирается из @mgc/tokens/theme.css установленной версии.
 * Шрифты не копируются — styles.css подключает @mgc/tokens/fonts.css.
 *
 *   node scripts/postbuild.mjs
 */
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { createRequire } from "node:module"

import { isolate } from "./isolate.mjs"

const ROOT = resolve(import.meta.dirname, "..")
const DIST = join(ROOT, "dist")
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf-8"))
const require = createRequire(import.meta.url)

if (!existsSync(join(DIST, "index.js"))) {
  console.error("Нет dist/index.js — сначала vite build -c vite.lib.config.ts")
  process.exit(1)
}

const mgcTheme = join(ROOT, "node_modules/@mgc/tokens/dist/theme.css")
if (!existsSync(mgcTheme)) {
  console.error("Нет @mgc/tokens/dist/theme.css — соберите токены: npm run build:tokens в mgc-ui/")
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
    join(KIT, "src/components/brand/logo-data.ts"),
    join(KIT, "src/components/mgc/nice-ticks.ts"),
    join(KIT, "src/components/mgc/time-scale.ts"),
    join(KIT, "src/components/mgc/logic.ts"),
    join(KIT, "src/components/mgc/qr-encode.ts"),
    join(KIT, "src/components/mgc/data-text.ts"),
    join(KIT, "src/components/mgc/table-core.ts"),
    join(KIT, "src/components/mgc/form-core.ts"),
    // общие рецепты классов (src/recipes): Vue берёт их через @kit
    ...readdirSync(join(KIT, "src/recipes")).filter((f) => f.endsWith(".ts")).map((f) => join(KIT, "src/recipes", f)),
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

// Битая ссылка в типах = пакет не собирается в TypeScript-проекте, а vite при этом не падает
const broken = readdirSync(join(DIST, "types"), { recursive: true, encoding: "utf-8" })
  .filter((f) => f.endsWith(".d.ts"))
  .flatMap((f) => {
    const file = join(DIST, "types", f)
    return [...readFileSync(file, "utf-8").matchAll(/(?:from|import\()\s*["']((?:\.{1,2}|@|@kit)\/[^"']+)["']/g)]
      .map((m) => m[1])
      .filter((to) => !to.startsWith(".") || ![`${to}.d.ts`, `${to}/index.d.ts`, to].some((t) => existsSync(resolve(dirname(file), t))))
      .map((to) => `${f} → ${to}`)
  })
if (broken.length) {
  console.error(["Битые ссылки в типах:", ...broken].join("\n  "))
  process.exit(1)
}

/* ── theme.css: для Tailwind v4 ─────────────────────────────────────────── */
writeFileSync(
  join(DIST, "theme.css"),
  header("тема для Tailwind v4") +
    `/*
 * Подключение (после tailwindcss):
 *   @import "tailwindcss";
 *   @import "@mgc/ui-vue/theme.css";
 * Токены, акценты модулей и шрифты — из @mgc/tokens (peer-зависимость).
 */
@import "@mgc/tokens/theme.css";
@source "./index.js";
`
)
console.log("  dist/theme.css")

/* ── styles.css: готовые стили ──────────────────────────────────────────── */
// Берём тему @mgc/tokens без шрифтов, классы ищем только в нашем бандле.
const theme = readFileSync(mgcTheme, "utf-8")
  .replace(/^@import "\.\/fonts\.css";\s*$/m, "")
const tmp = mkdtempSync(join(ROOT, ".tmp-css-")) // внутри пакета — чтобы нашлись tailwindcss и @mgc/tokens
const source = `@source "${join(DIST, "index.js").replaceAll("\\", "/")}";`
function tailwind(name, input, ...flags) {
  writeFileSync(join(tmp, `${name}.css`), input)
  const cli = join(ROOT, "node_modules/@tailwindcss/cli/dist/index.mjs")
  execFileSync(process.execPath, [cli, "-i", join(tmp, `${name}.css`), "-o", join(tmp, `${name}.out.css`), ...flags], { cwd: ROOT, stdio: "inherit" })
  return readFileSync(join(tmp, `${name}.out.css`), "utf-8")
}
const size = (text) => `${(Buffer.byteLength(text) / 1024).toFixed(1)} КБ`
try {
  writeFileSync(join(tmp, "mgc-theme.css"), theme)
  const out = tailwind("styles", `@import "tailwindcss" source(none);\n${source}\n@import "./mgc-theme.css";\n`, "--minify")
  writeFileSync(join(DIST, "styles.css"), header("готовые стили (Tailwind не нужен)") + `@import "@mgc/tokens/fonts.css";\n` + out)
  console.log(`  dist/styles.css  ${size(out)}`)

  /* ── isolated.js + isolated.css: рядом с Vuetify и другими стилями ─────── */
  // без сброса Tailwind; утилиты внутри :root — сильнее правил вида «.v-application a»
  const raw = tailwind(
    "isolated",
    `@import "tailwindcss/theme.css";\n@import "./mgc-theme.css";\n${source}\n:root {\n  @tailwind utilities source(none);\n}\n`
  )
  const isolated = isolate(DIST, raw)
  writeFileSync(join(DIST, "isolated.css"), header("стили изолированной сборки (рядом с Vuetify)") + `@import "@mgc/tokens/fonts.css";\n` + isolated.css)
  writeFileSync(join(DIST, "isolated.d.ts"), `export * from "./index"\n`)
  console.log(`  dist/isolated.js + isolated.css  ${size(isolated.css)}, классов: ${isolated.names.size}, строк с классами: ${isolated.renamed}`)
  if (process.argv.includes("--verbose")) console.log("  не тронуты (слова вне class/cn/cva):", isolated.skipped.join(" | "), "\n  одиночные, переименованы:", isolated.loose.join(" | "))
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
