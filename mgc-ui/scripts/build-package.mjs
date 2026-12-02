/*
 * Дособирает пакет @mgc/ui после `vite build -c vite.lib.config.ts`:
 *
 *   dist/fonts.css         IBM Plex Sans / Mono — только латиница и кириллица, woff2 рядом в dist/fonts/
 *   dist/styles.css        готовые стили кита (+ @import fonts.css)
 *   dist/theme.css         тема для проектов на Tailwind v4: токены + @theme + @source на компоненты кита
 *   dist/tokens.css        только CSS-переменные — для Vue/Vuetify и любого HTML
 *   dist/vuetify.js        темы Vuetify 2/3 (светлая/тёмная) и акценты модулей
 *   dist/tailwind-preset.cjs  пресет для проектов на Tailwind v3
 *   dist/figma-tokens.json токены в формате Tokens Studio (плагин Figma)
 *
 * Значения цветов не пересчитываются вручную: страница с tokens.css открывается в Chromium
 * (Playwright уже стоит для тестов), и браузер сам разворачивает var(), color-mix() и oklch → sRGB.
 * Так Vuetify, Figma и веб всегда совпадают с tokens.css.
 *
 *   node scripts/build-package.mjs
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

import { chromium } from "@playwright/test"

const ROOT = resolve(import.meta.dirname, "..")
const PKG = join(ROOT, "packages/ui")
const DIST = join(PKG, "dist")
const read = (p) => readFileSync(p, "utf-8")
const write = (name, text) => {
  writeFileSync(join(DIST, name), text)
  console.log(`  dist/${name}  ${(Buffer.byteLength(text) / 1024).toFixed(1)} КБ`)
}
// node_modules/<имя> — не через require.resolve: не все пакеты экспортируют package.json
const pkgDir = (name) => join(ROOT, "node_modules", ...name.split("/"))

if (!existsSync(join(DIST, "index.js"))) {
  console.error("Нет packages/ui/dist/index.js — сначала vite build -c vite.lib.config.ts")
  process.exit(1)
}

/* ── Версия пакета = версия кита ─────────────────────────────────────────── */
const rootPkg = JSON.parse(read(join(ROOT, "package.json")))
const uiPkg = JSON.parse(read(join(PKG, "package.json")))
uiPkg.version = rootPkg.version
writeFileSync(join(PKG, "package.json"), JSON.stringify(uiPkg, null, 2) + "\n")

/* ── Шрифты ──────────────────────────────────────────────────────────────── */
const SUBSETS = /-(latin|latin-ext|cyrillic|cyrillic-ext)-/
mkdirSync(join(DIST, "fonts"), { recursive: true })
let fonts = "/* @mgc/ui — шрифты IBM Plex (OFL 1.1). Латиница и кириллица. */\n"
for (const css of [
  join(pkgDir("@fontsource-variable/ibm-plex-sans"), "wght.css"),
  join(pkgDir("@fontsource/ibm-plex-mono"), "400.css"),
  join(pkgDir("@fontsource/ibm-plex-mono"), "500.css"),
]) {
  for (const block of read(css).match(/@font-face\s*{[^}]*}/g) ?? []) {
    const file = block.match(/url\(\.\/files\/([^)]+\.woff2)\)/)?.[1]
    if (!file || !SUBSETS.test(file)) continue
    copyFileSync(join(dirname(css), "files", file), join(DIST, "fonts", file))
    // woff — запасной формат для старых браузеров, не нужен: woff2 есть везде
    fonts += block.replace(/src:[^;]*;/, `src: url(./fonts/${file}) format("woff2");`) + "\n"
  }
}
write("fonts.css", fonts)

/* ── styles.css: шрифты подключаются отдельным файлом ───────────────────── */
const styles = read(join(DIST, "styles.css"))
if (!styles.startsWith('@import "./fonts.css"')) write("styles.css", `@import "./fonts.css";\n${styles}`)

/* ── tokens.css и theme.css ─────────────────────────────────────────────── */
const tokens = read(join(ROOT, "src/styles/tokens.css"))
const modules = read(join(ROOT, "src/styles/modules.css"))
const theme = read(join(ROOT, "src/styles/theme.css"))
const header = (what) => `/* @mgc/ui ${uiPkg.version} — ${what}. Сгенерировано scripts/build-package.mjs. */\n`

write("tokens.css", header("дизайн-токены (CSS-переменные, без Tailwind)") + tokens + "\n" + modules)

const twAnimate = read(join(pkgDir("tw-animate-css"), "dist/tw-animate.css"))
const shadcnCss = read(join(pkgDir("shadcn"), "dist/tailwind.css"))
write(
  "theme.css",
  header("тема для Tailwind v4") +
    `/*
 * Подключение (после tailwindcss):
 *   @import "tailwindcss";
 *   @import "@mgc/ui/theme.css";
 * Утилиты компонентов кита Tailwind найдёт сам — через @source ниже.
 */
@import "./fonts.css";
@source "./index.js";

/* tw-animate-css (MIT) */
${twAnimate}
/* shadcn/tailwind.css (MIT) */
${shadcnCss}
${tokens}
${modules}
${theme}`
)

/* ── Значения токенов из браузера ───────────────────────────────────────── */
const tokenNames = [...new Set([...tokens.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((m) => m[1]))]
const colorNames = tokenNames.filter((n) => !/^--(radius|spacing|tracking|font|shadow)/.test(n))
const moduleKeys = [...new Set([...modules.matchAll(/\[data-module="([a-zA-Z]+)"\]/g)].map((m) => m[1]))]
const MODULE_VARS = ["--module-mark", "--module-strong", "--module-soft", "--module-solid", "--module-solid-foreground"]

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(`<style>${tokens}\n${modules}</style><div id="probe"></div>`)
const resolved = await page.evaluate(
  ({ colorNames, tokenNames, moduleKeys, MODULE_VARS }) => {
    const probe = document.getElementById("probe")
    const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })
    const hex = (v) => v.toString(16).padStart(2, "0")
    const toHex = (cssColor) => {
      probe.style.color = ""
      probe.style.color = cssColor
      const c = getComputedStyle(probe).color
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = c
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
      return `#${hex(r)}${hex(g)}${hex(b)}${a < 255 ? hex(a) : ""}`
    }
    const scope = (cls, module) => {
      document.documentElement.className = cls
      if (module) document.documentElement.dataset.module = module
      else delete document.documentElement.dataset.module
      const cs = getComputedStyle(document.documentElement)
      const colors = {}
      for (const n of colorNames) colors[n] = toHex(`var(${n})`)
      const raw = {}
      for (const n of tokenNames) raw[n] = cs.getPropertyValue(n).trim()
      const mod = {}
      for (const n of MODULE_VARS) mod[n] = toHex(`var(${n})`)
      return { colors, raw, mod }
    }
    const light = scope("", null)
    const dark = scope("dark", null)
    const mods = {}
    for (const k of moduleKeys) mods[k] = { light: scope("", k).mod, dark: scope("dark", k).mod }
    return { light, dark, mods }
  },
  { colorNames, tokenNames, moduleKeys, MODULE_VARS }
)
await browser.close()

const strip = (n) => n.replace(/^--/, "")
const L = resolved.light.colors
const D = resolved.dark.colors

/* ── Vuetify 2/3 ────────────────────────────────────────────────────────── */
const vuetifyColors = (c) => ({
  background: c["--background"],
  "on-background": c["--foreground"],
  surface: c["--card"],
  "on-surface": c["--card-foreground"],
  "surface-variant": c["--muted"],
  "on-surface-variant": c["--muted-foreground"],
  primary: c["--primary"],
  "on-primary": c["--primary-foreground"],
  secondary: c["--secondary"],
  "on-secondary": c["--secondary-foreground"],
  accent: c["--primary"],
  brand: c["--brand"],
  "on-brand": c["--brand-foreground"],
  error: c["--destructive"],
  "on-error": c["--destructive-foreground"],
  warning: c["--warning"],
  "on-warning": c["--warning-foreground"],
  info: c["--info"],
  "on-info": c["--info-foreground"],
  success: c["--success"],
  "on-success": c["--success-foreground"],
  border: c["--border"],
  sidebar: c["--sidebar"],
  "on-sidebar": c["--sidebar-foreground"],
})
const vuetify = {
  light: { dark: false, colors: vuetifyColors(L) },
  dark: { dark: true, colors: vuetifyColors(D) },
}
write(
  "vuetify.js",
  `${header("темы Vuetify")}
/**
 * Vuetify 3:
 *   import { mgcVuetifyThemes } from "@mgc/ui/vuetify"
 *   createVuetify({ theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes } })
 * Vuetify 2:
 *   new Vuetify({ theme: { dark: false, themes: mgcVuetify2Themes } })
 * Акцент модуля: mgcModuleColors.andon.light.strong и т. д. — или подключите @mgc/ui/tokens.css
 * и используйте var(--module-strong) с атрибутом data-module на корне.
 */
export const mgcVuetifyThemes = ${JSON.stringify({ mgcLight: vuetify.light, mgcDark: vuetify.dark }, null, 2)}

const strip = (c) => Object.fromEntries(Object.entries(c).filter(([k]) => !k.startsWith("on-")))
/** Vuetify 2 не знает on-* цветов и флага dark внутри темы. */
export const mgcVuetify2Themes = { light: strip(mgcVuetifyThemes.mgcLight.colors), dark: strip(mgcVuetifyThemes.mgcDark.colors) }

/** Скругление и шрифты кита — для defaults Vuetify и глобальных стилей. */
export const mgcShape = { radius: ${JSON.stringify(resolved.light.raw["--radius"])}, fontSans: ${JSON.stringify(resolved.light.raw["--font-sans-family"])}, fontMono: ${JSON.stringify(resolved.light.raw["--font-mono-family"])} }

export const mgcModuleColors = ${JSON.stringify(
    Object.fromEntries(
      Object.entries(resolved.mods).map(([k, v]) => [
        k,
        Object.fromEntries(["light", "dark"].map((t) => [t, Object.fromEntries(Object.entries(v[t]).map(([n, c]) => [strip(n).replace("module-", ""), c]))])),
      ])
    ),
    null,
    2
  )}
`
)
write(
  "vuetify.d.ts",
  `type Colors = Record<string, string>
export declare const mgcVuetifyThemes: { mgcLight: { dark: false; colors: Colors }; mgcDark: { dark: true; colors: Colors } }
export declare const mgcVuetify2Themes: { light: Colors; dark: Colors }
export declare const mgcShape: { radius: string; fontSans: string; fontMono: string }
type ModuleRamp = { mark: string; strong: string; soft: string; solid: string; "solid-foreground": string }
export declare const mgcModuleColors: Record<${moduleKeys.map((k) => JSON.stringify(k)).join(" | ")}, { light: ModuleRamp; dark: ModuleRamp }>
`
)

/* ── Tailwind v3 ────────────────────────────────────────────────────────── */
const semantic = colorNames.filter((n) => !n.startsWith("--mgc-"))
const twColors = {}
for (const n of semantic) {
  const [base, ...rest] = strip(n).split("-")
  const tail = rest.join("-")
  if (["foreground", "soft"].includes(tail) || (base === "sidebar" && tail)) {
    twColors[base] ??= {}
    if (typeof twColors[base] === "string") twColors[base] = { DEFAULT: twColors[base] }
    twColors[base][tail] = `var(${n})`
  } else if (!tail) {
    if (twColors[base] && typeof twColors[base] === "object") twColors[base].DEFAULT = `var(${n})`
    else twColors[base] = `var(${n})`
  } else {
    twColors[strip(n)] = `var(${n})`
  }
}
twColors.module = { mark: "var(--module-mark)", strong: "var(--module-strong)", soft: "var(--module-soft)", solid: "var(--module-solid)", "solid-foreground": "var(--module-solid-foreground)" }
write(
  "tailwind-preset.cjs",
  `${header("пресет Tailwind v3")}
/**
 * tailwind.config.js:  module.exports = { presets: [require("@mgc/ui/tailwind-preset")], content: [...] }
 * И подключите переменные: import "@mgc/ui/tokens.css" (+ "@mgc/ui/fonts.css").
 * Цвета — через CSS-переменные, поэтому тёмная тема переключается классом .dark на <html>.
 * Модификаторы прозрачности (bg-primary/50) в v3 с var() не работают — используйте *-soft токены.
 */
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: ${JSON.stringify(twColors, null, 6).replace(/\n/g, "\n      ").trim()},
      borderRadius: { sm: "calc(var(--radius) - 2px)", md: "var(--radius)", lg: "calc(var(--radius) + 2px)", xl: "calc(var(--radius) + 6px)" },
      boxShadow: { "2xs": "var(--shadow-2xs)", xs: "var(--shadow-xs)", sm: "var(--shadow-sm)", DEFAULT: "var(--shadow)", md: "var(--shadow-md)", lg: "var(--shadow-lg)", xl: "var(--shadow-xl)", "2xl": "var(--shadow-2xl)" },
      fontFamily: { sans: ["var(--font-sans-family)"], mono: ["var(--font-mono-family)"] },
      letterSpacing: { normal: "var(--tracking-normal)" },
    },
  },
}
`
)
write("tailwind-preset.d.ts", `declare const preset: { darkMode: "class"; theme: { extend: Record<string, unknown> } }\nexport = preset\n`)

/* ── Figma: Tokens Studio ───────────────────────────────────────────────── */
const group = (colors, names) => {
  const out = {}
  for (const n of names) out[strip(n)] = { value: colors[n], type: "color" }
  return out
}
const brandNames = colorNames.filter((n) => n.startsWith("--mgc-"))
const figma = {
  brand: group(L, brandNames),
  core: {
    radius: { value: resolved.light.raw["--radius"].replace("rem", "") * 16 + "", type: "borderRadius" },
    "font-sans": { value: "IBM Plex Sans", type: "fontFamilies" },
    "font-mono": { value: "IBM Plex Mono", type: "fontFamilies" },
  },
  light: group(L, semantic),
  dark: group(D, semantic),
  modules: Object.fromEntries(
    Object.entries(resolved.mods).map(([k, v]) => [
      k,
      Object.fromEntries(["light", "dark"].flatMap((t) => Object.entries(v[t]).map(([n, c]) => [`${t}-${strip(n).replace("module-", "")}`, { value: c, type: "color" }]))),
    ])
  ),
  $themes: [
    { id: "mgc-light", name: "MGC · светлая", selectedTokenSets: { brand: "source", core: "enabled", light: "enabled", modules: "enabled" } },
    { id: "mgc-dark", name: "MGC · тёмная", selectedTokenSets: { brand: "source", core: "enabled", dark: "enabled", modules: "enabled" } },
  ],
  $metadata: { tokenSetOrder: ["brand", "core", "light", "dark", "modules"] },
}
write("figma-tokens.json", JSON.stringify(figma, null, 2) + "\n")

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
console.log(`@mgc/ui ${uiPkg.version}: готово → packages/ui`)
