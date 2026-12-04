/*
 * Проверка форм — одно ядро для React, Vue 3 и Vue 2 (как table-core у таблицы).
 * Без фреймворка: правила, проверка значений и переходы состояния формы. useForm в каждом фреймворке
 * только хранит состояние и вызывает эти функции.
 *
 * Когда показывать ошибку: после ухода из поля (blur) или после попытки отправить. Пока пользователь печатает
 * в первый раз — не ругаемся; уже показанная ошибка исчезает сразу, как только значение исправлено.
 */

/** Правило: true — значение подходит, строка — текст ошибки. values — все значения формы (сравнить поля). */
export type Rule<T = unknown, V = Record<string, unknown>> = (value: T, values: V) => true | string

/** Правила по полям: { serial: [rules.required(), rules.pattern(/…/, "…")] }. */
export type FormRules<V> = { [K in keyof V]?: Rule<V[K], V>[] }

/** Ошибки по полям: текст первой непройденной проверки. */
export type FormErrors<V> = Partial<Record<keyof V & string, string>>

const fmt = (n: number) => n.toLocaleString("ru-RU")

/** Пустое значение: "", пробелы, null, undefined, пустой массив. Правила кроме required пустое пропускают. */
export function isEmpty(value: unknown) {
  if (value === null || value === undefined) return true
  if (typeof value === "string") return value.trim() === ""
  if (Array.isArray(value)) return value.length === 0
  return false
}

/** «не короче N символов» — родительный падеж: 1, 21 → «символа», остальные → «символов». */
function chars(n: number) {
  return `${fmt(n)} ${n % 10 === 1 && n % 100 !== 11 ? "символа" : "символов"}`
}

const length = (value: unknown) => (Array.isArray(value) ? value.length : String(value ?? "").trim().length)
/** Число из поля: «12,5» тоже число — так его вводят в цехе. */
const toNumber = (value: unknown) => (typeof value === "number" ? value : Number(String(value).replace(",", ".").replace(/\s/g, "")))

/** Готовые правила. Текст ошибки можно заменить последним аргументом. Все, кроме required, пропускают пустое. */
export const rules = {
  required:
    (message = "Заполните поле"): Rule =>
    (value) =>
      (value === false || isEmpty(value) ? message : true),
  minLength:
    (min: number, message?: string): Rule =>
    (value) =>
      isEmpty(value) || length(value) >= min ? true : (message ?? `Не короче ${chars(min)}`),
  maxLength:
    (max: number, message?: string): Rule =>
    (value) =>
      isEmpty(value) || length(value) <= max ? true : (message ?? `Не длиннее ${chars(max)}`),
  number:
    (message = "Введите число"): Rule =>
    (value) =>
      isEmpty(value) || Number.isFinite(toNumber(value)) ? true : message,
  integer:
    (message = "Введите целое число"): Rule =>
    (value) =>
      isEmpty(value) || Number.isInteger(toNumber(value)) ? true : message,
  min:
    (min: number, message?: string): Rule =>
    (value) =>
      isEmpty(value) || !Number.isFinite(toNumber(value)) || toNumber(value) >= min ? true : (message ?? `Не меньше ${fmt(min)}`),
  max:
    (max: number, message?: string): Rule =>
    (value) =>
      isEmpty(value) || !Number.isFinite(toNumber(value)) || toNumber(value) <= max ? true : (message ?? `Не больше ${fmt(max)}`),
  pattern:
    (re: RegExp, message = "Неверный формат"): Rule =>
    (value) =>
      isEmpty(value) || re.test(String(value).trim()) ? true : message,
  email:
    (message = "Адрес почты в формате name@mgc.ru"): Rule =>
    (value) =>
      isEmpty(value) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim()) ? true : message,
  /** Совпадает с другим полем: повтор пароля, подтверждение номера. */
  sameAs:
    <V extends Record<string, unknown>>(field: keyof V & string, message = "Значения не совпадают"): Rule<unknown, V> =>
    (value, values) =>
      isEmpty(value) || value === values[field] ? true : message,
}

/** Первая непройденная проверка поля или undefined. */
export function validateField<T, V>(value: T, list: Rule<T, V>[] | undefined, values: V): string | undefined {
  for (const rule of list ?? []) {
    const result = rule(value, values)
    if (result !== true) return result
  }
  return undefined
}

/** Ошибки всех полей, у которых есть правила. */
export function validateForm<V extends Record<string, unknown>>(values: V, schema: FormRules<V>): FormErrors<V> {
  const out: FormErrors<V> = {}
  for (const name of Object.keys(schema) as (keyof V & string)[]) {
    const message = validateField(values[name], schema[name] as Rule<unknown, V>[] | undefined, values)
    if (message) out[name] = message
  }
  return out
}

/* ── Состояние формы: неизменяемые переходы, одинаковые для React и Vue ── */

export type FormState<V> = {
  values: V
  /** Поля, из которых пользователь уже уходил. */
  touched: (keyof V & string)[]
  /** Была попытка отправить — показываем все ошибки. */
  submitted: boolean
  /** Ошибки от сервера («номер уже занят»): держатся, пока поле не изменят. */
  server: FormErrors<V>
}

export const initForm = <V>(values: V): FormState<V> => ({ values, touched: [], submitted: false, server: {} })

export function setFieldValue<V, K extends keyof V & string>(state: FormState<V>, name: K, value: V[K]): FormState<V> {
  const server: FormErrors<V> = { ...state.server }
  delete server[name]
  return { ...state, values: { ...state.values, [name]: value }, server }
}

export const touchField = <V>(state: FormState<V>, name: keyof V & string): FormState<V> =>
  state.touched.includes(name) ? state : { ...state, touched: [...state.touched, name] }

export const setServerErrors = <V>(state: FormState<V>, errors: FormErrors<V>): FormState<V> => ({ ...state, server: { ...state.server, ...errors } })

/** Что видит пользователь: ошибки тронутых полей (после отправки — всех) и ошибки сервера. */
export function visibleErrors<V extends Record<string, unknown>>(state: FormState<V>, schema: FormRules<V>): FormErrors<V> {
  const all = validateForm(state.values, schema)
  const out: FormErrors<V> = {}
  for (const name of Object.keys(all) as (keyof V & string)[]) {
    if (state.submitted || state.touched.includes(name)) out[name] = all[name]
  }
  return { ...out, ...state.server }
}

/**
 * Отправка: отмечает попытку и говорит, можно ли отправлять. firstInvalid — поле, куда перевести фокус
 * (первое с ошибкой в порядке правил), чтобы с клавиатуры и экранного диктора сразу попасть к проблеме.
 */
export function submitForm<V extends Record<string, unknown>>(state: FormState<V>, schema: FormRules<V>) {
  const next = { ...state, submitted: true }
  const errors = { ...validateForm(state.values, schema), ...state.server }
  const order = [...Object.keys(schema), ...Object.keys(state.server)] as (keyof V & string)[]
  const firstInvalid = order.find((name) => errors[name] !== undefined)
  return { state: next, ok: firstInvalid === undefined, firstInvalid }
}
