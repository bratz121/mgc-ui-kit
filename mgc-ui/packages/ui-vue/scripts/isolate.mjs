/*
 * Изолированная сборка: кит рядом с Vuetify, Tailwind 3 и другими стилями проекта.
 *   dist/isolated.js  — те же компоненты, классы с приставкой: flex → mgc:flex
 *   dist/isolated.css — стили только для этих классов, без сброса Tailwind на всю страницу
 *
 * Зачем: у Vuetify стили вне слоёв (`* { padding: 0; margin: 0 }` сильнее любых стилей в @layer)
 * и свои классы с теми же именами (.flex, .rounded-lg, .px-3 — часть с !important).
 * Без приставки кит ломается в проекте, а проект — от кита.
 *
 * Имена классов берутся из готового CSS (Tailwind сам решает, что в коде — класс), поэтому список точный.
 * В JS переименовываются только строки с классами: их находит разбор кода (AST), а не поиск по тексту.
 * Спецификация: docs/09-vue.md → «Изолированная сборка».
 */
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import { Features, transform } from "lightningcss"
import { parseAst } from "vite"

export const PREFIX = "mgc"
/** Классы, которые ставит не кит: тема на <html>, графики, уведомления, dnd-kit. */
const FOREIGN = /^(dark|light|toaster|v-charts.*|recharts.*|sonner.*|lucide.*)$/

const isKit = (name) => !FOREIGN.test(name) && !name.startsWith(`${PREFIX}:`)

/* ── CSS ──────────────────────────────────────────────────────────────────── */

/** Обойти селектор вместе с вложенными :is(), :where(), :not(), :has(). */
function mapClasses(selector, fn) {
  return selector.map((c) => {
    if (c.type === "class") return { ...c, name: fn(c.name) }
    if (c.type === "pseudo-class" && Array.isArray(c.selectors)) return { ...c, selectors: c.selectors.map((s) => mapClasses(s, fn)) }
    return c
  })
}

const run = (css, options = {}) =>
  transform({ filename: "isolated.css", code: Buffer.from(css), errorRecovery: true, ...options }).code.toString()

/** Все классы кита в CSS. */
export function classesOf(css) {
  const names = new Set()
  run(css, {
    visitor: {
      Selector(selector) {
        mapClasses(selector, (name) => {
          if (isKit(name)) names.add(name)
          return name
        })
        return selector
      },
    },
  })
  return names
}

/**
 * Сброс — только для элементов кита (у них есть класс с приставкой) и значков внутри.
 * Вес всех правил одинаковый — (0,2,0), как у классов кита (:root .mgc\\:flex). Сброс стоит раньше, поэтому
 * классы его перекрывают, а правила Vuetify для тегов («*», «.v-application a») — слабее.
 * Теги — только внутри :where(): иначе вес (0,2,1) перебьёт классы кита.
 */
const KIT = `:root [class*="${PREFIX}:"]`
const RESET = `
${KIT}, ${KIT}::before, ${KIT}::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  border: 0 solid var(--border);
}
${KIT} { outline-color: color-mix(in oklab, var(--ring) 50%, transparent); scrollbar-width: thin; }
${KIT}:where(ul, ol, menu) { list-style: none; }
${KIT}:where(button, input, textarea, select) {
  font: inherit;
  letter-spacing: inherit;
  text-transform: none;
  color: inherit;
  background-color: transparent;
  border-radius: 0;
  opacity: 1;
}
${KIT}:where(input, textarea) { caret-color: var(--brand); }
${KIT}:where(a) { color: inherit; text-decoration: inherit; }
${KIT}:where(h1, h2, h3, h4) { font-size: inherit; font-weight: inherit; letter-spacing: -0.025em; text-wrap: balance; }
/* внешний элемент кита: текст не зависит от цвета, шрифта и интервала страницы.
   После правил для кнопок и ссылок: их «inherit» взял бы цвет страницы — в тёмной теме тёмный текст на тёмном */
${KIT}:where(:not([class*="${PREFIX}:"] *)) {
  color: var(--foreground);
  font-family: var(--font-sans-family);
  font-size: 1rem;
  line-height: 1.5;
  letter-spacing: var(--tracking-normal);
  text-transform: none;
  -webkit-font-smoothing: antialiased;
}
${KIT}:where(table) { border-collapse: collapse; border-color: inherit; text-indent: 0; font-variant-numeric: tabular-nums; }
${KIT}:where(svg, img), ${KIT} > :where(svg, img) { display: block; vertical-align: middle; }
${KIT}:where([class*="overflow-x-auto"], [class*="overflow-auto"], [class*="overflow-y-auto"]) { position: relative; }
${KIT}::placeholder { opacity: 1; }
${KIT}:where([hidden]) { display: none; }
`

/** Окна кита — выше диалогов Vuetify (у них z-index 200+): список в форме внутри v-dialog иначе окажется под ней. */
const LAYERS = `
:root:root [class*="${PREFIX}:"].${PREFIX}\\:z-50 { z-index: 1000; }
[data-sonner-toaster] { z-index: 1100 !important; }
`

/**
 * css — результат Tailwind, где утилиты лежат внутри :root { … } (так они сильнее правил вида «.v-application a»).
 * Слой base (сброс и правила для тегов) выбрасывается: вместо него RESET.
 */
export function isolateCss(css, names) {
  const renamed = run(css, {
    include: Features.Nesting,
    minify: false,
    visitor: {
      Selector: (selector) => mapClasses(selector, (name) => (names.has(name) ? `${PREFIX}:${name}` : name)),
      Rule: {
        "layer-block": (rule) => (rule.value.name?.[0] === "base" ? [] : rule),
        "layer-statement": () => [],
      },
    },
  })
  // divide-* и space-* Tailwind целиком прячет в :where() — вес 0, и сброс их перебивает. Возвращаем вес утилиты (0,2,0)
  const weighted = renamed.replace(/:where\((:root [^()]+?)\s*>\s*:not\(:last-child\)\)/g, "$1 > :where(:not(:last-child))")
  return run(RESET + weighted + LAYERS, { minify: true })
}

/* ── JS ───────────────────────────────────────────────────────────────────── */

const CLASS_CALLS = new Set(["cn", "clsx", "twMerge", "normalizeClass"])
/** Функции кита, у которых классы — в аргументе с этим номером (src/lib/simple.ts, menu.ts и части меню). */
const CLASS_ARG = new Map(Object.entries({ slotComponent: [3], part: [3], menuContent: [4], menuCheckItem: [4, 5], menuSubTrigger: [3], scrollButton: [4] }))
/** Метки group/peer без своих стилей: в CSS их может не быть, но строка всё равно с классами. */
const isMarker = (t) => /^(group|peer)([/]|$)/.test(t)
const isClassKey = (key) => key && (key.name ?? key.value) && /(^|[a-z])class$/i.test(String(key.name ?? key.value))

/** Переименовать классы в строках кода (helper: false — код без cn(): примеры витрины). Возвращает код и список одиночных слов вне классов (они не тронуты). */
// loose: false — только явные места классов. Нужно для примеров: там строка-данные «pr-114» совпадает с классом Tailwind
export function isolateJs(code, names, { helper = true, loose: guess = true } = {}) {
  const ast = parseAst(code)
  const edits = []
  const skipped = new Set()
  const loose = new Set() // одиночные слова, переименованные вне class/cn/cva — для просмотра (--verbose)

  const rename = (text) => text.replace(/[^\s]+/g, (t) => (names.has(t) ? `${PREFIX}:${t}` : t))
  const visitString = (node, raw, mode) => {
    if (mode === "never") return
    const inClass = !!mode
    const tokens = raw.split(/\s+/).filter(Boolean)
    const known = tokens.filter((t) => names.has(t))
    if (!known.length) return
    if (!inClass && !guess) return
    if (!inClass) {
      // вне class / cn() / cva(): только если все слова — классы и это не одно обычное слово («flex», «hidden», «table»)
      const obvious = tokens.every((t) => names.has(t) || isMarker(t)) && (tokens.length > 1 || /[-:[\]/]/.test(tokens[0]))
      if (!obvious) {
        skipped.add(raw.length > 60 ? `${raw.slice(0, 60)}…` : raw)
        return
      }
      if (tokens.length === 1) loose.add(raw)
    }
    edits.push([node.start, node.end])
  }

  // mode: false — не классы, "class" — классы, "cva" — внутри cva(): классы и в значениях объектов
  ;(function walk(node, mode) {
    if (!node || typeof node.type !== "string") return
    if (node.type === "Literal") return typeof node.value === "string" ? visitString(node, node.value, mode) : undefined
    if (node.type === "TemplateElement") return visitString(node, node.value.cooked ?? "", mode)
    if (node.type === "ImportDeclaration" || (node.type === "ExportNamedDeclaration" && node.source)) return

    if (node.type === "CallExpression") {
      // в шаблонах Vue вызов выглядит как unref(cn)("…")
      const target = node.callee.type === "CallExpression" && node.callee.callee.name === "unref" ? node.callee.arguments[0] : node.callee
      const callee = target.name ?? target.property?.name
      walk(node.callee, false)
      node.arguments.forEach((arg, i) => {
        // вложенный вызов — уже не классы: cn(buttonVariants({ variant: "outline" }))
        // у частей кита остальные аргументы — имя и data-slot: «table-row» там не класс
        const rest = CLASS_ARG.has(callee) && arg.type !== "ObjectExpression" ? "never" : false
        // parts({ root: "…" }) — классы частей из рецептов кита (src/recipes/parts.ts): как значения cva()
        const own = callee === "cva" || callee === "parts" ? "cva" : CLASS_CALLS.has(callee) || CLASS_ARG.get(callee)?.includes(i) ? "class" : rest
        walk(arg, own)
      })
      return
    }
    if (node.type === "Property") {
      const name = String(node.key.name ?? node.key.value ?? "")
      if (node.computed) walk(node.key, false)
      // cn({ "h-2.5": условие }): класс — ключ, а не значение
      else if (mode === "class" && node.key.type === "Literal") walk(node.key, "class")
      if (mode === "cva") walk(node.value, name === "defaultVariants" || name === "compoundVariants" ? false : "cva")
      else walk(node.value, isClassKey(node.key) ? "class" : /^(data-|aria-|role$|type$|name$|id$|key$|as$)/.test(name) ? "never" : false)
      return
    }
    if (node.type === "BinaryExpression" && node.operator !== "+") {
      // сравнение: orientation === "horizontal"
      walk(node.left, false)
      walk(node.right, false)
      return
    }
    for (const key in node) {
      const child = node[key]
      const next = (node.type === "ConditionalExpression" && key === "test") || (node.type === "MemberExpression" && key === "property") ? false : mode
      if (Array.isArray(child)) child.forEach((x) => walk(x, next))
      else if (child && typeof child === "object") walk(child, next)
    }
  })(ast, false)

  let out = code
  for (const [start, end] of edits.sort((a, b) => b[0] - a[0])) {
    const literal = out.slice(start, end)
    const quote = /^["']/.test(literal) ? 1 : 0
    const body = literal.slice(quote, literal.length - quote)
    // «\n» в длинной строке классов отделяем, чтобы не склеить с именем
    out = out.slice(0, start) + literal.slice(0, quote) + body.split(/(\\n|\\t)/).map(rename).join("") + literal.slice(literal.length - quote) + out.slice(end)
  }

  if (!helper) return { code: out, renamed: edits.length, skipped: [...skipped].sort(), loose: [...loose].sort() }

  // cn() должна понимать приставку: иначе class="…" проекта не заменит классы кита
  const before = out
  // Все вхождения, а не первое: первым может оказаться комментарий к cn() (было — сборка без twMerge)
  out = out.replace(/\btwMerge\(\s*clsx\(/g, "mergeIsolated(clsx(").replace(/import \{ ([^}]*\b)?twMerge\b([^}]*)\} from "tailwind-merge";?/, (m) =>
    `${m.replace("twMerge", "extendTailwindMerge")}\nconst mergeIsolated = /* @__PURE__ */ extendTailwindMerge({ prefix: "${PREFIX}" });`
  )
  if (out === before || !out.includes("const mergeIsolated") || /\btwMerge\(/.test(out)) {
    throw new Error("isolate.mjs: не нашёл twMerge(clsx(…)) в сборке — проверьте src/lib/utils.ts")
  }
  // части кита создаются вызовами функций — помечаем их чистыми, чтобы сборка проекта выбросила неиспользуемые
  out = out.replace(
    /^((?:var|const) [\w$]+ = )(?=(?:slotComponent|variantComponent|part|menuContent|menuCheckItem|menuSubTrigger|scrollButton|defineComponent|cva|parts)\()/gm,
    "$1/* @__PURE__ */ "
  )
  return { code: out, renamed: edits.length, skipped: [...skipped].sort(), loose: [...loose].sort() }
}

export function isolate(dist, css) {
  const names = classesOf(css)
  const js = isolateJs(readFileSync(join(dist, "index.js"), "utf-8"), names)
  writeFileSync(join(dist, "isolated.js"), js.code)
  return { names, css: isolateCss(css, names), renamed: js.renamed, skipped: js.skipped, loose: js.loose }
}
