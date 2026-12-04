<script setup lang="ts">
/* Секция списка с заголовком. Действие справа — слот #action. */
const props = defineProps<{ title?: string }>()
</script>

<template>
  <section class="flex flex-col gap-2 py-2">
    <div v-if="props.title" class="flex items-center justify-between px-4">
      <h2 class="text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">{{ props.title }}</h2>
      <slot name="action" />
    </div>
    <slot />
  </section>
</template>
