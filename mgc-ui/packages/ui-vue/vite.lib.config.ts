/*
 * Сборка библиотеки @mgc/ui-vue → dist/index.js + типы.
 * Все зависимости и @mgc/ui — внешние. Данные модулей и картинки меню (data-URI)
 * берутся из исходников кита (src/components/platform/modules.ts, assets.ts) и попадают в бандл —
 * в пакете их не копируют руками.
 * CSS собирает scripts/build-css.mjs.
 */
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"
import dts from "vite-plugin-dts"

const pkg = JSON.parse(readFileSync(resolve(import.meta.dirname, "package.json"), "utf-8"))
const external = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})]
const isExternal = (id: string) => external.some((dep) => id === dep || id.startsWith(`${dep}/`))

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: "./tsconfig.json",
      include: ["src"],
      processor: "vue",
      // Типы кладём с путями от mgc-ui/: modules.ts и assets.ts живут в src/ кита, а не в пакете
      entryRoot: "../..",
      outDirs: "dist/types",
    }),
  ],
  resolve: {
    alias: {
      "@kit": resolve(import.meta.dirname, "../../src"),
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    // имена не сокращаем: по cn() и cva() scripts/isolate.mjs находит классы; код сожмёт сборка проекта
    minify: false,
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rolldownOptions: { external: isExternal },
  },
})
