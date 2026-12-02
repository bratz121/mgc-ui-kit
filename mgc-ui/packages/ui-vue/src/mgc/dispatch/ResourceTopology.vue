<script setup lang="ts">
import { computed } from "vue"
import { ArrowRightIcon, CircleIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import { HEALTH, HEALTH_TONE } from "./labels"
import type { DispatchResource, DispatchLink } from "./types"

const props = defineProps<{ resources: readonly DispatchResource[]; links: readonly DispatchLink[] }>()
const model = defineModel<string>()
const byId = computed(() => new Map(props.resources.map((resource) => [resource.id, resource])))
const selected = computed(() => model.value ? byId.value.get(model.value) : undefined)
const links = computed(() => props.links.filter(({ from, to }) => byId.value.has(from) && byId.value.has(to)
  && (!selected.value || from === selected.value.id || to === selected.value.id)))
</script>

<template>
  <div class="grid min-w-0 gap-3">
    <div v-if="props.resources.length" role="group" aria-label="Узлы схемы" class="grid grid-cols-2 gap-2 sm:grid-cols-3 2xl:grid-cols-4">
      <Button v-for="resource in props.resources" :key="resource.id" type="button" :variant="model === resource.id ? 'secondary' : 'outline'"
        class="h-auto min-h-11 min-w-0 justify-start py-2 text-left whitespace-normal" :aria-pressed="model === resource.id" @click="model = resource.id">
        <CircleIcon aria-hidden="true" class="size-2! shrink-0 fill-current" :class="HEALTH_TONE[resource.health]" />
        <span class="min-w-0 break-words">{{ resource.name }}<span class="sr-only"> — {{ HEALTH[resource.health] }}</span></span>
      </Button>
    </div>
    <div class="rounded-lg border bg-muted/40 p-3 text-sm">
      <p class="mb-2 font-medium">{{ selected ? "Связи: " + selected.name : "Связи между узлами" }}</p>
      <ul v-if="links.length" class="grid gap-1" aria-label="Направления передачи">
        <li v-for="link in links" :key="JSON.stringify([link.from, link.to])" class="flex flex-wrap items-center gap-2 text-muted-foreground">
          {{ byId.get(link.from)?.name }} <ArrowRightIcon aria-hidden="true" class="size-3.5" /><span class="sr-only">передаёт в</span> {{ byId.get(link.to)?.name }}
        </li>
      </ul>
      <p v-else class="text-muted-foreground">Нет подключённых узлов.</p>
    </div>
  </div>
</template>
