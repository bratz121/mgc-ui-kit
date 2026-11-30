<script setup lang="ts">
import { SearchIcon } from "@lucide/vue"
import { ListboxFilter } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCommand } from "./context"

/* Поле поиска. Доступное имя — placeholder или aria-label. */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"]; placeholder?: string }>()
const { search } = useCommand()
</script>

<template>
  <div data-slot="command-input-wrapper" class="p-1 pb-0">
    <div
      data-slot="input-group"
      class="relative flex h-8 w-full min-w-0 items-center gap-2 rounded-lg border border-input/30 bg-input/30 pl-2 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50"
    >
      <SearchIcon class="size-4 shrink-0 opacity-50" aria-hidden="true" />
      <ListboxFilter
        v-bind="$attrs"
        v-model="search"
        auto-focus
        data-slot="command-input"
        :placeholder="props.placeholder"
        :aria-label="($attrs['aria-label'] as string) ?? props.placeholder ?? 'Поиск'"
        :class="cn('h-full w-full bg-transparent pr-2 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50', props.class)"
      />
    </div>
  </div>
</template>
