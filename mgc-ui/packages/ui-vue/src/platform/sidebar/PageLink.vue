<script setup lang="ts">
import type { PlatformPage } from "../types"
import CountPill from "./CountPill.vue"

/* Раздел в дереве меню: активный — подложка и нейтральный наклонный «слеш». */
const props = defineProps<{ page: PlatformPage; active: boolean }>()
const emit = defineEmits<{ navigate: [id: string] }>()
</script>

<template>
  <a
    :href="`#${props.page.id}`"
    :aria-current="props.active ? 'page' : undefined"
    :data-active="props.active ? '' : undefined"
    class="group/page relative flex min-h-9 items-center gap-2 rounded-lg py-1.5 pr-2 pl-3 text-[14px] text-sidebar-foreground/65 transition-colors outline-none before:absolute before:inset-y-2 before:left-1 before:w-[3px] before:-skew-x-[14deg] before:rounded-[1px] before:bg-module-accent before:opacity-0 before:transition-opacity hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring data-active:bg-sidebar-foreground/10 data-active:font-medium data-active:text-sidebar-foreground data-active:before:opacity-100 pointer-coarse:min-h-11"
    @click.prevent="emit('navigate', props.page.id)"
  >
    <span class="min-w-0 flex-1 truncate">{{ props.page.title }}</span>
    <CountPill v-if="props.page.badge !== undefined" :value="props.page.badge" :tone="props.page.badgeTone" />
  </a>
</template>
