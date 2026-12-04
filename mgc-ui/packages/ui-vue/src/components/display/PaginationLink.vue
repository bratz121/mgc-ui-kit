<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"

/* Ссылка на страницу. Текущая — is-active (aria-current="page", рамка). */
const props = withDefaults(defineProps<{ isActive?: boolean; size?: ButtonVariants["size"]; href?: string; class?: HTMLAttributes["class"] }>(), {
  size: "icon",
  href: "#",
})
</script>

<template>
  <Button
    as="a"
    :href="props.href"
    :variant="props.isActive ? 'outline' : 'ghost'"
    :size="props.size"
    :aria-current="props.isActive ? 'page' : undefined"
    data-slot="pagination-link"
    :data-active="props.isActive ? '' : undefined"
    :class="props.class"
  >
    <slot />
  </Button>
</template>
