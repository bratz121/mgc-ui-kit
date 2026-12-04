import { execSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { catalogPlugin } from "./vite.catalog.ts"
import { propsPlugin } from "./vite.props.ts"

const versionOf = (dir: string): string => JSON.parse(readFileSync(resolve(import.meta.dirname, dir, "package.json"), "utf-8")).version

/** Последний коммит — для «Что нового»: витрина показывает, от какого коммита собрана. Без git — пусто. */
const git = (args: string): string => {
  try {
    return execSync(`git ${args}`, { cwd: import.meta.dirname, encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }).trim()
  } catch {
    return ""
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), catalogPlugin(import.meta.dirname), propsPlugin(import.meta.dirname)],
  define: {
    // дата сборки — для плашки версии внизу меню
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    // версия кита для витрины (бейдж, страница «Установка», имя архива пакета)
    __KIT_VERSION__: JSON.stringify(versionOf("packages/ui")),
    // версии @mgc/tokens и пакетов Vue — в командах на странице «Установка»
    __TOKENS_VERSION__: JSON.stringify(versionOf("packages/tokens")),
    __VUE_VERSIONS__: JSON.stringify({ vue3: versionOf("packages/ui-vue"), vue2: versionOf("packages/ui-vue2") }),
    // коммит сборки и есть ли несохранённые правки — в панели «Что нового»
    __COMMIT__: JSON.stringify({ hash: git("rev-parse --short HEAD"), date: git("log -1 --format=%cI"), dirty: git("status --porcelain") !== "" }),
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
