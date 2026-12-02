<script setup lang="ts">
import { cloneVNode, Comment, computed, Fragment, onBeforeUnmount, onMounted, provide, ref, Text, useId, useSlots, type HTMLAttributes, type VNode } from "vue"

import { cn } from "@/lib/utils"
import { ChartStyle } from "./ChartStyle"
import { CHART_KEY, type ChartConfig } from "./context"

/*
 * Рамка графика (vccs — Recharts для Vue): цвета серий из config, подписи осей и сетка — токенами темы.
 * Внутри один график; высоту задаёт класс рамки: <ChartContainer class="h-64" :config="config"><BarChart …>.
 * Анимация при изменении ширины (свернули меню, повернули планшет) не проигрывается — об этом заботится vccs.
 */
const props = defineProps<{ config: ChartConfig; id?: string; class?: HTMLAttributes["class"] }>()
const uid = useId().replace(/[^\w-]/g, "")
const chartId = computed(() => `chart-${props.id ?? uid}`)
provide(
  CHART_KEY,
  computed(() => props.config)
)

const box = ref<HTMLElement>()
const height = ref(0)
let ro: ResizeObserver | undefined
onMounted(() => {
  const el = box.value!
  const read = () => (height.value = Math.round(el.clientHeight))
  read()
  ro = new ResizeObserver(read)
  ro.observe(el)
})
onBeforeUnmount(() => ro?.disconnect())

const slots = useSlots()
/**
 * График из слота с высотой рамки. Ширину vccs определяет сам: если график появился после рамки
 * и получил ещё и width, vccs 1.1 не рисует подписи осей.
 */
const Chart = () => {
  if (!height.value) return null
  const flat = (nodes: VNode[]): VNode[] => nodes.flatMap((n) => (n.type === Fragment && Array.isArray(n.children) ? flat(n.children as VNode[]) : [n]))
  return flat(slots.default?.() ?? [])
    .filter((n) => n.type !== Comment && n.type !== Text)
    .map((n) => cloneVNode(n, { height: height.value, title: n.props?.title ?? "График" }))
}
</script>

<template>
  <div
    ref="box"
    data-slot="chart"
    :data-chart="chartId"
    :class="
      cn(
        'flex aspect-video min-w-0 justify-center text-xs [&_.v-charts-cartesian-axis-tick_text]:fill-muted-foreground [&_.v-charts-cartesian-grid_line]:stroke-border/50 [&_.v-charts-layer]:outline-hidden [&_.v-charts-polar-grid_line]:stroke-border [&_.v-charts-sector]:outline-hidden [&_.v-charts-surface]:outline-hidden',
        props.class
      )
    "
  >
    <ChartStyle :id="chartId" :config="props.config" />
    <Chart />
  </div>
</template>
