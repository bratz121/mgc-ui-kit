<script setup lang="ts">
import { CheckIcon } from "@lucide/vue"
import { ListboxItem } from "reka-ui"
import { computed, inject, onBeforeUnmount, watchEffect, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { COMMAND_GROUP_KEY, useCommand } from "./context"

/*
 * Пункт списка. value — значение и текст для поиска (или keywords — дополнительные слова).
 * @select — выбор мышью или Enter. checked — галочка справа (фильтры).
 */
const props = defineProps<{ value: string; keywords?: string[]; disabled?: boolean; checked?: boolean; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<{ select: [value: string] }>()
const { visible, matches } = useCommand()
const group = inject(COMMAND_GROUP_KEY, null)
const id = `${props.value}-${Math.random().toString(36).slice(2)}`
const shown = computed(() => matches([props.value, ...(props.keywords ?? [])].join(" ")))
watchEffect(() => {
  for (const set of [visible, group]) {
    if (!set) continue
    if (shown.value) set.add(id)
    else set.delete(id)
  }
})
onBeforeUnmount(() => {
  visible.delete(id)
  group?.delete(id)
})
</script>

<template>
  <ListboxItem
    v-if="shown"
    data-slot="command-item"
    :value="props.value"
    :disabled="props.disabled"
    :data-checked="props.checked ? 'true' : undefined"
    :class="
      cn(
        'group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted data-highlighted:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4 data-highlighted:*:[svg]:text-foreground',
        props.class
      )
    "
    @select="emit('select', props.value)"
  >
    <slot />
    <CheckIcon v-if="props.checked !== undefined" class="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
  </ListboxItem>
</template>
