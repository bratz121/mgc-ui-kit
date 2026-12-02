import { resolve } from "node:path"

const VUE3_KIT = resolve(import.meta.dirname, "../ui-vue")
const dep = (name: string) => resolve(VUE3_KIT, "node_modules", name)

/**
 * В этом пакете два Vue: «vue» — Vue 3, на котором написан кит, «vue2» — Vue 2.7 проекта.
 * kit — откуда брать компоненты: исходники (тесты моста) или изолированная сборка (пакет).
 */
export const aliases = (kit: string) => [
  { find: /^vue$/, replacement: dep("vue/dist/vue.runtime.esm-bundler.js") },
  { find: "@mgc/ui-vue", replacement: kit },
  { find: /^vccs$/, replacement: dep("vccs") },
  { find: /^@lucide\/vue$/, replacement: dep("@lucide/vue") },
  { find: /^@kit\//, replacement: resolve(VUE3_KIT, "../../src") + "/" },
  { find: /^@\//, replacement: resolve(VUE3_KIT, "src") + "/" },
]
