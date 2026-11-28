/*
 * Проверка установки: архивы @mgc/ui и @mgc/ui-vue (npm pack) ставятся в чистое приложение Vue 3 + Vite,
 * оно собирается, и на нём проходят те же автотесты (tests/e2e) — светлая и тёмная темы, axe.
 *
 *   npm run test:consumer                 — оба варианта CSS
 *   node scripts/check-consumer.mjs tailwind   — только проект на Tailwind v4 (@mgc/ui-vue/theme.css)
 *   node scripts/check-consumer.mjs styles     — только без Tailwind (@mgc/ui-vue/styles.css)
 *
 * Перед запуском: npm run build:lib в mgc-ui/ (dist @mgc/ui) и npm run build здесь.
 * Приложение создаётся во временной папке и удаляется после проверки.
 */
import { execSync, spawn } from "node:child_process"
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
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
for (const f of readdirSync(PACKS)) if (/^mgc-ui(-vue)?-.*\.tgz$/.test(f)) rmSync(join(PACKS, f))
run(`npm pack --pack-destination "${PACKS}"`, join(KIT, "packages/ui"))
run(`npm pack --pack-destination "${PACKS}"`, ROOT)
const tgz = readdirSync(PACKS)
const uiTgz = join(PACKS, tgz.find((f) => /^mgc-ui-\d/.test(f)))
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
            "@mgc/ui": `file:${uiTgz.replaceAll("\\", "/")}`,
            "@mgc/ui-vue": `file:${vueTgz.replaceAll("\\", "/")}`,
            "@lucide/vue": `^${ver("@lucide/vue")}`,
            "@tanstack/vue-table": `^${ver("@tanstack/vue-table")}`,
          },
          devDependencies: {
            vite: `^${ver("vite")}`,
            "@vitejs/plugin-vue": `^${ver("@vitejs/plugin-vue")}`,
            ...(mode === "tailwind" ? { tailwindcss: `^${ver("tailwindcss")}`, "@tailwindcss/vite": `^${ver("@tailwindcss/vite")}` } : {}),
          },
        },
        null,
        2
      )
    )
    writeFileSync(
      join(app, "vite.config.js"),
      mode === "tailwind"
        ? `import tailwindcss from "@tailwindcss/vite"\nimport vue from "@vitejs/plugin-vue"\nimport { defineConfig } from "vite"\nexport default defineConfig({ plugins: [vue(), tailwindcss()] })\n`
        : `import vue from "@vitejs/plugin-vue"\nimport { defineConfig } from "vite"\nexport default defineConfig({ plugins: [vue()] })\n`
    )
    writeFileSync(
      join(app, "index.html"),
      readFileSync(join(ROOT, "showcase/index.html"), "utf-8").replace("./main.ts", "/src/main.js").replace("— витрина", "— проверка установки")
    )
    mkdirSync(join(app, "src"))
    writeFileSync(
      join(app, "src/style.css"),
      mode === "tailwind" ? `@import "tailwindcss";\n@import "@mgc/ui-vue/theme.css";\n@source "./";\n` : `@import "@mgc/ui-vue/styles.css";\n`
    )
    writeFileSync(
      join(app, "src/main.js"),
      readFileSync(join(ROOT, "showcase/main.ts"), "utf-8").replace('import App from "./App.vue"', 'import App from "./Demo.vue"')
    )
    // Тот же Demo.vue, что на витрине: импорт "@mgc/ui-vue" теперь — установленный архив
    copyFileSync(join(ROOT, "showcase/Demo.vue"), join(app, "src/Demo.vue"))

    run("npm install --no-audit --no-fund --loglevel=error", app)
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
