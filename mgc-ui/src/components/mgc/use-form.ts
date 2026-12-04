/*
 * useForm — проверка формы по правилам (как rules у Vuetify). Логика — в form-core.ts, общем с Vue.
 *
 *   const form = useForm({ initial: { serial: "" }, rules: { serial: [rules.required(), rules.pattern(/…/, "…")] } })
 *   <form onSubmit={form.submit((values) => save(values))} noValidate>
 *     <Field data-invalid={!!form.errors.serial || undefined}>
 *       <FieldLabel htmlFor="serial">Номер</FieldLabel>
 *       <Input {...form.field("serial")} />
 *       <FieldError id={form.errorId("serial")}>{form.errors.serial}</FieldError>
 *     </Field>
 *   </form>
 */
import * as React from "react"

import {
  initForm,
  setFieldValue,
  setServerErrors,
  submitForm,
  touchField,
  validateForm,
  visibleErrors,
  type FormErrors,
  type FormRules,
} from "@/components/mgc/form-core"

export { isEmpty, rules, validateField, validateForm, type FormErrors, type FormRules, type Rule } from "@/components/mgc/form-core"

export type UseFormOptions<V> = {
  /** Начальные значения — и после reset(). */
  initial: V
  /** Правила по полям; первая непройденная проверка — текст ошибки. */
  rules: FormRules<V>
  /** id контрола по имени поля (по умолчанию — само имя): туда уходит фокус при ошибке отправки. */
  id?: (name: keyof V & string) => string
}

/** Значение из события поля (input, textarea, checkbox) или само значение (Select, Checkbox Base UI, DatePicker). */
function valueOf(next: unknown) {
  if (next && typeof next === "object" && "target" in next && next.target instanceof HTMLElement) {
    const el = next.target as HTMLInputElement
    return el.type === "checkbox" ? el.checked : el.value
  }
  return next
}

export function useForm<V extends Record<string, unknown>>({ initial, rules, id = (name) => name }: UseFormOptions<V>) {
  const [state, setState] = React.useState(() => initForm(initial))
  const errors = visibleErrors(state, rules)
  const errorId = (name: keyof V & string) => `${id(name)}-error`

  const set = <K extends keyof V & string>(name: K, value: V[K]) => setState((s) => setFieldValue(s, name, value))
  const touch = (name: keyof V & string) => setState((s) => touchField(s, name))

  return {
    values: state.values,
    /** Ошибки, которые пора показать: тронутые поля, после отправки — все, плюс ошибки сервера. */
    errors,
    /** Форма без ошибок (включая ещё не показанные). */
    valid: Object.keys(validateForm(state.values, rules)).length === 0 && Object.keys(state.server).length === 0,
    submitted: state.submitted,
    set,
    touch,
    /** Ошибки от сервера: { serial: "Номер уже занят" }. Исчезают, когда поле изменят. */
    setErrors: (next: FormErrors<V>) => setState((s) => setServerErrors(s, next)),
    reset: (values: V = initial) => setState(initForm(values)),
    errorId,
    /**
     * Обработчик отправки: проверяет всё, показывает ошибки и переводит фокус на первое поле с ошибкой.
     * onValid вызывается, только если ошибок нет.
     */
    submit: (onValid?: (values: V) => void | Promise<void>) => (event?: { preventDefault?: () => void }) => {
      event?.preventDefault?.()
      const result = submitForm(state, rules)
      setState(result.state)
      if (result.firstInvalid) {
        document.getElementById(id(result.firstInvalid))?.focus()
        return false
      }
      void onValid?.(state.values)
      return true
    },
    /** Свойства контрола: id, name, value, onChange, onBlur, aria-invalid и связь с FieldError. */
    field: <K extends keyof V & string>(name: K) => ({
      id: id(name),
      name,
      value: state.values[name],
      onChange: (next: unknown) => set(name, valueOf(next) as V[K]),
      onBlur: () => touch(name),
      "aria-invalid": errors[name] ? (true as const) : undefined,
      "aria-describedby": errors[name] ? errorId(name) : undefined,
    }),
  }
}
