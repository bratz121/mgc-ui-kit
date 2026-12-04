import { existsSync, readFileSync } from "node:fs"
import { dirname, relative, resolve } from "node:path"
import ts from "typescript"
import type { Plugin } from "vite"

const id = "virtual:mgc-catalog"
const resolvedId = "\0" + id

function componentName(name: string) {
  return /^[A-Z][a-z0-9]*[A-Za-z0-9]*$/.test(name) && name !== name.toUpperCase()
}

/** Имена именно публичных runtime-экспортов, а не типов или служебных файлов. */
function publicComponents(file: string, files: Set<string>, map = new Map<string, string>()) {
  if (files.has(file) || !existsSync(file)) return map
  files.add(file)
  const src = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true)
  const add = (name: string) => { if (componentName(name)) map.set(name, file) }
  for (const statement of src.statements) {
    if (ts.isExportDeclaration(statement) && !statement.isTypeOnly) {
      if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
        for (const spec of statement.exportClause.elements) if (!spec.isTypeOnly) add(spec.name.text)
      } else if (statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier) && statement.moduleSpecifier.text.startsWith(".")) {
        const base = resolve(dirname(file), statement.moduleSpecifier.text)
        const child = [`${base}.ts`, `${base}.tsx`, resolve(base, "index.ts")].find(existsSync)
        if (child) publicComponents(child, files, map)
      }
      continue
    }
    if (!ts.canHaveModifiers(statement) || !ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue
    if (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) {
      if (statement.name) add(statement.name.text)
    } else if (ts.isVariableStatement(statement)) {
      for (const item of statement.declarationList.declarations) if (ts.isIdentifier(item.name)) add(item.name.text)
    }
  }
  return map
}

export function catalogPlugin(root: string): Plugin {
  return {
    name: "mgc-component-catalog",
    resolveId(source) { if (source === id) return resolvedId },
    load(source) {
      if (source !== resolvedId) return
      const watched = new Set<string>()
      const react = publicComponents(resolve(root, "src/lib/index.ts"), watched)
      const vue3 = publicComponents(resolve(root, "packages/ui-vue/src/index.ts"), watched)
      const vue2Path = resolve(root, "packages/ui-vue2/types/index.d.ts")
      const vue2 = existsSync(vue2Path)
        ? new Set([...readFileSync(vue2Path, "utf8").matchAll(/const (\w+): Component/g)].map((match) => match[1]))
        : new Set<string>()
      for (const file of [...watched, vue2Path]) this.addWatchFile(file)
      const entries = [...react.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([name, file]) => {
        const path = relative(root, file).replaceAll("\\", "/")
        const group = /^src\/components\/([^/]+)\//.exec(path)?.[1]
        const family = path.split("/").at(-1)?.replace(/\.tsx?$/, "") ?? "index"
        return { name, family: family === "index" ? "общие" : family, group: group ?? "common", vue3: vue3.has(name), vue2: vue2.has(name) }
      })
      return `export default ${JSON.stringify(entries)}`
    },
  }
}
