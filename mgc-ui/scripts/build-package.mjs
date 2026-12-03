/*
 * Дособирает пакет @mgc/ui после `vite build -c vite.lib.config.ts`:
 *
 *   dist/styles.css        готовые стили кита (+ @import fonts.css)
 *   dist/theme.css         тема для проектов на Tailwind v4: тема @mgc/tokens + @source на компоненты кита
 *   dist/fonts.css, tokens.css, vuetify.js, tailwind-preset.cjs, figma-tokens.json
 *                          копии из @mgc/tokens (scripts/build-tokens.mjs): React-проекту хватает одного пакета,
 *                          и прежние импорты @mgc/ui/tokens.css и т. п. продолжают работать
 *   ai/layout.md           правила расположения для ИИ-агента (из docs/04-patterns.md)
 *
 *   node scripts/build-package.mjs
 */
import { copyFileSync, cpSync, existsSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")
const PKG = join(ROOT, "packages/ui")
const DIST = join(PKG, "dist")
const TOKENS = join(ROOT, "packages/tokens/dist")
const read = (p) => readFileSync(p, "utf-8")
const write = (name, text) => {
  writeFileSync(join(DIST, name), text)
  console.log(`  dist/${name}  ${(Buffer.byteLength(text) / 1024).toFixed(1)} КБ`)
}

for (const [file, hint] of [
  [join(DIST, "lib/index.js"), "vite build -c vite.lib.config.ts"],
  [join(TOKENS, "theme.css"), "node scripts/build-tokens.mjs"],
]) {
  if (!existsSync(file)) {
    console.error(`Нет ${file} — сначала ${hint}`)
    process.exit(1)
  }
}
// Версию задаёт Changesets в packages/ui/package.json (docs/06-contributing.md)
const uiPkg = JSON.parse(read(join(PKG, "package.json")))

/* ── Файлы токенов: из @mgc/tokens ──────────────────────────────────────── */
cpSync(join(TOKENS, "fonts"), join(DIST, "fonts"), { recursive: true })
for (const f of ["fonts.css", "tokens.css", "vuetify.js", "vuetify.d.ts", "tailwind-preset.cjs", "tailwind-preset.d.ts", "figma-tokens.json"]) {
  copyFileSync(join(TOKENS, f), join(DIST, f))
}
console.log("  dist/fonts, fonts.css, tokens.css, vuetify, tailwind-preset, figma-tokens.json ← @mgc/tokens")

/* ── styles.css: шрифты подключаются отдельным файлом ───────────────────── */
const styles = read(join(DIST, "styles.css"))
if (!styles.startsWith('@import "./fonts.css"')) write("styles.css", `@import "./fonts.css";\n${styles}`)

/* ── theme.css: тема @mgc/tokens + классы компонентов ───────────────────── */
// Тему встраиваем текстом, а не @import "@mgc/tokens/theme.css": так пакет работает и без установленного @mgc/tokens.
const tokensTheme = read(join(TOKENS, "theme.css"))
const body = tokensTheme.slice(tokensTheme.indexOf('@import "./fonts.css";'))
if (!body.startsWith("@import")) throw new Error("packages/tokens/dist/theme.css: нет @import ./fonts.css")
write(
  "theme.css",
  `/* @mgc/ui ${uiPkg.version} — тема для Tailwind v4: тема @mgc/tokens + классы компонентов. Сгенерировано scripts/build-package.mjs. */
/*
 * Подключение (после tailwindcss):
 *   @import "tailwindcss";
 *   @import "@mgc/ui/theme.css";
 * Утилиты компонентов кита Tailwind найдёт сам — через @source ниже.
 */
${body.replace('@import "./fonts.css";\n', '@import "./fonts.css";\n@source "./**/*.js";\n')}`
)

/* ── Правила расположения для ИИ-агента: из docs/04-patterns.md, один источник ── */
const patterns = read(join(ROOT, "docs/04-patterns.md"))
const section = (title) => {
  const start = patterns.indexOf(`\n## ${title}`)
  if (start < 0) throw new Error(`docs/04-patterns.md: нет раздела «${title}» — он нужен для packages/ui/ai/layout.md`)
  const end = patterns.indexOf("\n## ", start + 4)
  return patterns.slice(start + 1, end < 0 ? undefined : end).trim()
}
writeFileSync(
  join(PKG, "ai/layout.md"),
  `<!-- Сгенерировано scripts/build-package.mjs из docs/04-patterns.md. Не править руками. -->

${section("Расположение элементов (макеты)")}

${section("Версия приложения")}
`
)

/* ── README пакета ──────────────────────────────────────────────────────── */
copyFileSync(join(ROOT, "docs/08-package.md"), join(PKG, "README.md"))

/* ── Инструкция для ИИ — и в @mgc/tokens: Vue-проекты ставят его, а не @mgc/ui ── */
const TOKENS_PKG = join(ROOT, "packages/tokens")
copyFileSync(join(PKG, "AGENTS.md"), join(TOKENS_PKG, "AGENTS.md"))
cpSync(join(PKG, "ai"), join(TOKENS_PKG, "ai"), { recursive: true })
console.log("  packages/tokens: AGENTS.md, ai/ ← packages/ui")
console.log(`@mgc/ui ${uiPkg.version}: готово → packages/ui`)
