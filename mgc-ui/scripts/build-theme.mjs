/*
 * Сборка темы MGC в формате tweakcn / shadcn registry из src/styles/tokens.css.
 *
 *   node scripts/build-theme.mjs
 *
 * Результат:
 *   public/r/mgc.json         — registry:style для `npx shadcn add https://<сайт>/r/mgc.json`
 *   public/r/mgc-tweakcn.css  — CSS для tweakcn → Import (редактор https://tweakcn.com/editor/theme)
 *
 * Источник правды — tokens.css; эти файлы руками не правим.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")
const src = readFileSync(join(ROOT, "src/styles/tokens.css"), "utf-8").replace(/\/\*[\s\S]*?\*\//g, "")

/** Переменные первого блока с этим селектором: { имя без --: значение } */
function block(sel) {
  const i = src.indexOf(`${sel} {`)
  if (i < 0) throw new Error(`tokens.css: нет блока ${sel}`)
  const j = src.indexOf("\n}", i)
  return Object.fromEntries([...src.slice(i, j).matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
}

const root = block(":root")
const dark = block(".dark")

/** Разворачивает var(--x) по env, затем по :root (до 6 уровней вложенности). */
function resolveVars(v, env) {
  for (let n = 0; n < 6; n++) v = v.replace(/var\(--([\w-]+)\)/g, (m, name) => env[name] ?? root[name] ?? m)
  return v.trim()
}

const COLORS = [
  "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
  "primary", "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground",
  "accent", "accent-foreground", "destructive", "destructive-foreground", "border", "input", "ring",
  "chart-1", "chart-2", "chart-3", "chart-4", "chart-5",
  "sidebar", "sidebar-foreground", "sidebar-primary", "sidebar-primary-foreground",
  "sidebar-accent", "sidebar-accent-foreground", "sidebar-border", "sidebar-ring",
]
// Акцент меню = акцент модуля (modules.css); в теме — платформенный красный.
const SIDEBAR_PRIMARY = {
  light: { "sidebar-primary": "oklch(0.720 0.174 29.2)", "sidebar-primary-foreground": "oklch(0.2 0 0)" },
  dark: { "sidebar-primary": "oklch(0.720 0.174 29.2)", "sidebar-primary-foreground": "oklch(0.2 0 0)" },
}
const FONTS = {
  "font-sans": '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  "font-serif": '"IBM Plex Serif", ui-serif, Georgia, serif',
  "font-mono": '"IBM Plex Mono", ui-monospace, monospace',
}
const SHADOW = ["shadow-color", "shadow-opacity", "shadow-blur", "shadow-spread", "shadow-offset-x", "shadow-offset-y",
  "shadow-2xs", "shadow-xs", "shadow-sm", "shadow", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl"]

function scheme(name, env) {
  const out = {}
  for (const k of COLORS) out[k] = SIDEBAR_PRIMARY[name][k] || resolveVars(env[k] || root[k], name === "dark" ? env : root)
  Object.assign(out, FONTS)
  out.radius = root.radius
  for (const k of SHADOW) out[k] = (env[k] || root[k]).trim()
  out["tracking-normal"] = root["tracking-normal"]
  out.spacing = root.spacing
  return out
}

const light = scheme("light", root)
const darkv = scheme("dark", dark)

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "mgc",
  type: "registry:style",
  title: "MGC GROUP — Графит",
  description: "Тема UI-кита MGC GROUP: брендбук, графитовое меню, радиус 6px, графитовые тени, IBM Plex.",
  css: { "@layer base": { body: { "letter-spacing": "var(--tracking-normal)" } } },
  cssVars: {
    theme: {
      ...FONTS,
      radius: root.radius,
      "tracking-tighter": "calc(var(--tracking-normal) - 0.03em)",
      "tracking-tight": "calc(var(--tracking-normal) - 0.015em)",
      "tracking-wide": "calc(var(--tracking-normal) + 0.025em)",
      "tracking-wider": "calc(var(--tracking-normal) + 0.06em)",
      "tracking-widest": "calc(var(--tracking-normal) + 0.1em)",
    },
    light,
    dark: darkv,
  },
}

const OUT = join(ROOT, "public/r")
mkdirSync(OUT, { recursive: true })
writeFileSync(join(OUT, "mgc.json"), JSON.stringify(registry, null, 2), "utf-8")

const css = (sel, d) => `${sel} {\n${Object.entries(d).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}`
writeFileSync(
  join(OUT, "mgc-tweakcn.css"),
  `/* Тема MGC «Графит» — tweakcn → Import. Сгенерировано scripts/build-theme.mjs */\n${css(":root", light)}\n\n${css(".dark", darkv)}\n`,
  "utf-8"
)
console.log(`public/r/mgc.json, public/r/mgc-tweakcn.css — ${Object.keys(light).length} переменных на схему`)
