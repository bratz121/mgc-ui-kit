import { describe, expect, it } from "vitest"

import {
  initForm,
  rules,
  setFieldValue,
  setServerErrors,
  submitForm,
  touchField,
  validateField,
  validateForm,
  visibleErrors,
} from "@/components/mgc/form-core"

type Request = { serial: string; downtime: string; email: string; confirm: string; agree: boolean }
const schema = {
  serial: [rules.required("Укажите номер"), rules.pattern(/^[А-Я]{2}-\d{4}$/, "Формат ПР-0042")],
  downtime: [rules.number(), rules.min(0), rules.max(1440)],
  email: [rules.email()],
  confirm: [rules.sameAs<Request>("email")],
  agree: [rules.required("Подтвердите")],
}
const empty: Request = { serial: "", downtime: "", email: "", confirm: "", agree: false }

describe("правила", () => {
  it("required: пустая строка, пробелы, пустой массив, false — ошибка", () => {
    const r = rules.required()
    expect(r("", {})).toBe("Заполните поле")
    expect(r("  ", {})).toBe("Заполните поле")
    expect(r([], {})).toBe("Заполните поле")
    expect(r(false, {})).toBe("Заполните поле")
    expect(r(0, {})).toBe(true)
    expect(r("ПР-0042", {})).toBe(true)
  })

  it("остальные правила пропускают пустое — необязательное поле можно оставить пустым", () => {
    for (const r of [rules.minLength(3), rules.min(1), rules.pattern(/x/), rules.email(), rules.number(), rules.integer()]) expect(r("", {})).toBe(true)
  })

  it("длина: окончания и числа по-русски", () => {
    expect(rules.minLength(3)("ab", {})).toBe("Не короче 3 символов")
    expect(rules.minLength(1)(" ", {})).toBe(true) // пустое — дело required
    expect(rules.maxLength(21)("x".repeat(22), {})).toBe("Не длиннее 21 символа")
    expect(rules.maxLength(1)("xx", {})).toBe("Не длиннее 1 символа")
    expect(rules.maxLength(11)("x".repeat(12), {})).toBe("Не длиннее 11 символов")
    expect(rules.minLength(2)("a", {})).toBe("Не короче 2 символов")
  })

  it("числа: запятая как разделитель, пределы с разрядами", () => {
    expect(rules.number()("12,5", {})).toBe(true)
    expect(rules.number()("12a", {})).toBe("Введите число")
    expect(rules.integer()("12,5", {})).toBe("Введите целое число")
    expect(rules.min(0)("-5", {})).toBe("Не меньше 0")
    expect(rules.max(1440)("2000", {})).toBe("Не больше 1\u00a0440")
    // не число — ошибку даёт number(), пределы молчат: одна ошибка за раз
    expect(rules.min(0)("abc", {})).toBe(true)
  })

  it("свой текст ошибки и сравнение с другим полем", () => {
    expect(rules.minLength(5, "Слишком коротко")("abc", {})).toBe("Слишком коротко")
    const same = rules.sameAs<Request>("email")
    expect(same("a@mgc.ru", { ...empty, email: "a@mgc.ru" })).toBe(true)
    expect(same("b@mgc.ru", { ...empty, email: "a@mgc.ru" })).toBe("Значения не совпадают")
  })

  it("поле: первая непройденная проверка; форма — все поля", () => {
    expect(validateField("", schema.serial, empty)).toBe("Укажите номер")
    expect(validateField("ПР42", schema.serial, empty)).toBe("Формат ПР-0042")
    expect(validateField("ПР-0042", schema.serial, empty)).toBeUndefined()
    expect(validateForm(empty, schema)).toEqual({ serial: "Укажите номер", agree: "Подтвердите" })
  })
})

describe("состояние формы", () => {
  it("пока не ушли из поля и не отправляли — ошибок не видно", () => {
    let s = initForm(empty)
    s = setFieldValue(s, "serial", "ПР")
    expect(visibleErrors(s, schema)).toEqual({})
    s = touchField(s, "serial")
    expect(visibleErrors(s, schema)).toEqual({ serial: "Формат ПР-0042" })
    // исправили — ошибка исчезает сразу, без нового blur
    s = setFieldValue(s, "serial", "ПР-0042")
    expect(visibleErrors(s, schema)).toEqual({})
  })

  it("отправка: видны все ошибки, фокус — на первое поле с ошибкой в порядке правил", () => {
    const r = submitForm(initForm({ ...empty, serial: "ПР-0042", downtime: "-1" }), schema)
    expect(r.ok).toBe(false)
    expect(r.firstInvalid).toBe("downtime")
    expect(visibleErrors(r.state, schema)).toEqual({ downtime: "Не меньше 0", agree: "Подтвердите" })
    const ok = submitForm(initForm({ ...empty, serial: "ПР-0042", agree: true }), schema)
    expect(ok).toMatchObject({ ok: true, firstInvalid: undefined })
  })

  it("ошибка сервера держится, пока поле не изменят, и не даёт отправить", () => {
    let s = setServerErrors(initForm({ ...empty, serial: "ПР-0042", agree: true }), { serial: "Номер уже занят" })
    expect(visibleErrors(s, schema)).toEqual({ serial: "Номер уже занят" })
    expect(submitForm(s, schema)).toMatchObject({ ok: false, firstInvalid: "serial" })
    s = setFieldValue(s, "serial", "ПР-0043")
    expect(visibleErrors(s, schema)).toEqual({})
  })
})
