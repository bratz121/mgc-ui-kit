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
 */
import { existsSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

import ts from "typescript"

const ROOT = resolve(import.meta.dirname, "..")

/** Отличия, которые следуют из устройства библиотек. Ключ — имя экспорта, значение — причина. */
const ALLOWED = {
  react: {},
  vue: {},
}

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

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const r = parity()
  if (process.argv.includes("--json")) console.log(JSON.stringify(r, null, 2))
  else {
    console.log(`React: ${r.react} · Vue 3: ${r.vue} · Vue 2: ${r.vue2 ?? "пакет не собран"} · общих React и Vue 3: ${r.shared}`)
    const show = (title, list) => list.length && console.log(`\n${title} (${list.length}):\n  ${list.join(", ")}`)
    show("Нет во Vue 3", r.missingInVue)
    show("Нет во Vue 2 (пересоберите: npm run build в packages/ui-vue2)", r.missingInVue2)
    show("Нет в React", r.missingInReact)
    show("Лишние исключения в ALLOWED", r.stale)
  }
  process.exit(r.missingInVue2.length || r.missingInVue.length || r.missingInReact.length || r.stale.length ? 1 : 0)
}
