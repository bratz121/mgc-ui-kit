/*
 * Свойства компонентов для витрины — из типов TypeScript, руками не ведутся.
 * virtual:mgc-props: имя экспорта @mgc/ui → свои свойства (тип, обязательность, значение по умолчанию, JSDoc)
 * и откуда унаследованы остальные (атрибуты HTML, Base UI). Каталог компонентов грузит модуль отдельным куском.
 */
import { resolve } from "node:path"
import ts from "typescript"
import type { Plugin } from "vite"

export type PropInfo = { name: string; type: string; required: boolean; default?: string; doc?: string }
export type ComponentProps = { props: PropInfo[]; inherits: string[] }

const id = "virtual:mgc-props"
const resolvedId = "\0" + id
/** Длиннее — обрезаем: полный тип виден в редакторе, таблице нужна суть. */
const TYPE_LIMIT = 160

const isComponentName = (name: string) => /^[A-Z][a-z0-9]*[A-Za-z0-9]*$/.test(name) && name !== name.toUpperCase()

/** Тип для таблицы: без `undefined` у необязательных (это и так видно), одной строкой, не длиннее TYPE_LIMIT. */
export function formatType(text: string, required: boolean) {
  let out = text.replace(/\s+/g, " ").trim()
  if (!required) out = out.replace(/ \| undefined$/, "").replace(/ \| null$/, "")
  return out.length > TYPE_LIMIT ? `${out.slice(0, TYPE_LIMIT - 1)}…` : out
}

/** Откуда пришло унаследованное свойство: подпись для строки «плюс …». */
function inheritedFrom(file: string) {
  if (/node_modules\/@types\/react\//.test(file)) return "атрибуты HTML и React"
  if (/node_modules\/@base-ui[^/]*\//.test(file)) return "свойства Base UI"
  const pkg = /node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(file)?.[1]
  return pkg ? `свойства ${pkg}` : null
}

/** Значения по умолчанию из деструктуризации первого параметра: function X({ size = "md" }) → size: "md". */
function bindingDefaults(decl: ts.Declaration | undefined) {
  const out = new Map<string, string>()
  let fn: ts.Node | undefined = decl
  if (fn && ts.isVariableDeclaration(fn)) fn = fn.initializer
  // forwardRef(...) / memo(...) — функция внутри вызова
  while (fn && ts.isCallExpression(fn)) fn = fn.arguments[0]
  if (!fn || !(ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn) || ts.isFunctionExpression(fn))) return out
  const pattern = fn.parameters[0]?.name
  if (!pattern || !ts.isObjectBindingPattern(pattern)) return out
  for (const el of pattern.elements) {
    if (!el.initializer || el.dotDotDotToken) continue
    const key = el.propertyName ?? el.name
    if (ts.isIdentifier(key)) out.set(key.text, el.initializer.getText().replace(/\s+/g, " "))
  }
  return out
}

/** Все компоненты точки входа src/lib/index.ts и их свойства. */
export function extractProps(root: string): Record<string, ComponentProps> {
  const config = ts.getParsedCommandLineOfConfigFile(resolve(root, "tsconfig.app.json"), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: () => {},
  })
  const entry = resolve(root, "src/lib/index.ts")
  const program = ts.createProgram({ rootNames: [entry], options: { ...config?.options, noEmit: true } })
  const checker = program.getTypeChecker()
  const source = program.getSourceFile(entry)
  const module = source && checker.getSymbolAtLocation(source)
  if (!module) return {}
  const result: Record<string, ComponentProps> = {}
  for (const exported of checker.getExportsOfModule(module)) {
    const name = exported.getName()
    if (!isComponentName(name)) continue
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
    const decl = symbol.valueDeclaration
    if (!decl) continue
    const param = checker.getTypeOfSymbolAtLocation(symbol, decl).getCallSignatures()[0]?.parameters[0]
    if (!param) continue
    const defaults = bindingDefaults(decl)
    const props: PropInfo[] = []
    const inherits = new Set<string>()
    for (const prop of checker.getTypeOfSymbolAtLocation(param, decl).getProperties()) {
      const declFile = prop.declarations?.[0]?.getSourceFile().fileName.replaceAll("\\", "/") ?? ""
      if (declFile.includes("/node_modules/")) {
        const from = inheritedFrom(declFile)
        if (from) inherits.add(from)
        continue
      }
      const required = !(prop.flags & ts.SymbolFlags.Optional)
      const type = checker.typeToString(checker.getTypeOfSymbolAtLocation(prop, decl), undefined, ts.TypeFormatFlags.NoTruncation)
      const doc = ts.displayPartsToString(prop.getDocumentationComment(checker)).replace(/\r\n/g, "\n").trim()
      props.push({
        name: prop.getName(),
        type: formatType(type, required),
        required,
        ...(defaults.has(prop.getName()) ? { default: defaults.get(prop.getName()) } : {}),
        ...(doc ? { doc } : {}),
      })
    }
    // обязательные первыми, дальше — как в исходнике
    props.sort((a, b) => Number(b.required) - Number(a.required))
    result[name] = { props, inherits: [...inherits].sort() }
  }
  return result
}

export function propsPlugin(root: string): Plugin {
  let cached: string | undefined
  return {
    name: "mgc-component-props",
    resolveId(source) {
      if (source === id) return resolvedId
    },
    load(source) {
      if (source !== resolvedId) return
      cached ??= `export default ${JSON.stringify(extractProps(root))}`
      return cached
    },
    // при правке компонента в dev — пересчитать при следующем запросе
    handleHotUpdate({ file, server }) {
      if (!/\/src\/components\/.+\.tsx?$/.test(file.replaceAll("\\", "/"))) return
      cached = undefined
      const mod = server.moduleGraph.getModuleById(resolvedId)
      if (mod) server.moduleGraph.invalidateModule(mod)
    },
  }
}
