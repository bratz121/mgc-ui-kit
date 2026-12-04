<script setup lang="ts">
import { computed } from "vue"
import { format, PLOT } from "./model"

const props = defineProps<{ lo: number; hi: number; project: (value: number) => number }>()
const ticks = computed(() => Array.from({ length: 5 }, (_, i) => props.lo + (props.hi - props.lo) * i / 4))
</script>

<template>
  <g>
    <g v-for="(value, i) in ticks" :key="i" :transform="'translate(0 ' + props.project(value) + ')'">
      <line :x1="PLOT.left" :x2="PLOT.right" stroke="var(--border)" />
      <text :x="PLOT.left - 9" y="0" text-anchor="end" dominant-baseline="central">{{ format(Number(value.toPrecision(3))) }}</text>
    </g>
  </g>
</template>
