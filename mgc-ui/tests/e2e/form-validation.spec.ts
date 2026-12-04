import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

import { collectErrors, openPage } from "./helpers"

/*
 * Проверка форм (useForm + rules) — одинаково в React, Vue 3 и Vue 2. Пример — «Формы и поля» → «Проверка по правилам».
 * Правила и переходы состояния — в form-core.ts, их юнит-тесты — tests/unit/form-core.test.ts;
 * здесь — что React и Vue подключили ядро: когда видна ошибка, фокус при отправке, ошибка сервера, связь с полем.
 */
const FRAMEWORKS = ["react", "vue3", "vue2"] as const

async function openForms(page: Page, framework: (typeof FRAMEWORKS)[number]) {
  await page.addInitScript((f) => localStorage.setItem("mgc-ui-framework", f), framework)
  await openPage(page, "forms")
}

for (const framework of FRAMEWORKS) {
  test(`проверка формы · ${framework}: ошибки после ухода из поля и отправки, фокус, ошибка сервера`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "поведение одно — проверяем на десктопе")
    const errors = collectErrors(page)
    await openForms(page, framework)
    const form = page.getByRole("form", { name: "Заявка с проверкой" })
    await form.scrollIntoViewIfNeeded()
    const serial = form.getByLabel("Инвентарный номер")
    const downtime = form.getByLabel("Простой")
    const submit = form.getByRole("button", { name: "Создать заявку" })

    // пока не трогали — ошибок нет
    await expect(form.locator("[data-slot=field-error]")).toHaveCount(0)

    // отправка пустой: видны ошибки обязательных полей, фокус — на первом
    await submit.click()
    await expect(form).toContainText("Укажите инвентарный номер")
    await expect(form).toContainText("Выберите участок")
    await expect(form).toContainText("Укажите простой")
    await expect(serial).toBeFocused()
    await expect(serial).toHaveAttribute("aria-invalid", "true")
    // ошибка связана с полем: экранный диктор прочтёт её вместе с подписью
    await expect(serial).toHaveAccessibleDescription("Укажите инвентарный номер")
    const axe = await new AxeBuilder({ page }).include("form[aria-label='Заявка с проверкой']").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()
    expect(axe.violations.map((v) => v.id)).toEqual([])

    // неверный формат → ошибка формата; исправили — исчезла сразу, без ухода из поля
    await serial.fill("ПР42")
    await expect(form).toContainText("Формат: две буквы, дефис, четыре цифры")
    await serial.fill("ПР-0001")
    await expect(form).not.toContainText("Формат: две буквы")
    await expect(serial).not.toHaveAttribute("aria-invalid", "true")

    await downtime.fill("2000")
    await expect(form).toContainText("Не больше суток — 1\u00a0440 мин")
    await downtime.fill("30")
    await expect(form).not.toContainText("Не больше суток")

    await form.getByLabel("Участок").click()
    await page.getByRole("option", { name: "Сварочный участок" }).click()
    await expect(form).not.toContainText("Выберите участок")

    // «сервер» отклоняет номер: ошибка у поля и фокус на нём; меняем номер — ошибка уходит
    await submit.click()
    await expect(form).toContainText("Номер уже занят")
    await expect(serial).toBeFocused()
    await serial.fill("ПР-0042")
    await expect(form).not.toContainText("Номер уже занят")

    // необязательное поле: пустое можно, короткое — нет
    const details = form.getByLabel("Описание неисправности")
    await details.fill("Течь")
    await details.blur()
    await expect(form).toContainText("Не короче 10 символов")
    await details.fill("")
    await expect(form).not.toContainText("Не короче")

    await submit.click()
    await expect(page.getByText("Заявка создана")).toBeVisible()
    await expect(serial).toHaveValue("")
    await expect(form.locator("[data-slot=field-error]")).toHaveCount(0)
    expect(errors).toEqual([])
  })
}
