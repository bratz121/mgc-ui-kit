<script setup lang="ts">
import { crossNav } from "@kit/recipes/cross-nav"
import { ExternalLinkIcon } from "@lucide/vue"

import ModuleTile from "./ModuleTile.vue"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

/* Связанные записи из других модулей. Статус записи — слот #status="{ item }". */
type Rec = { module: PlatformModuleKey; title: string; meta?: string; href?: string }
const props = defineProps<{ items: Rec[] }>()
defineSlots<{ status?(p: { item: Rec }): unknown }>()
</script>

<template>
  <ul :class="crossNav.relatedRecords">
    <li v-for="it in props.items" :key="`${it.module}-${it.title}`">
      <a
        :href="it.href ?? '#'"
        target="_blank"
        rel="noopener noreferrer"
        :data-module="it.module"
        class="group flex items-center gap-3 px-3 py-2.5 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted"
      >
        <ModuleTile :module-key="it.module" />
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="truncate text-sm font-medium group-hover:underline">{{ it.title }}</span>
          <span class="truncate text-xs text-muted-foreground">{{ PLATFORM_MODULES[it.module].name }}{{ it.meta ? ` · ${it.meta}` : "" }}</span>
        </span>
        <slot name="status" :item="it" />
        <ExternalLinkIcon class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      </a>
    </li>
  </ul>
</template>
