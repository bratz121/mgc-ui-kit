<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { LOGOS, type LogoVariant } from "./logo-data"

/* Логотип MGC GROUP. Цвет — currentColor: text-foreground, text-brand, text-white. */
const props = withDefaults(defineProps<{ variant?: LogoVariant; class?: HTMLAttributes["class"] }>(), { variant: "horizontal" })
const logo = computed(() => LOGOS[props.variant] as { viewBox: string; paths: readonly { d: string; evenOdd?: boolean }[] })
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="logo.viewBox"
    fill="currentColor"
    role="img"
    aria-label="MGC GROUP"
    data-slot="logo"
    :class="cn('h-6 w-auto shrink-0', props.class)"
  >
    <path v-for="(p, i) in logo.paths" :key="i" :d="p.d" :fill-rule="p.evenOdd ? 'evenodd' : 'nonzero'" />
  </svg>
</template>
