/*
 * Сборка библиотеки @mgc/ui → packages/ui/dist.
 * Запуск: npm run build:lib (сначала генерирует assets.ts и src/lib/index.ts, потом — темы и токены).
 *
 * JS: ES-модуль + типы, все зависимости внешние (ставятся вместе с пакетом, не дублируются в бандле).
 * CSS: styles.css — готовые стили всех компонентов (Tailwind уже скомпилирован).
 */
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import dts from "vite-plugin-dts"

const pkg = JSON.parse(readFileSync(resolve(import.meta.dirname, "packages/ui/package.json"), "utf-8"))
const external = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})]
const isExternal = (id: string) => external.some((dep) => id === dep || id.startsWith(`${dep}/`))

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      entryRoot: "src",
      include: ["src/lib", "src/components", "src/hooks"],
      exclude: ["src/showcase", "src/App.tsx", "src/main.tsx"],
    }),
  ],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "./src") },
  },
  publicDir: false,
  build: {
    outDir: "packages/ui/dist",
    emptyOutDir: true,
    copyPublicDir: false,
    sourcemap: false,
    lib: {
      entry: resolve(import.meta.dirname, "src/lib/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
      cssFileName: "styles",
    },
    rolldownOptions: {
      external: isExternal,
      // Сборщик убирает "use client" из исходников при склейке в один файл — возвращаем метку всему пакету,
      // иначе серверные страницы Next.js (App Router) падают на импорте компонентов.
      output: { banner: '"use client";' },
    },
  },
})
