<script setup lang="ts">
import { ChevronLeftIcon } from "@lucide/vue"

import { cn } from "@/lib/utils"
import PaginationLink from "./PaginationLink.vue"

const props = withDefaults(defineProps<{ text?: string; href?: string; class?: string }>(), { text: "Назад", href: "#" })
</script>

<template>
  <!-- MGC: имя содержит видимый текст -->
  <PaginationLink :href="props.href" size="default" :aria-label="`${props.text}: предыдущая страница`" :class="cn('pl-1.5!', props.class)">
    <ChevronLeftIcon data-icon="inline-start" />
    <span class="hidden sm:block">{{ props.text }}</span>
  </PaginationLink>
</template>
