/*
 * Сборка @mgc/ui-vue2 → dist/{index,charts,icons}.js.
 * Внутри пакета всё, что нужно киту: Vue 3, Reka UI, графики, значки. Снаружи — только vue (2.7) проекта.
 * Компоненты берутся из изолированной сборки @mgc/ui-vue (классы с приставкой mgc:) — все проекты на Vue 2 с Vuetify.
 */
import { resolve } from "node:path"
import { defineConfig } from "vite"

import { aliases } from "./aliases"

const entry = (name: string) => resolve(import.meta.dirname, `src/generated/${name}.ts`)

export default defineConfig({
  resolve: { alias: aliases(resolve(import.meta.dirname, "../ui-vue/dist/isolated.js")) },
  define: {
    "process.env.NODE_ENV": '"production"',
    __VUE_OPTIONS_API__: "true", // нужен сторонним компонентам на Options API
    __VUE_PROD_DEVTOOLS__: "false",
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
  },
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2020", // webpack 5 и babel из Vue CLI 5
    minify: false,
    lib: {
      entry: { index: entry("index"), charts: entry("charts"), icons: entry("icons") },
      formats: ["es"],
      fileName: (_, name) => `${name}.js`,
      cssFileName: "sonner",
    },
    rolldownOptions: {
      external: ["vue2"],
      output: {
        paths: { vue2: "vue" },
        // Каждый модуль — отдельный файл: webpack проекта выбросит неиспользуемые значки и компоненты.
        preserveModules: true,
        // npm не кладёт в архив папки node_modules, поэтому зависимости лежат в vendor
        entryFileNames: (chunk) => {
          const name = chunk.name.replaceAll("\\", "/")
          if (chunk.isEntry && ["index", "charts", "icons"].includes(name)) return `${name}.js`
          return `lib/${name.replace(/^.*node_modules\//, "vendor/").replace(/[^\w/.-]/g, "_").replace(/^\.+\/?/, "").replace(/\.(js|mjs)$/, "")}.js`
        },
      },
    },
  },
})
