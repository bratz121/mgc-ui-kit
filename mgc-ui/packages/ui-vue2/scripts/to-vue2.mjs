/*
 * Пример для Vue 3 (packages/ui-vue/examples) → тот же пример для Vue 2.7.
 * Его запускает и показывает витрина в режиме «Vue 2». Меняются только отличия:
 *   импорты, v-model:open → :open.sync, имена, занятые тегами SVG (Switch → MgcSwitch), h — из пакета, TypeScript → JavaScript.
 */
import ts from "typescript"

import { RESERVED } from "./reserved.mjs"

const PACKAGES = { "@mgc/ui-vue": "@mgc/ui-vue2", vccs: "@mgc/ui-vue2/charts", "@lucide/vue": "@mgc/ui-vue2/icons" }

function convertScript(code) {
  // типы убираем, порядок строк и пустые строки сохраняем
  const marked = code.replace(/^[ \t]*$/gm, "/*__blank__*/")
  let js = ts
    .transpileModule(marked, {
      compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, verbatimModuleSyntax: true, removeComments: false, newLine: ts.NewLineKind.LineFeed },
    })
    .outputText.replace(/^[ \t]*\/\*__blank__\*\/[ \t]*$/gm, "")
    .replace(/ {4}/g, "  ")
    .replace(/;$/gm, "")

  const reserved = new Set()
  const needH = /import \{[^}]*\bh\b[^}]*\} from "vue"/.test(js)
  if (needH) js = js.replace(/import \{([^}]*)\} from "vue"\n/, (_, names) => {
    const rest = names.split(",").map((n) => n.trim()).filter((n) => n && n !== "h")
    return rest.length ? `import { ${rest.join(", ")} } from "vue"\n` : ""
  })
  js = js.replace(/import \{([^}]*)\} from "([^"]+)"/g, (line, list, from) => {
    const to = PACKAGES[from]
    if (!to) return line
    const names = list.split(",").map((n) => n.trim()).filter(Boolean).map((n) => {
      if (!RESERVED.has(n)) return n
      reserved.add(n)
      return `Mgc${n}`
    })
    if (needH && from === "@mgc/ui-vue") names.push("h")
    const single = `import { ${names.join(", ")} } from "${to}"`
    return single.length <= 120 ? single : `import {\n${names.map((n) => `  ${n},\n`).join("")}} from "${to}"`
  })
  return { js: js.trim(), reserved }
}

export function toVue2(source) {
  const [, script, template] = /<script setup lang="ts">\n([\s\S]*?)<\/script>\n+([\s\S]*)$/.exec(source.replaceAll("\r\n", "\n")) ?? []
  if (script === undefined) throw new Error('to-vue2: пример должен состоять из <script setup lang="ts"> и <template>')
  const { js, reserved } = convertScript(script)
  let html = template.replace(/v-model:([\w-]+)="/g, ':$1.sync="')
  for (const n of reserved) html = html.replace(new RegExp(`(</?)${n}(?=[\\s/>])`, "g"), `$1Mgc${n}`)
  return `<script setup>\n${js}\n</script>\n\n${html}`
}
