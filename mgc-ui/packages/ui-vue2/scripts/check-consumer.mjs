/*
 * Проверка установки: собирает архивы, ставит их в чистый проект «как у нас» (Vue 2.7 + Vuetify 2 + Vue CLI 5,
 * tests/consumer), собирает его webpack 5 и проверяет в браузере:
 *   кит работает рядом с Vuetify, стили Vuetify не меняются, список кита открывается поверх v-dialog.
 *
 *   npm run test:consumer            — папка проекта удаляется после проверки
 *   npm run test:consumer -- --keep  — оставить папку (путь печатается)
 */
import assert from "node:assert/strict"
import { execSync } from "node:child_process"
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { extname, join, resolve } from "node:path"

import { chromium } from "@playwright/test"

const ROOT = resolve(import.meta.dirname, "..")
const dir = mkdtempSync(join(tmpdir(), "mgc-vue2-"))
const run = (cmd, cwd = dir) => execSync(cmd, { cwd, stdio: ["ignore", "ignore", "inherit"], env: { ...process.env, NODE_USE_ENV_PROXY: "1" } })

let server
let browser
try {
  console.log("1. Архивы")
  for (const pkg of [ROOT, resolve(ROOT, "../tokens")]) run(`npm pack --silent --pack-destination "${dir}"`, pkg)
  console.log("2. Чистый проект: Vue 2.7, Vuetify 2, Vue CLI 5")
  cpSync(join(ROOT, "tests/consumer"), dir, { recursive: true })
  const archives = readdirSync(dir).filter((f) => f.endsWith(".tgz"))
  run("npm install --no-audit --no-fund --silent")
  run(`npm install --no-audit --no-fund --silent ${archives.map((f) => `./${f}`).join(" ")}`)
  console.log("3. Сборка webpack 5")
  run("npx vue-cli-service build")

  console.log("4. Браузер")
  const dist = join(dir, "dist")
  const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" }
  server = createServer((req, res) => {
    let file = join(dist, decodeURIComponent(new URL(req.url, "http://x").pathname))
    if (!existsSync(file) || statSync(file).isDirectory()) file = join(dist, "index.html")
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file))
  })
  await new Promise((ok) => server.listen(0, ok))

  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1200, height: 1500 } })
  const errors = []
  page.on("console", (m) => /error|warning/.test(m.type()) && errors.push(m.text()))
  page.on("pageerror", (e) => errors.push(String(e)))
  await page.goto(`http://localhost:${server.address().port}/`)
  await page.locator("tbody tr").first().waitFor()
  const css = (selector, ...props) =>
    page.locator(selector).first().evaluate((el, names) => names.map((n) => getComputedStyle(el)[n]), props)
  const text = (selector) => page.locator(selector).first().innerText()

  // Кит: размеры и цвета не сбиты правилами Vuetify («*», «.v-application a», .flex, .rounded-lg)
  assert.deepEqual(await css("[data-t=btn]", "paddingLeft", "height", "fontSize"), ["8px", "32px", "14px"])
  assert.notEqual((await css("[data-t=btn]", "backgroundColor"))[0], "rgba(0, 0, 0, 0)", "у основной кнопки есть фон")
  assert.match((await css("[data-t=btn]", "fontFamily"))[0], /IBM Plex Sans/)
  assert.equal((await css("[data-t=btn-link]", "color"))[0], (await css("[data-t=card-title]", "color"))[0], "ссылка-кнопка — цвет текста кита")
  assert.equal((await css("[data-t=card-content]", "paddingLeft"))[0], "16px")
  assert.equal((await css("[data-t=icon]", "width"))[0], "16px")

  // Vuetify: свои классы с теми же именами не изменились
  assert.deepEqual(await css(".own-flex", "display", "maxWidth"), ["block", "50%"])
  assert.deepEqual(await css(".own-round", "borderTopLeftRadius", "paddingLeft"), ["8px", "12px"])
  assert.deepEqual(await css(".own-btn", "height", "textTransform"), ["36px", "uppercase"])

  // Поведение
  await page.locator("[data-t=btn]").click()
  assert.equal(await text("[data-t=card-title]"), "Заявка 2")
  await page.locator("[data-t=input]").fill("Кран")
  assert.equal(await text("[data-t=own-p]"), "Кран")
  await page.locator("tbody tr").first().click()
  assert.equal(await text("#opened"), "ЗН-1")
  await page.click("#add-row") // push в массив Vue 2
  assert.equal(await page.locator("tbody tr").count(), 3)
  assert.match(await page.locator(".v-charts-x-axis").first().textContent(), /ПнВтСр/)
  assert.equal(await page.locator("[data-slot=bottom-nav] svg").count(), 2, "значки, переданные пропсом")
  await page.click("#theme")
  assert.equal(await text("#theme"), "тема: dark")
  await page.click("#theme")
  await page.click("#toast")
  await page.getByText("Готово", { exact: true }).waitFor()

  // Список кита — поверх окна Vuetify
  await page.getByRole("button", { name: "Окно Vuetify" }).click()
  await page.getByRole("combobox", { name: "Размер" }).click()
  await page.getByRole("option", { name: "Большой" }).click()
  assert.equal(await text("[role=combobox][aria-label=Размер]"), "Большой")

  assert.deepEqual(errors, [])
  const size = readdirSync(join(dist, "js")).reduce((s, f) => s + statSync(join(dist, "js", f)).size, 0)
  console.log(`Готово: кит работает рядом с Vuetify 2. JS проекта целиком — ${(size / 1024).toFixed(0)} КБ без сжатия`)
} finally {
  await browser?.close()
  server?.close()
  if (process.argv.includes("--keep")) console.log(dir)
  else rmSync(dir, { recursive: true, force: true })
}
