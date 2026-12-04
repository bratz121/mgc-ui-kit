/*
 * Проверка установки: архивы @mgc/tokens и @mgc/ui-vue (npm pack) ставятся в чистое приложение Vue 3 + Vite,
 * оно собирается, и на нём проходят те же автотесты (tests/e2e) — все страницы витрины, светлая и тёмная темы, axe.
 *
 *   npm run test:consumer                 — оба варианта CSS
 *   node scripts/check-consumer.mjs tailwind   — только проект на Tailwind v4 (@mgc/ui-vue/theme.css)
 *   node scripts/check-consumer.mjs styles     — только без Tailwind (@mgc/ui-vue/styles.css)
 *
 * Перед запуском: npm run build:tokens в mgc-ui/ (dist @mgc/tokens) и npm run build здесь.
 * Приложение создаётся во временной папке и удаляется после проверки.
 */
import { execSync, spawn } from "node:child_process"
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")
const KIT = resolve(ROOT, "../..")
const PACKS = join(KIT, "dist-pack")
const PORT = 4300
const modes = process.argv[2] ? [process.argv[2]] : ["tailwind", "styles"]
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, FORCE_COLOR: "0" } })
const ver = (name) => JSON.parse(readFileSync(join(ROOT, "node_modules", ...name.split("/"), "package.json"), "utf-8")).version

/* ── Архивы ─────────────────────────────────────────────────────────────── */
mkdirSync(PACKS, { recursive: true })
for (const f of readdirSync(PACKS)) if (/^mgc-(tokens|ui-vue)-.*\.tgz$/.test(f)) rmSync(join(PACKS, f))
run(`npm pack --pack-destination "${PACKS}"`, join(KIT, "packages/tokens"))
run(`npm pack --pack-destination "${PACKS}"`, ROOT)
const tgz = readdirSync(PACKS)
const tokensTgz = join(PACKS, tgz.find((f) => /^mgc-tokens-\d/.test(f)))
const vueTgz = join(PACKS, tgz.find((f) => /^mgc-ui-vue-\d/.test(f)))

for (const mode of modes) {
  console.log(`\n━━ Чистое приложение Vue 3 + Vite · CSS: ${mode === "tailwind" ? "Tailwind v4 + @mgc/ui-vue/theme.css" : "@mgc/ui-vue/styles.css"} ━━`)
  const app = mkdtempSync(join(tmpdir(), `mgc-vue-app-${mode}-`))
  try {
    writeFileSync(
      join(app, "package.json"),
      JSON.stringify(
        {
          name: "mgc-vue-consumer",
          private: true,
          type: "module",
          scripts: { build: "vite build", preview: `vite preview --port ${PORT} --strictPort` },
          dependencies: {
            vue: `^${ver("vue")}`,
            "@mgc/tokens": `file:${tokensTgz.replaceAll("\\", "/")}`,
            "@mgc/ui-vue": `file:${vueTgz.replaceAll("\\", "/")}`,
            "@lucide/vue": `^${ver("@lucide/vue")}`,
            "@tanstack/vue-table": `^${ver("@tanstack/vue-table")}`,
            vccs: ver("vccs"),
          },
          devDependencies: {
            vite: `^${ver("vite")}`,
            "@vitejs/plugin-vue": `^${ver("@vitejs/plugin-vue")}`,
            // Tailwind нужен в обоих вариантах: страницы витрины размечены его классами (сетки, отступы).
            // В варианте styles он собирает только разметку самого приложения — классы компонентов берутся из styles.css.
            tailwindcss: `^${ver("tailwindcss")}`,
            "@tailwindcss/vite": `^${ver("@tailwindcss/vite")}`,
          },
        },
        null,
        2
      )
    )
    writeFileSync(
      join(app, "vite.config.js"),
      `import tailwindcss from "@tailwindcss/vite"\nimport vue from "@vitejs/plugin-vue"\nimport { defineConfig } from "vite"\nexport default defineConfig({ plugins: [vue(), tailwindcss()] })\n`
    )
    writeFileSync(
      join(app, "index.html"),
      readFileSync(join(ROOT, "showcase/index.html"), "utf-8").replace("./main.ts", "/src/main.js").replace("— витрина", "— проверка установки")
    )
    mkdirSync(join(app, "src"))
    if (mode === "tailwind") writeFileSync(join(app, "src/style.css"), `@import "tailwindcss";\n@import "@mgc/ui-vue/theme.css";\n@source "./";\n@source "../examples";\n`)
    writeFileSync(
      join(app, "src/main.js"),
      readFileSync(join(ROOT, "showcase/main.ts"), "utf-8").replace('import App from "./App.vue"', 'import App from "./Demo.vue"')
    )
    // Та же витрина (Demo.vue + pages/): импорт "@mgc/ui-vue" теперь — установленный архив
    copyFileSync(join(ROOT, "showcase/Demo.vue"), join(app, "src/Demo.vue"))
    cpSync(join(ROOT, "showcase/pages"), join(app, "src/pages"), { recursive: true })
    cpSync(join(ROOT, "examples"), join(app, "examples"), { recursive: true })

    run("npm install --no-audit --no-fund --loglevel=error", app)
    if (mode === "styles") writeFileSync(join(app, "src/style.css"), stylesModeCss(app))
    run("npm run build", app)

    const preview = spawn("npm run preview", { cwd: app, shell: true, stdio: "ignore" })
    try {
      await waitFor(`http://localhost:${PORT}`)
      execSync("npx playwright test", { cwd: ROOT, stdio: "inherit", env: { ...process.env, MGC_BASE_URL: `http://localhost:${PORT}` } })
    } finally {
      killTree(preview)
    }
    console.log(`✓ ${mode}: архивы установлены, приложение собрано, автотесты пройдены`)
  } finally {
    rmSync(app, { recursive: true, force: true })
  }
}

/*
 * Вариант без Tailwind: компоненты кита — только из готового styles.css.
 * Страницы витрины размечены классами Tailwind (сетки, отступы) — это стили самого приложения, их собирает Tailwind
 * приложения, но без классов, которые уже есть в styles.css (@source not inline). Иначе две сборки перебивают друг друга:
 * flex-col приложения отменил бы sm:flex-row кита. Код пакета Tailwind приложения не сканирует (source(none) + @source "./").
 */
function stylesModeCss(app) {
  const kit = readFileSync(join(app, "node_modules/@mgc/ui-vue/dist/styles.css"), "utf-8")
  const classes = new Set()
  // имена классов из селекторов: .sm\:flex-row → sm:flex-row
  for (const m of kit.matchAll(/\.((?:\\.|[\w-])+)/g)) classes.add(m[1].replace(/\\(.)/g, "$1"))
  const list = [...classes].filter((c) => !c.includes('"')).join(" ")
  // Слой app объявлен после слоёв styles.css — классы приложения (max-lg:hidden) сильнее классов кита на том же элементе
  return `@import "@mgc/ui-vue/styles.css";
/* Разметка самой витрины — стили приложения, без классов кита */
@import "tailwindcss/theme.css" layer(app-theme);
@import "tailwindcss/utilities.css" layer(app) source(none);
@theme inline {
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-card: var(--card);
  --color-foreground: var(--foreground);
  --color-module-strong: var(--module-strong);
  --color-destructive-soft: var(--destructive-soft);
  --color-destructive: var(--destructive);
}
@source "./";
@source "../examples";
@source not inline("${list}");
`
}

async function waitFor(url, ms = 60_000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return
    } catch {
      /* ещё не поднялся */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(`Сервер ${url} не ответил за ${ms / 1000} с`)
}

function killTree(child) {
  if (process.platform === "win32") {
    try {
      execSync(`taskkill /pid ${child.pid} /t /f`, { stdio: "ignore" })
    } catch {
      /* уже завершён */
    }
  } else child.kill("SIGTERM")
}
