<script setup lang="ts" generic="T">
import { computed, ref, useId } from "vue"

/*
 * Виртуальный список на тысячи записей — как VirtualResults в React-ките. В DOM только видимые строки.
 * Строка — слот по умолчанию «{ item, index }», ключ — getKey(item).
 */
const props = withDefaults(defineProps<{ items: readonly T[]; rowHeight?: number; height?: number; label: string; getKey: (item: T) => string }>(), { rowHeight: 44, height: 260 })
defineSlots<{ default(props: { item: T; index: number }): unknown }>()
const top = ref(0)
const note = useId()
const step = computed(() => Math.max(1, Number.isFinite(props.rowHeight) ? props.rowHeight : 44))
const viewportHeight = computed(() => Math.max(step.value, Number.isFinite(props.height) ? props.height : 260))
const range = computed(() => {
  const offset = Math.min(top.value, Math.max(0, props.items.length * step.value - viewportHeight.value))
  const first = Math.max(0, Math.floor(offset / step.value) - 4)
  const end = Math.min(props.items.length, Math.ceil((offset + viewportHeight.value) / step.value) + 4)
  return { first, slice: props.items.slice(first, end) }
})
</script>

<template>
  <section :aria-label="props.label" data-slot="virtual-results" class="grid gap-2">
    <p :id="note" class="text-sm text-muted-foreground">Записей: {{ props.items.length.toLocaleString("ru-RU") }}. Стрелки и Page Down прокручивают список.</p>
    <div
      :aria-describedby="note"
      tabindex="0"
      class="overflow-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring"
      :style="{ height: `${viewportHeight}px` }"
      @scroll="top = ($event.currentTarget as HTMLElement).scrollTop"
    >
      <ul :aria-label="props.label" class="relative" :style="{ height: `${props.items.length * step}px` }">
        <li
          v-for="(item, index) in range.slice"
          :key="props.getKey(item)"
          :aria-posinset="range.first + index + 1"
          :aria-setsize="props.items.length"
          class="absolute inset-x-0 flex items-center overflow-hidden border-b px-3 text-sm"
          :style="{ top: `${(range.first + index) * step}px`, height: `${step}px` }"
        >
          <slot :item="item" :index="range.first + index" />
        </li>
      </ul>
    </div>
  </section>
</template>
