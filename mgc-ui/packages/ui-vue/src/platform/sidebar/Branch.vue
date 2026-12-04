<script setup lang="ts">
import { platformSidebar } from "@kit/recipes/platform-sidebar"
/*
 * Связка ветки: «локоть» от ствола к пункту, у непоследнего пункта ствол продолжается вниз.
 * Высота локтя — до середины первой строки пункта (h-4.5 = половина строки 36px).
 */
const props = defineProps<{ last: boolean }>()
</script>

<template>
  <span aria-hidden="true" :class="platformSidebar.branchCorner" />
  <span v-if="!props.last" aria-hidden="true" :class="platformSidebar.branchLine" />
</template>
