/*
 * Примеры Vue для основной витрины → public/vue-examples/:
 *   vue3/index.js, vue2/index.js — mount(id, элемент): запускает пример на настоящей Vue 3 или Vue 2.7
 *   vue3/code.json, vue2/code.json — код примеров; показывается ровно то, что запущено
 *   styles.css — изолированные стили (классы mgc:): не пересекаются со стилями React-витрины
 * Нужны собранные packages/ui-vue и packages/ui-vue2.
 *
 *   npm run build:vue-examples           — собрать пакеты Vue и примеры
 *   node scripts/build-vue-examples.mjs  — только примеры (пакеты уже собраны)
 */
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

import { toVue2 } from "../packages/ui-vue2/scripts/to-vue2.mjs"

const ROOT = resolve(import.meta.dirname, "..")
const VUE3 = join(ROOT, "packages/ui-vue")
const VUE2 = join(ROOT, "packages/ui-vue2")
const EXAMPLES = join(VUE3, "examples")
const OUT = join(ROOT, "public/vue-examples")

for (const file of [join(VUE3, "dist/isolated.js"), join(VUE2, "dist/index.js")]) {
  if (!existsSync(file)) {
    console.error(`Нет ${file} — выполните npm run build:vue-examples`)
    process.exit(1)
  }
}
const load = async (dir, name) => (await import(pathToFileURL(createRequire(join(dir, "package.json")).resolve(name)).href)).default
const { classesOf, isolateCss, isolateJs } = await import(pathToFileURL(join(VUE3, "scripts/isolate.mjs")).href)
const vue3Plugin = await load(VUE3, "@vitejs/plugin-vue")
const vue2Plugin = await load(VUE2, "@vitejs/plugin-vue2")
const { build } = await import(pathToFileURL(join(VUE3, "node_modules/vite/dist/node/index.js")).href)
const vue2Compiler = createRequire(join(VUE2, "package.json"))("vue2/compiler-sfc")

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

/* ── Стили: классы кита и примеров ──────────────────────────────────────── */
const tmp = mkdtempSync(join(VUE3, ".tmp-css-"))
let names
try {
  const unix = (p) => p.replaceAll("\\", "/")
  const theme = readFileSync(join(VUE3, "node_modules/@mgc/tokens/dist/theme.css"), "utf-8")
    .replace(/^@import "\.\/fonts\.css";\s*$/m, "")
    .replace(/^@source "\.\/index\.js";\s*$/m, "")
  writeFileSync(join(tmp, "theme.css"), theme)
  writeFileSync(
    join(tmp, "in.css"),
    `@import "tailwindcss/theme.css";\n@import "./theme.css";\n@source "${unix(join(VUE3, "dist/index.js"))}";\n@source "${unix(EXAMPLES)}";\n:root {\n  @tailwind utilities source(none);\n}\n`
  )
  execFileSync(process.execPath, [join(VUE3, "node_modules/@tailwindcss/cli/dist/index.mjs"), "-i", join(tmp, "in.css"), "-o", join(tmp, "out.css")], {
    cwd: VUE3,
    stdio: "ignore",
  })
  const css = readFileSync(join(tmp, "out.css"), "utf-8")
  names = classesOf(css)
  const sonner = readFileSync(join(VUE3, "node_modules/vue-sonner/lib/index.css"), "utf-8")
  writeFileSync(join(OUT, "styles.css"), isolateCss(css, names) + sonner)
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

/* ── Примеры ────────────────────────────────────────────────────────────── */
const isExample = (id) => id.replaceAll("\\", "/").includes("/ui-vue/examples/") && id.includes(".vue")
/** Классы разметки примера — с той же приставкой, что у кита: class="w-full" должен заменить класс кита. */
const prefixClasses = {
  name: "mgc-prefix-example-classes",
  enforce: "post",
  transform(code, id) {
    return isExample(id) && !/type=style/.test(id) ? { code: isolateJs(code, names, { helper: false, loose: false }).code, map: null } : null
  },
}
const dep = (dir, name) => resolve(dir, "node_modules", name)
const common = (outDir, entry) => ({
  configFile: false,
  root: ROOT,
  logLevel: "error",
  publicDir: false,
  define: {
    "process.env.NODE_ENV": '"production"',
    __VUE_OPTIONS_API__: "true",
    __VUE_PROD_DEVTOOLS__: "false",
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
  },
  build: { outDir, emptyOutDir: false, cssCodeSplit: false, lib: { entry, formats: ["es"], fileName: () => "index.js" }, minify: true },
})

await build({
  ...common(join(OUT, "vue3"), join(EXAMPLES, "runtime.ts")),
  plugins: [vue3Plugin(), prefixClasses],
  resolve: {
    alias: [
      { find: "@mgc/ui-vue", replacement: join(VUE3, "dist/isolated.js") },
      { find: /^vue$/, replacement: dep(VUE3, "vue/dist/vue.runtime.esm-bundler.js") },
    ],
  },
})

await build({
  ...common(join(OUT, "vue2"), join(VUE2, "examples/runtime.js")),
  plugins: [
    {
      name: "mgc-to-vue2",
      enforce: "pre",
      load: (id) => (isExample(id) && !id.includes("?") ? toVue2(readFileSync(id, "utf-8")) : null),
    },
    vue2Plugin({ compiler: vue2Compiler }),
    prefixClasses,
  ],
  resolve: {
    alias: [
      { find: /^@mgc\/ui-vue2\/(charts|icons)$/, replacement: join(VUE2, "dist/$1.js") },
      { find: /^@mgc\/ui-vue2$/, replacement: join(VUE2, "dist/index.js") },
      { find: /^vue2?$/, replacement: dep(VUE2, "vue2/dist/vue.runtime.esm.js") },
    ],
  },
})

/* ── Код примеров и проверка списка ─────────────────────────────────────── */
const meta = JSON.parse(readFileSync(join(EXAMPLES, "meta.json"), "utf-8"))
const listed = Object.entries(meta).flatMap(([page, list]) => list.map(([name]) => `${page}/${name}`))
const files = readdirSync(EXAMPLES, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(join(EXAMPLES, d.name)).map((f) => `${d.name}/${f.replace(".vue", "")}`))
const problems = [...files.filter((f) => !listed.includes(f)).map((f) => `нет в meta.json: ${f}`), ...listed.filter((f) => !files.includes(f)).map((f) => `нет файла: ${f}`)]
if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
const code = { vue3: {}, vue2: {} }
for (const id of listed) {
  const source = readFileSync(join(EXAMPLES, `${id}.vue`), "utf-8").replaceAll("\r\n", "\n")
  code.vue3[id] = source.trim()
  code.vue2[id] = toVue2(source).trim()
}
for (const v of ["vue3", "vue2"]) writeFileSync(join(OUT, v, "code.json"), JSON.stringify(code[v]))
console.log(`public/vue-examples: примеров ${listed.length}, классов ${names.size}`)
