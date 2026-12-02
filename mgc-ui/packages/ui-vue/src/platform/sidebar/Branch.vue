<script setup lang="ts">
/*
 * Связка ветки: «локоть» от ствола к пункту, у непоследнего пункта ствол продолжается вниз.
 * Высота локтя — до середины первой строки пункта (h-4.5 = половина строки 36px).
 */
const props = defineProps<{ last: boolean }>()
</script>

<template>
  <span aria-hidden="true" class="pointer-events-none absolute top-0 left-0 h-4.5 w-3 rounded-bl-[7px] border-b border-l border-sidebar-foreground/15" />
  <span v-if="!props.last" aria-hidden="true" class="pointer-events-none absolute top-4.5 bottom-0 left-0 border-l border-sidebar-foreground/15" />
</template>
