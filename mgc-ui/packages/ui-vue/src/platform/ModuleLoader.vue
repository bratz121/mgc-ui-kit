<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/*
 * Фирменный лоадер модуля — как ModuleLoader в React-ките (образец — лоадер «Управления изменениями»).
 * Логотип раздвигается слева направо — сначала «ПК», затем название — вместе с progress; без progress — по кругу.
 * Светлая тема — стекло и чёрный логотип с цветным «слешем», тёмная — графитовая сцена и белый логотип.
 * Анимации animate-logo-reveal и animate-progress-indeterminate — из темы @mgc/ui.
 */
const props = withDefaults(
  defineProps<{ moduleKey: PlatformModuleKey; title?: string; subtitle?: string; progress?: number; class?: HTMLAttributes["class"] }>(),
  { title: "Загрузка…", subtitle: undefined, progress: undefined }
)

const id = useId()
const module = computed(() => PLATFORM_MODULES[props.moduleKey])
const logo = computed(() => module.value.logo ?? PLATFORM_MODULES.platform.logo)
const logoInk = computed(() => module.value.logoInk ?? PLATFORM_MODULES.platform.logoInk)
const value = computed(() => (typeof props.progress === "number" && Number.isFinite(props.progress) ? Math.min(100, Math.max(0, Math.round(props.progress))) : undefined))

// «уменьшить движение» в ОС: логотип целиком и без анимации
const reducedMotion = ref(false)
let media: MediaQueryList | undefined
const onMotion = () => { reducedMotion.value = !!media?.matches }
onMounted(() => {
  media = window.matchMedia("(prefers-reduced-motion: reduce)")
  onMotion()
  media.addEventListener("change", onMotion)
})
onBeforeUnmount(() => media?.removeEventListener("change", onMotion))

const reveal = computed(() => (reducedMotion.value ? 1 : value.value === undefined ? undefined : value.value / 100))
const revealStyle = computed(() => reveal.value === undefined ? undefined : {
  clipPath: `inset(0 ${((1 - reveal.value) * 100).toFixed(1)}% 0 0)`,
  opacity: 0.35 + reveal.value * 0.65,
  transform: `translateX(${((1 - reveal.value) * -18).toFixed(1)}px)`,
  transition: "clip-path 160ms linear, opacity 160ms linear, transform 160ms linear",
})
// у платформы цвет модуля — фирменный красный: полоса графитовая, чтобы не читалась как авария
const fill = computed(() => props.moduleKey === "platform"
  ? "bg-module-accent"
  : "bg-linear-to-r from-module-mark from-0% via-[color-mix(in_oklch,var(--module-mark)_82%,white)] via-38% to-[var(--mgc-slate)] to-100%")
const glow = "shadow-[0_0_24px_color-mix(in_oklch,var(--module-mark)_28%,transparent)]"
</script>

<template>
  <div
    :data-module="props.moduleKey"
    data-slot="module-loader"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :aria-labelledby="`${id}-title`"
    :class="cn('fixed inset-0 z-[100] flex items-center justify-center overflow-hidden p-4 md:p-6', props.class)"
  >
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-white/15 backdrop-blur-[30px] backdrop-saturate-[1.2] [background-image:radial-gradient(circle_at_top_left,color-mix(in_oklch,var(--module-mark)_10%,transparent),transparent_36%),radial-gradient(circle_at_bottom_right,color-mix(in_oklch,var(--mgc-slate)_8%,transparent),transparent_32%)] dark:bg-black/30"
    />
    <div class="relative w-full max-w-[47.5rem] overflow-hidden rounded-[10px] border border-white/35 bg-white/20 p-[22px] shadow-[0_28px_80px_oklch(0.2_0.02_250/0.12),inset_0_1px_0_oklch(1_0_0/0.4)] md:p-8 dark:border-white/10 dark:bg-black/25">
      <div aria-hidden="true" class="absolute -top-[18px] right-16 size-[180px] rounded-full bg-[color-mix(in_oklch,var(--module-mark)_20%,transparent)] opacity-80 blur-[18px]" />
      <div aria-hidden="true" class="absolute -bottom-[46px] left-6 size-[220px] rounded-full bg-[color-mix(in_oklch,var(--mgc-slate)_15%,transparent)] opacity-80 blur-[18px]" />
      <div class="relative flex flex-col gap-6">
        <div class="flex min-h-22 items-center justify-center overflow-hidden rounded-[10px] border border-white/30 bg-white/30 px-4 py-3 shadow-[inset_0_1px_0_oklch(1_0_0/0.34)] md:min-h-28 dark:border-white/10 dark:bg-[oklch(0.3_0_0/0.9)] dark:shadow-none">
          <div :class="cn('max-w-full', reveal === undefined && 'animate-logo-reveal')" :style="revealStyle">
            <img v-if="logoInk" :src="logoInk" :alt="module.name" class="block h-auto w-auto max-w-[min(100%,22.5rem)] object-contain dark:hidden" />
            <img v-if="logo" :src="logo" :alt="module.name" class="hidden h-auto w-auto max-w-[min(100%,22.5rem)] object-contain dark:block" />
          </div>
        </div>
        <div class="flex flex-col items-center gap-2 text-center">
          <p :id="`${id}-title`" class="text-[1.05rem] font-bold tracking-[0.02em] md:text-[1.3rem]">{{ props.title }}</p>
          <p v-if="props.subtitle" class="max-w-[34rem] text-[0.88rem] leading-[1.45] text-pretty text-foreground/75 md:text-[0.95rem]">{{ props.subtitle }}</p>
        </div>
        <div class="flex flex-col gap-2.5">
          <div role="progressbar" :aria-label="props.title" :aria-valuemin="0" :aria-valuemax="100" :aria-valuenow="value" class="relative h-2.5 overflow-hidden rounded-full border border-white/20 bg-foreground/10">
            <div v-if="value === undefined" :class="cn('absolute inset-y-0 left-0 w-2/5 animate-progress-indeterminate rounded-full', fill, glow)" />
            <div v-else :class="cn('h-full rounded-full transition-[width] duration-300 ease-out', fill, glow)" :style="{ width: `${value}%` }" />
          </div>
          <span v-if="value !== undefined" aria-hidden="true" class="text-[0.82rem] font-bold tracking-[0.08em] text-foreground/65 uppercase tabular-nums">{{ value }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>
