<script setup lang="ts">
import { CheckIcon, CopyIcon, ExternalLinkIcon } from "@lucide/vue"
import { computed, ref, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"
import { cn } from "@/lib/utils"
import type { AppEnvironment, VersionInfo } from "./types"

/*
 * Плашка версии приложения — одна на все модули, в одном месте:
 *   последняя строка бокового меню — PlatformSidebar ставит её сам (проп version);
 *   экраны без меню (вход, терминал участка) — <VersionBadge /> внизу экрана по центру.
 * Метка среды показывается только вне рабочей системы: «Тест», «Разработка».
 * Спецификация: docs/04-patterns.md → «Версия приложения».
 */
const props = withDefaults(
  defineProps<
    VersionInfo & {
      /** Узкий вид для свёрнутого меню: метка среды под номером. */
      compact?: boolean
      side?: "top" | "right" | "bottom" | "left"
      class?: HTMLAttributes["class"]
    }
  >(),
  { environment: "production", side: "top" }
)

const ENVIRONMENT: Record<AppEnvironment, { label: string; class?: string }> = {
  production: { label: "Рабочая" },
  test: { label: "Тест", class: "bg-warning-soft text-warning" },
  development: { label: "Разработка", class: "bg-info-soft text-info" },
}

function formatBuildDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
}

/** Копирование с запасным способом: во внутренней сети по http navigator.clipboard недоступен. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement("textarea")
    area.value = text
    area.style.cssText = "position:fixed;opacity:0"
    document.body.append(area)
    area.select()
    const ok = document.execCommand("copy")
    area.remove()
    return ok
  }
}

const copied = ref<"ok" | "fail" | null>(null)
const env = computed(() => ENVIRONMENT[props.environment])
const rows = computed(() => {
  const out: [string, string][] = []
  if (props.appName) out.push(["Система", props.appName])
  out.push(["Версия", props.version], ["Среда", env.value.label])
  if (props.buildDate) out.push(["Сборка", formatBuildDate(props.buildDate)])
  if (props.commit) out.push(["Коммит", props.commit])
  return out
})
const copy = async () => {
  copied.value = (await copyText(rows.value.map(([n, v]) => `${n}: ${v}`).join("\n"))) ? "ok" : "fail"
}
</script>

<template>
  <Popover @update:open="(open: boolean) => open && (copied = null)">
    <PopoverTrigger as-child>
      <button
        type="button"
        :data-app-version="props.version"
        :class="
          cn(
            'inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md px-2 text-[13px] text-muted-foreground tabular-nums transition-colors outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11',
            props.compact && 'flex-col gap-0.5 px-1 py-1 text-xs leading-tight',
            props.class
          )
        "
      >
        <span class="sr-only">Версия приложения </span>
        <span>v{{ props.version }}</span>
        {{ " " }}
        <span v-if="env.class" :class="cn('rounded-sm px-1.5 py-0.5 text-xs leading-none font-medium', props.compact && 'px-1', env.class)">
          {{ props.compact && props.environment === "development" ? "Разраб." : env.label }}
        </span>
      </button>
    </PopoverTrigger>
    <PopoverContent :side="props.side" :align="props.compact ? 'end' : 'center'" class="w-72 gap-3" aria-label="Версия приложения">
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        <template v-for="[name, value] in rows" :key="name">
          <dt class="text-muted-foreground">{{ name }}</dt>
          <dd class="min-w-0 text-right font-medium break-words tabular-nums">{{ value }}</dd>
        </template>
      </dl>
      <div class="flex flex-col gap-1.5">
        <Button variant="outline" size="sm" @click="copy">
          <CheckIcon v-if="copied === 'ok'" data-icon="inline-start" />
          <CopyIcon v-else data-icon="inline-start" />
          {{ copied === "ok" ? "Скопировано" : "Скопировать для поддержки" }}
        </Button>
        <Button v-if="props.changelogUrl" as="a" variant="ghost" size="sm" :href="props.changelogUrl" target="_blank" rel="noopener noreferrer">
          <ExternalLinkIcon data-icon="inline-start" />
          Что нового
        </Button>
        <span role="status" class="text-center text-xs text-warning empty:hidden">{{
          copied === "fail" ? "Не удалось скопировать — продиктуйте номер версии" : ""
        }}</span>
      </div>
    </PopoverContent>
  </Popover>
</template>
