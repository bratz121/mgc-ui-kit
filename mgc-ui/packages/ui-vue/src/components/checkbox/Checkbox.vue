<script setup lang="ts">
import { CheckIcon, MinusIcon } from "@lucide/vue"
import { CheckboxIndicator, CheckboxRoot } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* v-model: true | false | "indeterminate". Доступное имя — aria-label или <label for>. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const model = defineModel<boolean | "indeterminate">()
</script>

<template>
  <CheckboxRoot
    v-model="model"
    data-slot="checkbox"
    :class="
      cn(
        'peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input shadow-2xs transition-shadow outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground',
        props.class
      )
    "
  >
    <CheckboxIndicator data-slot="checkbox-indicator" class="grid place-content-center text-current [&>svg]:size-3.5">
      <MinusIcon v-if="model === 'indeterminate'" />
      <CheckIcon v-else />
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
