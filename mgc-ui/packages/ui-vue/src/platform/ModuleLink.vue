<script setup lang="ts">
import { crossNav } from "@kit/recipes/cross-nav"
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
        crossNav.moduleLink,
        props.class
      )
    "
  >
    <ModuleTile :module-key="props.module" class="size-7 [&_img]:size-7" />
    <span :class="crossNav.linkText">
      <span class="truncate text-[11px] text-muted-foreground">{{ PLATFORM_MODULES[props.module].name }}</span>
      <span class="truncate font-medium group-hover:underline"><slot /></span>
    </span>
    <ExternalLinkIcon class="size-3.5 shrink-0 text-muted-foreground" aria-label="откроется в новой вкладке" />
  </a>
</template>
