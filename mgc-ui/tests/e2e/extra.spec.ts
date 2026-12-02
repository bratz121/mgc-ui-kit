import { expect, test, type Page } from "@playwright/test"

import { addFiles, cleanNumber, meterParts, normalizeTime, parseNumber, rangeError, stepNumber, stepTime, treeRows } from "../../src/components/mgc/logic"
import { collectErrors, openPage } from "./helpers"

/* Компоненты 0.13.0: логика и одинаковое поведение в React, Vue 3 и Vue 2. */

test.describe("логика", () => {
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "достаточно одного прогона"))

  test("числа: разделители, неоднозначный ввод, шаг без хвостов, границы не подменяют значение", () => {
    expect(cleanNumber("1 284.5", 1, false)).toBe("1284,5")
    expect(cleanNumber("1.234,5", 2, false)).toBeNull()
    expect(cleanNumber("12,345", 2, false)).toBeNull()
    expect(cleanNumber("1,5", 0, false)).toBeNull()
    expect(cleanNumber("-5", 0, false)).toBeNull()
    expect(cleanNumber("−5", 0, true)).toBe("-5")
    expect([parseNumber(""), parseNumber("-"), parseNumber("12,"), parseNumber("0,5")]).toEqual([null, undefined, 12, 0.5])
    expect(stepNumber(0.1, 0.2)).toBe(0.3)
    expect(stepNumber(9.95, 0.1, 0, 10)).toBe(10)
    expect(stepNumber(null, 1, 5)).toBe(5)
    expect(rangeError(500, 0, 100, "бар")).toBe("Допустимо от 0 до 100 бар")
    expect([rangeError(null, 0, 1), rangeError(0, 0, 1), rangeError(1, 0, 1)]).toEqual([null, null, null])
  })

  test("время: краткая запись, невозможное время, переход через полночь", () => {
    expect(["8", "805", "8:5", "2359", "", "24", "2460", "1275"].map(normalizeTime)).toEqual(["08:00", "08:05", "08:05", "23:59", "", null, null, null])
    expect(stepTime("23:58", 5)).toBe("00:03")
    expect(stepTime("00:00", -5)).toBe("23:55")
  })

  test("файлы: тип, размер, повторы, предел и замена одного файла", () => {
    const f = (name: string, type: string, size = 10) => new File([new Uint8Array(size)], name, { type, lastModified: 1 })
    const rules = { accept: "image/*,.PDF", multiple: true, maxSize: 100, maxFiles: 2 }
    const a = addFiles([], [f("a.jpg", "image/jpeg"), f("b.pdf", ""), f("c.exe", "application/x-msdownload"), f("d.png", "image/png", 101), f("a.jpg", "image/jpeg"), f("e.png", "image/png")], rules)
    expect(a.files.map((x) => x.name)).toEqual(["a.jpg", "b.pdf"])
    expect(a.errors).toHaveLength(4)
    const one = addFiles([f("old.jpg", "image/jpeg")], [f("new.jpg", "image/jpeg"), f("extra.jpg", "image/jpeg")], {})
    expect(one.files.map((x) => x.name)).toEqual(["new.jpg"])
    expect(one.errors).toHaveLength(1)
    // неподходящий файл не стирает выбранный
    expect(addFiles([f("old.jpg", "image/jpeg")], [f("x.exe", "")], { accept: "image/*" }).files[0].name).toBe("old.jpg")
  })

  test("дерево и доли: путь к совпадению, ветка целиком, сумма больше целого, ноль", () => {
    const nodes = [{ id: "a", label: "Цех", children: [{ id: "b", label: "Пресс" }, { id: "c", label: "Окраска" }] }]
    expect(treeRows(nodes, new Set(), "пресс").map((r) => [r.node.id, r.level, r.size])).toEqual([["a", 1, 1], ["b", 2, 1]])
    expect(treeRows(nodes, new Set(["a"]), "цех").map((r) => r.node.id)).toEqual(["a", "b", "c"])
    const m = (value: number, total?: number) => meterParts([{ id: "1", label: "1", value }, { id: "2", label: "2", value: 1 }], total).map((p) => p.percent)
    expect(m(199, 400)).toEqual(["50%", "< 1%"])
    expect(m(3, 2)).toEqual(["75%", "25%"])
    expect(meterParts([{ id: "1", label: "1", value: 0 }])[0].percent).toBe("0%")
  })
})

async function openIn(page: Page, framework: string, id: string) {
  await page.addInitScript((f) => localStorage.setItem("mgc-ui-framework", f), framework)
  await openPage(page, id)
}

for (const framework of ["react", "vue3", "vue2"]) {
  test(`${framework}: число — ввод, ошибка границы, кнопки, стрелки, пустое`, async ({ page }) => {
    const errors = collectErrors(page)
    await openIn(page, framework, "inputs")
    const qty = page.getByRole("spinbutton", { name: "Выпуск" })
    await expect(qty).toHaveValue(/^1\s284$/)
    await qty.click()
    await expect(qty).toHaveValue("1284")
    await qty.fill("12")
    await page.keyboard.type("a,5")
    await expect(qty).toHaveValue("125")
    await page.keyboard.press("ArrowUp")
    await page.keyboard.press("Shift+ArrowUp")
    await expect(page.getByText("Значение: 136", { exact: true })).toBeVisible()
    await qty.fill("")
    await expect(page.getByText("Значение: пусто")).toBeVisible()

    const pressure = page.getByRole("spinbutton", { name: "Давление" })
    const box = page.locator("[data-slot=number-input]").filter({ has: pressure })
    await pressure.fill("12.5")
    await pressure.blur()
    // введённое значение не подменяется границей
    await expect(pressure).toHaveValue("12,5")
    await expect(pressure).toHaveAttribute("aria-invalid", "true")
    await expect(box.getByRole("alert")).toHaveText("Допустимо от 0 до 10 бар")
    await expect(box.getByRole("button", { name: "Увеличить" })).toBeDisabled()
    // кнопка на границе недоступна, но поле с ошибкой не выглядит выключенным
    expect(await box.locator("[data-slot=input-group]").evaluate((el) => getComputedStyle(el).opacity)).toBe("1")
    await box.getByRole("button", { name: "Уменьшить" }).click()
    await expect(pressure).toHaveValue("10")
    await expect(box.getByRole("alert")).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test(`${framework}: время — краткая запись, незаконченный ввод, ошибка, стрелки`, async ({ page }) => {
    await openIn(page, framework, "inputs")
    const time = page.getByRole("textbox", { name: "Начало простоя" })
    await time.fill("14:0")
    await expect(page.getByText("Время: пусто")).toBeVisible()
    await time.fill("805")
    await time.blur()
    await expect(time).toHaveValue("08:05")
    await expect(page.getByText("Время: 08:05")).toBeVisible()
    await time.fill("2575")
    await time.blur()
    await expect(time).toHaveValue("2575")
    await expect(page.getByText("Введите время от 00:00 до 23:59")).toBeVisible()
    await expect(page.getByText("Время: пусто")).toBeVisible()
    await time.fill("23:58")
    await time.press("ArrowUp")
    await expect(time).toHaveValue("00:03")
  })

  test(`${framework}: файлы — выбор, проверка, перетаскивание, удаление`, async ({ page }) => {
    const errors = collectErrors(page)
    await openIn(page, framework, "inputs")
    const upload = page.locator("[data-slot=file-upload]")
    const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64")
    await upload.locator("input[type=file]").setInputFiles([
      { name: "фото.png", mimeType: "image/png", buffer: png },
      { name: "virus.exe", mimeType: "application/octet-stream", buffer: png },
    ])
    const list = upload.getByRole("list", { name: "Выбранные файлы" })
    await expect(list.getByRole("listitem")).toHaveCount(1)
    await expect.poll(() => list.locator("img").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1)
    await expect(upload.getByRole("alert")).toContainText("virus.exe")
    const data = await page.evaluateHandle(() => {
      const dt = new DataTransfer()
      dt.items.add(new File(["%PDF"], "акт.pdf", { type: "application/pdf" }))
      dt.items.add(new File(["x"], "заметка.txt", { type: "text/plain" }))
      return dt
    })
    await upload.locator("label").dispatchEvent("drop", { dataTransfer: data })
    await expect(list.getByRole("listitem")).toHaveCount(2)
    expect(await list.getByRole("listitem").first().evaluate((el) => getComputedStyle(el).borderBottomWidth)).toBe("1px")
    await expect(upload.getByRole("alert")).toContainText("заметка.txt")
    await list.getByRole("button", { name: "Убрать фото.png" }).click()
    await expect(list.getByRole("listitem")).toHaveText([/акт\.pdf/])
    await expect(upload.locator("input[type=file]")).toBeFocused()
    expect(errors).toEqual([])
  })

  test(`${framework}: карточка — прочерк, ноль, правка, проверка, сбой, отмена`, async ({ page }) => {
    await openIn(page, framework, "layout")
    const card = page.locator("[data-slot=description-list]")
    const item = (name: string) => card.locator("[data-slot=description-item]").filter({ has: page.locator("dt", { hasText: name }) })
    await expect(item("Закрыта")).toContainText("не указано")
    await expect(item("Простой").locator("dd")).toHaveText("0")
    expect(await card.locator("dl").evaluate((dl) => [...dl.children].every((c) => c.tagName === "DIV" && c.children[0].tagName === "DT" && c.children[1].tagName === "DD"))).toBe(true)

    const owner = item("Исполнитель")
    const view = owner.getByRole("button", { name: /изменить/ })
    const field = owner.getByRole("textbox", { name: "Исполнитель" })
    await view.click()
    await expect(field).toBeFocused()
    await field.fill(" ")
    await field.press("Enter")
    await expect(owner.getByRole("alert")).toHaveText("Укажите исполнителя")
    await field.fill("ошибка")
    await field.press("Enter")
    await expect(owner.getByRole("alert")).toHaveText("Не удалось сохранить. Повторите")
    await expect(field).toHaveValue("ошибка")
    await field.press("Escape")
    await expect(view).toContainText("Иванов И. И.")
    await expect(view).toBeFocused()
    await view.click()
    await field.fill("Петрова А. С.")
    // уход из поля ничего не сохраняет и не теряет
    await field.blur()
    await expect(field).toHaveValue("Петрова А. С.")
    await owner.getByRole("button", { name: "Сохранить" }).click()
    await expect(view).toContainText("Петрова А. С.")

    const note = item("Комментарий")
    await note.getByRole("button", { name: /изменить/ }).click()
    const area = note.getByRole("textbox")
    await area.fill("Первая строка")
    await area.press("Enter")
    await area.pressSequentially("вторая")
    await area.press("Control+Enter")
    await expect(note.getByRole("button")).toContainText("Первая строка\nвторая", { useInnerText: true })
  })

  test(`${framework}: копирование работает и без navigator.clipboard`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "достаточно desktop")
    await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }))
    await openIn(page, framework, "layout")
    await page.evaluate(() => {
      document.addEventListener("copy", () => {
        const el = document.activeElement as HTMLTextAreaElement
        ;(window as unknown as { copied: string }).copied = el.value.slice(el.selectionStart, el.selectionEnd)
      })
    })
    const button = page.getByRole("button", { name: "Копировать номер заявки" })
    await button.click()
    await expect(page.locator("[data-slot=copy-button]").getByRole("status")).toHaveText("Скопировано")
    expect(await page.evaluate(() => (window as unknown as { copied: string }).copied)).toBe("ЗН-2026-00481")
    await expect(button).toBeFocused()
    await expect(page.locator("[data-slot=copy-button] textarea")).toHaveCount(0)
  })

  test(`${framework}: дерево — клавиши, выбор, недоступный узел, поиск`, async ({ page }) => {
    await openIn(page, framework, "layout")
    const tree = page.getByRole("tree", { name: "Оборудование" })
    const node = (name: string) => tree.getByRole("treeitem", { name: new RegExp(name) })
    await expect(tree.locator("[tabindex='0']")).toHaveCount(1)
    await expect(node("ПР-114")).toHaveAttribute("aria-selected", "true")
    await node("ПР-114").focus()
    await page.keyboard.press("ArrowLeft")
    await expect(node("сборки №1")).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await expect(node("сборки №1")).toHaveAttribute("aria-expanded", "false")
    await expect(node("ПР-114")).toHaveCount(0)
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(page.getByText("Выбрано: gm-41")).toBeVisible()
    await page.keyboard.press("End")
    await page.keyboard.press("Enter")
    await node("Списанное").click({ force: true })
    await expect(page.getByText("Выбрано: gm-41")).toBeVisible()
    await page.getByRole("textbox", { name: "Поиск оборудования" }).fill("ко-03")
    await expect(tree.getByRole("treeitem")).toHaveText([/Липецк/, /Окраска/, /Камера КО-03/])
    await page.getByRole("textbox", { name: "Поиск оборудования" }).fill("нет такого")
    await expect(page.getByText("Ничего не найдено")).toBeVisible()
  })

  test(`${framework}: фото — просмотр, листание, масштаб, битый файл, возврат фокуса`, async ({ page }) => {
    await openIn(page, framework, "layout")
    const gallery = page.locator("[data-slot=image-gallery]")
    await gallery.scrollIntoViewIfNeeded()
    await expect(gallery.getByText("Не загрузилось")).toBeVisible()
    const first = gallery.getByRole("button", { name: "Открыть фото 1: Течь гидроцилиндра" })
    await first.click()
    const dialog = page.getByRole("dialog", { name: "Течь гидроцилиндра" })
    await expect(dialog).toBeVisible()
    await dialog.getByRole("button", { name: "Увеличить" }).click()
    await expect(dialog.getByText("150%")).toBeVisible()
    const area = dialog.getByRole("group", { name: "Фото" })
    expect(await area.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
    await dialog.getByRole("button", { name: "Следующее фото" }).click()
    const second = page.getByRole("dialog", { name: "Изношенное уплотнение" })
    await expect(second.getByText("100%")).toBeVisible()
    await second.getByRole("group", { name: "Фото" }).focus()
    await page.keyboard.press("ArrowRight")
    await expect(page.getByRole("dialog", { name: "Повреждённый файл" }).getByText("Не загрузилось")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toHaveCount(0)
    await expect(first).toBeFocused()
  })

  test(`${framework}: доли — числа и проценты текстом`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "достаточно desktop")
    await openIn(page, framework, "cards")
    const meter = page.getByRole("group", { name: "Потери смены, 480 минут" })
    await expect(meter.getByRole("listitem")).toHaveText([/Поломки\s*47 мин\s*10%/, /Наладка\s*35 мин\s*7%/, /Нет комплектующих\s*18 мин\s*4%/, /Нет людей\s*3 мин\s*< 1%/])
  })
}
