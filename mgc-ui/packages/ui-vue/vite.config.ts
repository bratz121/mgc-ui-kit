/*
 * Витрина @mgc/ui-vue (showcase/) — для разработки и автотестов.
 *   npm run dev            — витрина на http://localhost:5174
 *   npm run build:showcase — сборка в showcase-dist/ (её проверяют tests/e2e)
 */
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

export default defineConfig({
  root: "showcase",
  base: "./",
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      "@mgc/ui-vue": resolve(import.meta.dirname, "src/index.ts"),
      "@kit": resolve(import.meta.dirname, "../../src"),
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  server: { port: 5174 },
  preview: { port: 4174 },
  build: { outDir: "../showcase-dist", emptyOutDir: true },
})
