<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue"

import { cn } from "@/lib/utils"
import PaginationLink from "./PaginationLink.vue"

const props = withDefaults(defineProps<{ text?: string; href?: string; class?: string }>(), { text: "Далее", href: "#" })
</script>

<template>
  <PaginationLink :href="props.href" size="default" :aria-label="`${props.text}: следующая страница`" :class="cn('pr-1.5!', props.class)">
    <span class="hidden sm:block">{{ props.text }}</span>
    <ChevronRightIcon data-icon="inline-end" />
  </PaginationLink>
</template>
