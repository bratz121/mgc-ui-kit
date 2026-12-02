<script setup lang="ts">
import { InfoIcon, Loader2Icon } from "@lucide/vue"
import { computed, ref, useId, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/form"
import Input from "@/components/input/Input.vue"
import PasswordInput from "@/mgc/workflow/PasswordInput.vue"
import { cn } from "@/lib/utils"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/*
 * Окно входа модуля — как ModuleLogin в React-ките (образец — экран входа «Управления изменениями»).
 * Вёрстка одна, цвет — из акцента модуля: линии и свечение (--module-mark), кнопка «Войти» (--module-accent).
 * Слот support — содержимое окна «Инфо» (без него кнопки «Инфо» нет). Событие guest — «Войти как гость».
 */
export type ModuleLoginValues = { login: string; password: string }

const props = withDefaults(
  defineProps<{
    moduleKey: PlatformModuleKey
    /** Вход; пока промис не завершился, кнопка показывает загрузку. */
    onSubmit: (values: ModuleLoginValues) => void | Promise<void>
    error?: string
    loading?: boolean
    /** Показать ссылку «Войти как гость». */
    guest?: boolean
    title?: string
    class?: HTMLAttributes["class"]
  }>(),
  { error: undefined, title: "Авторизация" }
)
const emit = defineEmits<{ guest: [] }>()
const slots = defineSlots<{ support?: () => unknown }>()

const id = useId()
const login = ref("")
const password = ref("")
const pending = ref(false)
const infoOpen = ref(false)
const busy = computed(() => props.loading || pending.value)
const module = computed(() => PLATFORM_MODULES[props.moduleKey])
const logo = computed(() => module.value.logo ?? PLATFORM_MODULES.platform.logo)

const LINES = [
  { d: "M-40 430 C 250 390, 420 330, 510 210 S 600 -10, 650 -40", w: 9, o: 0.95 },
  { d: "M-40 500 C 300 455, 480 385, 565 230 S 700 0, 790 -40", w: 7, o: 0.85 },
  { d: "M-40 555 C 380 480, 650 305, 820 150 S 1000 45, 1070 30", w: 8, o: 0.9 },
  { d: "M110 610 C 420 525, 700 335, 860 205 S 1000 95, 1070 85", w: 6, o: 0.8 },
  { d: "M560 620 C 760 510, 900 385, 1070 235", w: 20, o: 0.7 },
]

async function submit() {
  if (busy.value) return
  pending.value = true
  try {
    await props.onSubmit({ login: login.value.trim(), password: password.value })
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div
    :data-module="props.moduleKey"
    data-slot="module-login"
    :class="cn('dark relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-black p-4 text-foreground', props.class)"
  >
    <svg aria-hidden="true" viewBox="0 0 1024 572" preserveAspectRatio="xMidYMid slice" class="pointer-events-none absolute inset-0 size-full stroke-module-mark">
      <defs>
        <filter :id="`${id}-glow`" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <g fill="none" stroke-linecap="round" :filter="`url(#${id}-glow)`" opacity="0.9">
        <path v-for="l in LINES" :key="l.d" :d="l.d" :stroke-width="l.w * 2.4" :stroke-opacity="l.o * 0.7" />
      </g>
      <g fill="none" stroke-linecap="round">
        <path v-for="l in LINES" :key="l.d" :d="l.d" :stroke-width="l.w" :stroke-opacity="l.o" />
      </g>
    </svg>
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklch,var(--module-mark)_18%,transparent),transparent_55%)]" />

    <div v-if="slots.support" class="absolute top-4 right-4 z-10 flex flex-col items-center gap-0.5">
      <Button variant="ghost" size="icon-lg" aria-label="Информация и поддержка" @click="infoOpen = true"><InfoIcon /></Button>
      <span aria-hidden="true" class="text-xs text-muted-foreground">Инфо</span>
    </div>

    <form
      :aria-labelledby="`${id}-title`"
      :aria-busy="busy"
      class="relative z-[1] flex w-full max-w-[26rem] flex-col gap-7 rounded-xl px-6 pt-9 pb-8 shadow-[inset_0_1px_19px_0_color-mix(in_oklch,var(--module-mark)_22%,transparent)] [background:linear-gradient(to_top,oklch(0.1_0_0/0.9),color-mix(in_oklch,var(--module-mark)_28%,oklch(0.1_0_0))_100%)] sm:px-11"
      @submit.prevent="submit"
    >
      <div class="flex flex-col items-center gap-3">
        <img v-if="logo" :src="logo" :alt="module.name" class="h-auto w-auto max-w-[min(100%,20rem)] object-contain" />
        <h1 :id="`${id}-title`" class="text-center text-xl font-bold tracking-wide uppercase">{{ props.title }}</h1>
      </div>

      <FieldGroup class="gap-4">
        <Field :data-invalid="props.error ? true : undefined">
          <FieldLabel :for="`${id}-login`" class="sr-only">Имя пользователя</FieldLabel>
          <Input
            :id="`${id}-login`"
            v-model="login"
            name="username"
            autocomplete="username"
            placeholder="Имя пользователя"
            :aria-invalid="props.error ? true : undefined"
            :disabled="busy"
            required
            class="h-13 rounded-lg bg-black/30 px-4 text-base"
          />
        </Field>
        <Field :data-invalid="props.error ? true : undefined">
          <PasswordInput
            v-model="password"
            label="Пароль"
            name="password"
            placeholder="Пароль"
            :aria-invalid="props.error ? true : undefined"
            :disabled="busy"
            required
            class="h-13 rounded-lg bg-black/30 pl-2 [&_input]:text-base"
          />
          <FieldError v-if="props.error" role="alert" class="text-center">{{ props.error }}</FieldError>
        </Field>
      </FieldGroup>

      <div class="flex flex-col items-center gap-3">
        <Button
          type="submit"
          size="lg"
          :disabled="busy || !login.trim() || !password"
          class="h-13 w-full rounded-lg bg-module-accent text-base font-bold tracking-wide text-module-solid-foreground uppercase hover:bg-module-accent/90"
        >
          <Loader2Icon v-if="busy" class="animate-spin" aria-hidden="true" />
          {{ busy ? "Входим…" : "Войти" }}
        </Button>
        <button
          v-if="props.guest"
          type="button"
          class="rounded-sm text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          @click="emit('guest')"
        >
          Войти как гость
        </button>
      </div>
    </form>

    <Dialog v-if="slots.support" v-model:open="infoOpen">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Поддержка</DialogTitle>
          <DialogDescription>{{ module.name }}: куда обращаться с вопросами по входу.</DialogDescription>
        </DialogHeader>
        <slot name="support" />
      </DialogContent>
    </Dialog>
  </div>
</template>
