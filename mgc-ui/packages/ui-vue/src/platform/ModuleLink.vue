<script setup lang="ts">
import { ExternalLinkIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import ModuleTile from "./ModuleTile.vue"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/* Ссылка в смежное приложение: плитка модуля + что откроется («Заявка ЗН-2026-00481»). Открывается в новой вкладке. */
const props = withDefaults(defineProps<{ module: PlatformModuleKey; href?: string; class?: HTMLAttributes["class"] }>(), { href: "#" })
</script>

<template>
  <a
    :href="props.href"
    target="_blank"
    rel="noopener noreferrer"
    :data-module="props.module"
    :class="
      cn(
        'group inline-flex max-w-full items-center gap-2 rounded-lg border bg-card py-1.5 pr-2.5 pl-1.5 text-sm transition-colors outline-none hover:border-module-strong/50 hover:bg-module-soft focus-visible:ring-3 focus-visible:ring-ring/50',
        props.class
      )
    "
  >
    <ModuleTile :module-key="props.module" class="size-7 [&_img]:size-7" />
    <span class="flex min-w-0 flex-col leading-tight">
      <span class="truncate text-[11px] text-muted-foreground">{{ PLATFORM_MODULES[props.module].name }}</span>
      <span class="truncate font-medium group-hover:text-module-strong"><slot /></span>
    </span>
    <ExternalLinkIcon class="size-3.5 shrink-0 text-muted-foreground" aria-label="откроется в новой вкладке" />
  </a>
</template>
