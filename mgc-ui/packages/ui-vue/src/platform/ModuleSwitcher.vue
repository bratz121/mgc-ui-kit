<script setup lang="ts">
import { LayoutGridIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/popover"
import { cn } from "@/lib/utils"
import ModuleTile from "./ModuleTile.vue"
import { MODULES_WITH_ACCENT, PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/*
 * Переключатель приложений платформы (лаунчер) — как ModuleSwitcher в React-ките.
 * urls — ссылки площадки (config.js → PROJECT_URLS); модуль без ссылки не показывается.
 * Есть обработчик @select — переход перехватывается (витрина, SPA), иначе ссылка открывается в новой вкладке.
 */
const props = withDefaults(
  defineProps<{
    current: PlatformModuleKey
    urls?: Partial<Record<PlatformModuleKey, string>>
    /** Обработчик @select объявлен пропсом, чтобы знать, перехватывать ли переход. */
    onSelect?: (module: PlatformModuleKey) => void
  }>(),
  { urls: () => ({}), onSelect: undefined }
)

const list = computed(() =>
  MODULES_WITH_ACCENT.filter((k) => k !== "platform" && (k === props.current || props.urls[k] !== undefined || !Object.keys(props.urls).length))
)

function onClick(e: MouseEvent, k: PlatformModuleKey) {
  if (props.onSelect) {
    e.preventDefault()
    props.onSelect(k)
  }
}
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button variant="outline" size="icon-lg">
        <LayoutGridIcon />
        <span class="sr-only">Приложения платформы</span>
      </Button>
    </PopoverTrigger>
    <PopoverContent align="end" class="w-[min(30rem,calc(100vw-2rem))] p-3">
      <PopoverHeader class="px-1 pb-2">
        <PopoverTitle>Приложения платформы</PopoverTitle>
        <PopoverDescription>Открываются в новой вкладке</PopoverDescription>
      </PopoverHeader>
      <div class="grid grid-cols-2 gap-1 sm:grid-cols-3">
        <a
          v-for="k in list"
          :key="k"
          :href="props.urls[k] ?? '#'"
          :target="k === props.current ? undefined : '_blank'"
          rel="noopener noreferrer"
          :data-module="k"
          :aria-current="k === props.current ? 'page' : undefined"
          :class="
            cn(
              'flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-lg p-2 text-center text-xs leading-tight transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
              k === props.current && 'bg-module-soft font-medium text-module-strong'
            )
          "
          @click="onClick($event, k)"
        >
          <ModuleTile :module-key="k" />
          <span class="line-clamp-2">{{ PLATFORM_MODULES[k].name }}</span>
        </a>
      </div>
    </PopoverContent>
  </Popover>
</template>
