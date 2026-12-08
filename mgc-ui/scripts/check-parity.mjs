/*
 * Сверяет состав пакетов: каждый компонент @mgc/ui (React) должен быть в @mgc/ui-vue (Vue 3), и наоборот.
 * @mgc/ui-vue2 (Vue 2) собирается из @mgc/ui-vue автоматически; если пакет собран (есть types/), сверяется и он.
 *
 *   npm run test:parity       — список расхождений; код выхода 1, если они есть
 *   ... -- --json             — то же в JSON
 *
 * Сравниваются настоящие экспорты (их разбирает TypeScript), а не имена файлов.
 * Допустимые отличия — только в ALLOWED и только с причиной. Лишняя запись в ALLOWED — тоже ошибка:
 * иначе список исключений со временем начнёт скрывать настоящие расхождения.
 * Проверяется состав, а не поведение: поведение проверяют автотесты витрины.
 *
 * Вторая проверка — копии классов: одна и та же строка классов (от 4 слов) в src/components и в packages/ui-vue/src.
 * Общие классы живут в рецептах src/recipes (docs/03-components.md) — и React, и Vue берут их оттуда.
 * Копий быть не должно (COPIES_LIMIT = 0): совпадение намеренное — в ALLOWED_COPIES с причиной.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

import ts from "typescript"

const ROOT = resolve(import.meta.dirname, "..")

/** Отличия, которые следуют из устройства библиотек. Ключ — имя экспорта, значение — причина. */
const ALLOWED = {
  react: {
    StageMeter: "Пока только React (решение пользователя, 08.12.2026): Vue-порт — следующим шагом",
    StageDistribution: "Пока только React (решение пользователя, 08.12.2026): Vue-порт — следующим шагом",
    SectionPanel: "Пока только React (решение пользователя, 08.12.2026): Vue-порт — следующим шагом",
    SectionAccordion: "Пока только React (решение пользователя, 08.12.2026): Vue-порт — следующим шагом",
    OverdueBadge: "Пока только React (решение пользователя, 08.12.2026): Vue-порт — следующим шагом",
  },
  vue: {},
}

/**
 * Допустимое число копий классов React ↔ Vue. Все компоненты переведены на рецепты — копий 0.
 * Копий больше — ошибка: вынесите классы в src/recipes. Меньше — тоже ошибка: опустите число, чтобы копии не вернулись.
 */
const COPIES_LIMIT = 0
/** Строки классов, которые совпадают намеренно. Ключ — строка классов, значение — причина. */
const ALLOWED_COPIES = {}

/** Значения (не типы), которые экспортирует модуль, с учётом export * и переименований. */
export function exportsOf(file, seen = new Set()) {
  if (seen.has(file)) return new Set()
  seen.add(file)
  const out = new Set()
  const source = ts.createSourceFile(file, readFileSync(file, "utf-8"), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  const local = (spec) => {
    if (!spec.startsWith(".")) return null
    const base = join(dirname(file), spec)
    return [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")].find((p) => existsSync(p) && /\.tsx?$/.test(p)) ?? null
  }
  for (const node of source.statements) {
    if (ts.isExportDeclaration(node)) {
      if (node.isTypeOnly) continue
      if (node.exportClause && ts.isNamedExports(node.exportClause)) {
        for (const e of node.exportClause.elements) if (!e.isTypeOnly) out.add(e.name.text)
      } else if (!node.exportClause && node.moduleSpecifier) {
        const target = local(node.moduleSpecifier.text)
        if (!target) throw new Error(`${file}: не найден модуль ${node.moduleSpecifier.text}`)
        for (const name of exportsOf(target, seen)) out.add(name)
      }
      continue
    }
    const exported = ts.canHaveModifiers(node) && ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    if (!exported) continue
    if (ts.isVariableStatement(node)) {
      for (const d of node.declarationList.declarations) if (ts.isIdentifier(d.name)) out.add(d.name.text)
    } else if ((ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) && node.name) {
      out.add(node.name.text)
    }
  }
  return out
}

/** Компонент — имя вида PascalCase (STATUS, buttonVariants, useModule сюда не входят). */
const components = (names) => new Set([...names].filter((n) => /^[A-Z][a-z0-9]*[A-Za-z0-9]*$/.test(n) && n !== n.toUpperCase()))

export function parity() {
  const react = components(exportsOf(join(ROOT, "src/lib/index.ts")))
  const vue = components(exportsOf(join(ROOT, "packages/ui-vue/src/index.ts")))
  // у Vue 2 есть ещё вторые имена Mgc… для Switch и других имён, занятых тегами SVG
  const types2 = join(ROOT, "packages/ui-vue2/types/index.d.ts")
  const vue2 = existsSync(types2) ? components(new Set([...readFileSync(types2, "utf-8").matchAll(/const (\w+): Component/g)].map((m) => m[1]))) : null
  const missingInVue2 = vue2 ? [...vue].filter((n) => !vue2.has(n)).sort() : []
  const missingInVue = [...react].filter((n) => !vue.has(n) && !(n in ALLOWED.react)).sort()
  const missingInReact = [...vue].filter((n) => !react.has(n) && !(n in ALLOWED.vue)).sort()
  const stale = [
    ...Object.keys(ALLOWED.react).filter((n) => !react.has(n) || vue.has(n)),
    ...Object.keys(ALLOWED.vue).filter((n) => !vue.has(n) || react.has(n)),
  ].sort()
  return { react: react.size, vue: vue.size, vue2: vue2 ? [...vue2].filter((n) => vue.has(n)).length : null, shared: [...react].filter((n) => vue.has(n)).length, missingInVue, missingInReact, missingInVue2, stale }
}

const sourceFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? sourceFiles(join(dir, e.name)) : /\.(tsx?|vue)$/.test(e.name) ? [join(dir, e.name)] : []))

/** Строки в коде: литералы TypeScript; во .vue — ещё class="…" и выражения :prop="…" шаблона. */
function literals(file) {
  const scan = (code, jsx) => {
    const out = []
    const s = ts.createScanner(ts.ScriptTarget.Latest, true, jsx ? ts.LanguageVariant.JSX : ts.LanguageVariant.Standard, code)
    for (let k = s.scan(); k !== ts.SyntaxKind.EndOfFileToken; k = s.scan()) {
      if (k === ts.SyntaxKind.StringLiteral || k === ts.SyntaxKind.NoSubstitutionTemplateLiteral) out.push(s.getTokenValue())
    }
    return out
  }
  const code = readFileSync(file, "utf-8")
  if (!file.endsWith(".vue")) return scan(code, file.endsWith("x"))
  const out = []
  for (const m of code.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) out.push(...scan(m[1], false))
  const template = code.match(/<template>([\s\S]*)<\/template>/)?.[1] ?? ""
  for (const m of template.matchAll(/\sclass="([^"]+)"/g)) out.push(m[1])
  for (const m of template.matchAll(/\s:[\w-]+="([^"]+)"/g)) out.push(...scan(m[1], false))
  return out
}

/** Строка классов: от 4 слов, без кириллицы и чисел, хотя бы два слова с «-» или «:» (не обычная фраза). */
function classStrings(dir) {
  const found = new Map() // строка → файлы
  for (const file of sourceFiles(join(ROOT, dir))) {
    for (const text of literals(file)) {
      const words = text.trim().split(/\s+/)
      // слово-число — это не классы, а данные (пути SVG «M-40 430 C …», координаты)
      if (words.length < 4 || words.some((w) => /[а-яё]/i.test(w) || /^-?\d/.test(w)) || words.filter((w) => /[-:]/.test(w)).length < 2) continue
      const key = words.join(" ")
      found.set(key, [...new Set([...(found.get(key) ?? []), file.slice(ROOT.length + 1).replaceAll("\\", "/")])])
    }
  }
  return found
}

/** Копии классов React ↔ Vue 3 (без ALLOWED_COPIES) и устаревшие исключения. */
export function copies() {
  const react = classStrings("src/components")
  const vue = classStrings("packages/ui-vue/src")
  const list = [...react.keys()].filter((s) => vue.has(s) && !(s in ALLOWED_COPIES)).map((s) => ({ classes: s, react: react.get(s), vue: vue.get(s) }))
  const stale = Object.keys(ALLOWED_COPIES).filter((s) => !(react.has(s) && vue.has(s)))
  return { count: list.length, limit: COPIES_LIMIT, list, stale }
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const r = parity()
  const c = copies()
  if (process.argv.includes("--json")) console.log(JSON.stringify({ ...r, copies: c }, null, 2))
  else {
    console.log(`React: ${r.react} · Vue 3: ${r.vue} · Vue 2: ${r.vue2 ?? "пакет не собран"} · общих React и Vue 3: ${r.shared}`)
    const show = (title, list) => list.length && console.log(`\n${title} (${list.length}):\n  ${list.join(", ")}`)
    show("Нет во Vue 3", r.missingInVue)
    show("Нет во Vue 2 (пересоберите: npm run build в packages/ui-vue2)", r.missingInVue2)
    show("Нет в React", r.missingInReact)
    show("Лишние исключения в ALLOWED", r.stale)
    console.log(`\nКопии классов React ↔ Vue: ${c.count} (допустимо ${c.limit})`)
    if (c.count > c.limit) {
      const files = {}
      for (const { react } of c.list) for (const f of react) files[f] = (files[f] ?? 0) + 1
      const top = Object.entries(files).sort((a, b) => b[1] - a[1]).slice(0, 10)
      console.log(`  Новые копии — вынесите классы в src/recipes. Больше всего в:\n${top.map(([f, n]) => `    ${f}: ${n}`).join("\n")}`)
    }
    if (c.count < c.limit) console.log(`  Копий стало меньше — опустите COPIES_LIMIT в scripts/check-parity.mjs до ${c.count}`)
    show("Лишние исключения в ALLOWED_COPIES", c.stale)
  }
  const copiesBad = c.count !== c.limit || c.stale.length
  process.exit(r.missingInVue2.length || r.missingInVue.length || r.missingInReact.length || r.stale.length || copiesBad ? 1 : 0)
}
