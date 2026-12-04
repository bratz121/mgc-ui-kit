/*
 * useForm — проверка формы по правилам (как rules у Vuetify). Логика — в form-core.ts, общем с React.
 * Деструктурируйте результат: верхний уровень setup() разворачивает refs и во Vue 3, и во Vue 2.
 *
 *   const { values, errors, set, touch, submit, errorId } = useForm({ initial: { serial: "" }, rules: { serial: [rules.required()] } })
 *   <Input id="serial" :model-value="values.serial" @update:model-value="set('serial', $event)" @blur="touch('serial')"
 *          :aria-invalid="errors.serial ? true : undefined" :aria-describedby="errors.serial ? errorId('serial') : undefined" />
 *   <FieldError :id="errorId('serial')">{{ errors.serial }}</FieldError>
 */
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
} from "@kit/components/mgc/form-core"
import { computed, shallowRef } from "vue"

export type UseFormOptions<V> = {
  /** Начальные значения — и после reset(). */
  initial: V
  /** Правила по полям; первая непройденная проверка — текст ошибки. */
  rules: FormRules<V>
  /** id контрола по имени поля (по умолчанию — само имя): туда уходит фокус при ошибке отправки. */
  id?: (name: keyof V & string) => string
}

export function useForm<V extends Record<string, unknown>>({ initial, rules, id = (name) => name }: UseFormOptions<V>) {
  // состояние меняется целиком (переходы ядра неизменяемые) — shallowRef хватает, и мост Vue 2 видит каждое изменение
  const state = shallowRef(initForm(initial))
  const errorId = (name: keyof V & string) => `${id(name)}-error`

  return {
    values: computed(() => state.value.values),
    /** Ошибки, которые пора показать: тронутые поля, после отправки — все, плюс ошибки сервера. */
    errors: computed(() => visibleErrors(state.value, rules)),
    /** Форма без ошибок (включая ещё не показанные). */
    valid: computed(() => Object.keys(validateForm(state.value.values, rules)).length === 0 && Object.keys(state.value.server).length === 0),
    submitted: computed(() => state.value.submitted),
    set: <K extends keyof V & string>(name: K, value: V[K]) => (state.value = setFieldValue(state.value, name, value)),
    touch: (name: keyof V & string) => (state.value = touchField(state.value, name)),
    /** Ошибки от сервера: { serial: "Номер уже занят" }. Исчезают, когда поле изменят. */
    setErrors: (next: FormErrors<V>) => (state.value = setServerErrors(state.value, next)),
    reset: (values: V = initial) => (state.value = initForm(values)),
    errorId,
    /**
     * Обработчик отправки: проверяет всё, показывает ошибки и переводит фокус на первое поле с ошибкой.
     * onValid вызывается, только если ошибок нет. В setup: const onSubmit = submit(save); в шаблоне: <form @submit="onSubmit" novalidate>.
     */
    submit: (onValid?: (values: V) => void | Promise<void>) => (event?: Event) => {
      event?.preventDefault()
      const result = submitForm(state.value, rules)
      state.value = result.state
      if (result.firstInvalid) {
        document.getElementById(id(result.firstInvalid))?.focus()
        return false
      }
      void onValid?.(result.state.values)
      return true
    },
  }
}
