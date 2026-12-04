<script setup lang="ts">
import { HEALTH, HEALTH_TONE } from "./labels"
import type { DispatchResource } from "./types"

const props = defineProps<{ resources: readonly DispatchResource[]; selectable?: boolean }>()
const model = defineModel<string>()
</script>

<template>
  <ul v-if="props.resources.length" class="divide-y rounded-lg border" aria-label="Состояние ресурсов">
    <li v-for="resource in props.resources" :key="resource.id">
      <component :is="props.selectable ? 'button' : 'div'" :type="props.selectable ? 'button' : undefined"
        class="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)_auto] items-center gap-2 px-3 py-2.5 text-left text-sm"
        :class="props.selectable && 'hover:bg-muted focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted'"
        :aria-pressed="props.selectable ? model === resource.id : undefined" @click="props.selectable && (model = resource.id)">
        <span class="min-w-0 break-words font-medium">{{ resource.name }}</span>
        <span :class="HEALTH_TONE[resource.health]">{{ HEALTH[resource.health] }}</span>
        <span class="text-right tabular-nums text-muted-foreground">{{ resource.latencyMs == null || !Number.isFinite(resource.latencyMs) ? "—" : resource.latencyMs + " мс" }}</span>
      </component>
    </li>
  </ul>
  <p v-else class="text-sm text-muted-foreground">Нет данных о ресурсах.</p>
</template>
