<script setup lang="ts">
/*
 * Примеры из examples/ — те же файлы показывает основная витрина в режиме «Vue 3» (а после перевода — «Vue 2»).
 * Страница: #examples/<папка>, например #examples/charts.
 */
import { computed, type Component } from "vue"

import Section from "./Section.vue"

const props = defineProps<{ folder: string }>()
const modules = import.meta.glob<{ default: Component }>("../../examples/*/*.vue", { eager: true })
const examples = computed(() =>
  Object.entries(modules)
    .map(([path, m]) => ({ id: path.replace("../../examples/", "").replace(".vue", ""), component: m.default }))
    .filter((e) => e.id.startsWith(`${props.folder}/`))
)
</script>

<template>
  <Section v-for="e in examples" :id="e.id" :key="e.id" :title="e.id">
    <div :data-example="e.id" class="min-w-0 rounded-xl border bg-card p-6"><component :is="e.component" /></div>
  </Section>
</template>
