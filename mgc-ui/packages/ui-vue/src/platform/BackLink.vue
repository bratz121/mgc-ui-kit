<script setup lang="ts">
import { ArrowLeftIcon } from "@lucide/vue"

/* Возврат с контекстом: «← К заявкам», «← К списку оборудования». С обработчиком @click — переход перехватывается. */
const props = withDefaults(defineProps<{ href?: string; onClick?: () => void }>(), { href: "#", onClick: undefined })

function click(e: MouseEvent) {
  if (props.onClick) {
    e.preventDefault()
    props.onClick()
  }
}
</script>

<template>
  <a
    :href="props.href"
    class="inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    @click="click"
  >
    <ArrowLeftIcon class="size-4" />
    <slot />
  </a>
</template>
