<script setup lang="ts">
/* Блок витрины: заголовок, подпись и примеры. */
const props = defineProps<{ id: string; title: string; description?: string }>()
</script>

<template>
  <section :id="props.id" class="flex scroll-mt-20 flex-col gap-4" :aria-labelledby="`h-${props.id}`">
    <div class="flex flex-col gap-1">
      <h2 :id="`h-${props.id}`" class="text-xl font-medium">{{ props.title }}</h2>
      <p v-if="props.description" class="text-sm text-muted-foreground">{{ props.description }}</p>
    </div>
    <slot />
  </section>
</template>
