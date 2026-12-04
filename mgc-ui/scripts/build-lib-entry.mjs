/*
 * Генерирует точку входа библиотеки src/lib/index.ts: export * из всех компонентов кита.
 * Проверяет, что имена экспортов не пересекаются между файлами.
 *
 *   node scripts/build-lib-entry.mjs
 *
 * Запускается автоматически в `npm run build:lib`.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")
const GROUPS = [
  ["Базовые компоненты (shadcn/ui, доработаны под MGC)", "components/ui"],
  ["Компоненты MGC", "components/mgc"],
  ["Каркас платформы", "components/platform"],
  ["Мобильные", "components/mobile"],
  ["Бренд", "components/brand"],
]
// Данные без React: их читают и React-, и Vue-пакет. Наружу их отдаёт компонент (logo.tsx, chart-kit.tsx).
const SHARED = new Set(["brand/logo-data.ts", "mgc/nice-ticks.ts", "mgc/time-scale.ts", "mgc/logic.ts", "mgc/qr-encode.ts", "mgc/data-text.ts", "mgc/table-core.ts", "mgc/form-core.ts"])

const lines = [
  "/*",
  " * @mgc/ui — UI-кит MGC GROUP. Точка входа библиотеки.",
  ' * Стили: import "@mgc/ui/styles.css" (или "@mgc/ui/theme.css" для проектов с Tailwind v4).',
  " * Сгенерировано scripts/build-lib-entry.mjs — не править руками.",
  " */",
  "",
  "// CSS не попадает в JS: Vite выносит его в dist/styles.css, потребитель подключает явно.",
  'import "./styles.css"',
  "",
]

/** имя экспорта → модули, которые его экспортируют */
const owners = new Map()
const own = (name, mod) => owners.set(name, (owners.get(name) ?? new Set()).add(mod))

for (const [title, folder] of GROUPS) {
  lines.push(`// ${title}`)
  for (const f of readdirSync(join(ROOT, "src", folder)).sort()) {
    if (!/\.tsx?$/.test(f)) continue
    if (SHARED.has(`${folder.split("/").at(-1)}/${f}`)) continue
    const mod = f.replace(/\.[^.]+$/, "")
    const src = readFileSync(join(ROOT, "src", folder, f), "utf-8")
    for (const m of src.matchAll(/export\s*\{([^}]*)\}/g)) {
      for (const raw of m[1].split(",")) {
        const n = raw.trim().replace("type ", "")
        if (n) own(n.split(" as ").at(-1).trim(), `${folder}/${mod}`)
      }
    }
    for (const m of src.matchAll(/export (?:async )?(?:function|const|type|interface|class) (\w+)/g)) own(m[1], `${folder}/${mod}`)
    lines.push(`export * from "../${folder}/${mod}"`)
  }
  lines.push("")
}
lines.push(
  "// Утилиты",
  'export { useIsMobile } from "../hooks/use-mobile"',
  'export { ThemeProvider, useTheme } from "../components/theme-provider"',
  'export { cn } from "cn"',
  "",
  "// Та же копия, что внутри кита: вторая копия sonner уведомления не покажет",
  'export { toast } from "sonner"',
  'export type { ColumnDef } from "@tanstack/react-table"',
  ""
)

const dups = [...owners].filter(([, mods]) => mods.size > 1).map(([name, mods]) => `${name}: ${[...mods].sort().join(", ")}`)
if (dups.length) {
  console.error(["Пересечение имён экспортов:", ...dups].join("\n  "))
  process.exit(1)
}

writeFileSync(join(ROOT, "src/lib/index.ts"), lines.join("\n"), "utf-8")
console.log(`src/lib/index.ts: ${lines.filter((l) => l.startsWith("export *")).length} модулей, ${owners.size} экспортов`)
