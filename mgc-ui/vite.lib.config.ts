/*
 * Сборка библиотеки @mgc/ui → packages/ui/dist.
 * Запуск: npm run build:lib (сначала генерирует assets.ts, src/lib/index.ts и @mgc/tokens).
 *
 * JS: ES-модули + типы, по файлу на модуль (preserveModules) — сборщик проекта берёт только то, что импортировано.
 *     Все зависимости внешние (ставятся вместе с пакетом, не дублируются в бандле).
 * Картинки платформы: отдельные PNG/SVG в dist/assets/platform, в коде — new URL(…, import.meta.url).
 *     Vite, webpack 5 и Next.js сами копируют их в сборку проекта и подставляют адрес.
 * CSS: styles.css — готовые стили всех компонентов (Tailwind уже скомпилирован).
 */
import { readFileSync } from "node:fs"
import { posix, relative, resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import dts from "vite-plugin-dts"

// @ts-expect-error — генератор на JS без типов
import { platformAssets } from "./scripts/build-assets.mjs"

const pkg = JSON.parse(readFileSync(resolve(import.meta.dirname, "packages/ui/package.json"), "utf-8"))
const external = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})]
const isExternal = (id: string) => external.some((dep) => id === dep || id.startsWith(`${dep}/`))

const ASSETS_MODULE = resolve(import.meta.dirname, "src/components/platform/assets.ts").replaceAll("\\", "/")
const ASSETS_DIR = resolve(import.meta.dirname, "src/assets/platform")
const MARK = "__MGC_PLATFORM_ASSET__"

/**
 * В исходниках assets.ts — data-URI (так их раздаёт реестр shadcn). В пакете вместо них — файлы:
 * модуль подменяется метками, файлы выпускаются как ресурсы, а после всех преобразований Vite
 * метки становятся new URL("../../assets/platform/x.png", import.meta.url).href.
 * Подменяем в renderChunk, иначе Vite в режиме библиотеки снова встроил бы картинки в base64.
 */
function platformAssetFiles(): Plugin {
  const files = new Map<string, string>() // id → путь в dist
  return {
    name: "mgc-platform-asset-files",
    load(id) {
      if (id.replaceAll("\\", "/") !== ASSETS_MODULE) return
      const lines = ["// Картинки платформы — файлы в dist/assets/platform (vite.lib.config.ts)."]
      for (const [name, path] of platformAssets() as [string, string][]) {
        const fileName = posix.join("assets/platform", relative(ASSETS_DIR, path).replaceAll("\\", "/"))
        files.set(name, fileName)
        this.emitFile({ type: "asset", fileName, source: readFileSync(path) })
        lines.push(`export const ${name} = "${MARK}${name}"`)
      }
      return lines.join("\n")
    },
    renderChunk(code, chunk) {
      if (!code.includes(MARK)) return
      const from = posix.dirname(chunk.fileName)
      return code.replace(new RegExp(`"${MARK}(\\w+)"`, "g"), (_, name: string) => {
        const file = files.get(name)
        if (!file) throw new Error(`Нет файла для ${name}`)
        const rel = posix.relative(from, file)
        return `new URL(${JSON.stringify(rel.startsWith(".") ? rel : `./${rel}`)}, import.meta.url).href`
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    platformAssetFiles(),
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
      cssFileName: "styles",
    },
    rolldownOptions: {
      external: isExternal,
      output: {
        // По файлу на модуль: dist/lib/index.js, dist/components/ui/button.js …
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        // Сборщик убирает "use client" из исходников — возвращаем метку каждому модулю,
        // иначе серверные страницы Next.js (App Router) падают на импорте компонентов.
        banner: '"use client";',
      },
    },
  },
})
