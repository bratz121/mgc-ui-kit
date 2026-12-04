/* Тестовая страница моста: tests/fixture → fixture-dist (её проверяют tests/e2e). */
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

import { aliases } from "./aliases"

export default defineConfig({
  root: "tests/fixture",
  plugins: [vue(), tailwindcss()],
  resolve: { alias: aliases(resolve(import.meta.dirname, "../ui-vue/src/index.ts")) },
  preview: { port: 4175 },
  // сборка для разработки: нужны предупреждения обоих Vue
  define: { "process.env.NODE_ENV": '"development"' },
  build: { outDir: "../../fixture-dist", emptyOutDir: true, minify: false },
})
