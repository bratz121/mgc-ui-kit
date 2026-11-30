<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"]; containerClass?: HTMLAttributes["class"] }>()

// MGC: прокручиваемую таблицу можно листать с клавиатуры (фокус + стрелки)
const container = ref<HTMLDivElement>()
const scrollable = ref(false)
let ro: ResizeObserver | undefined
onMounted(() => {
  const el = container.value
  if (!el) return
  const check = () => (scrollable.value = el.scrollWidth > el.clientWidth + 1)
  check()
  ro = new ResizeObserver(check)
  ro.observe(el)
  if (el.firstElementChild) ro.observe(el.firstElementChild)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <div
    ref="container"
    data-slot="table-container"
    :tabindex="scrollable ? 0 : undefined"
    :role="scrollable ? 'region' : undefined"
    :aria-label="scrollable ? 'Таблица, прокрутка по горизонтали' : undefined"
    :class="cn('relative w-full overflow-x-auto rounded-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/50', props.containerClass)"
  >
    <table v-bind="$attrs" data-slot="table" :class="cn('group/table w-full caption-bottom text-sm', props.class)">
      <slot />
    </table>
  </div>
</template>
