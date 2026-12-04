<script setup lang="ts">
import { computed, ref, useId } from "vue"
import Button from "@/components/button/Button.vue"
import { percent, type AnnotationPoint, type SceneAnnotation } from "./documents"

const props = withDefaults(defineProps<{ items: readonly SceneAnnotation[]; label?: string; editable?: boolean }>(), { label: "Разметка схемы" })
const selected = defineModel<string | null>({ default: null })
const emit = defineEmits<{ add: [point: AnnotationPoint]; remove: [id: string] }>()
const placing = ref(false)
const marked = computed(() => props.items.find((item) => item.id === selected.value))
const help = useId()
function add(x: number, y: number) {
  if (!props.editable) return
  emit("add", { x: percent(Math.round(x * 100) / 100), y: percent(Math.round(y * 100) / 100) })
  placing.value = false
}
function place(event: MouseEvent) {
  if (!placing.value || (event.target as Element).closest("button")) return
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  add((event.clientX - box.left) * 100 / Math.max(1, box.width), (event.clientY - box.top) * 100 / Math.max(1, box.height))
}
</script>

<template>
  <section :aria-label="props.label" class="grid min-w-0 gap-2">
    <div v-if="props.editable" class="flex flex-wrap gap-2">
      <Button type="button" variant="outline" size="sm" :aria-pressed="placing" :aria-describedby="help" @click="placing = !placing">Поставить отметку</Button>
      <Button type="button" variant="ghost" size="sm" @click="add(50, 50)">Добавить в центре</Button>
      <Button v-if="marked" type="button" variant="ghost" size="sm" @click="emit('remove', marked.id)">Убрать отметку</Button>
    </div>
    <p :id="help" :role="placing ? 'status' : undefined" class="text-xs text-muted-foreground">
      {{ placing ? "Нажмите на нужное место схемы. Кнопка «Добавить в центре» работает с клавиатуры." : marked ? "Выбрано: " + marked.label : "Выберите отметку на схеме или в списке." }}
    </p>
    <div data-slot="annotation-surface" class="relative isolate min-h-44 overflow-hidden rounded-xl border bg-muted/35" :class="{ 'cursor-crosshair': placing }" @click="place">
      <div class="absolute inset-0" inert aria-hidden="true"><slot /></div>
      <button v-for="(item, index) in props.items" :key="item.id" type="button" :aria-label="'Отметка ' + (index + 1) + ': ' + item.label"
        :aria-pressed="item.id === selected" class="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-xs font-semibold shadow-sm focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:size-11"
        :class="item.id === selected ? 'border-foreground bg-primary text-primary-foreground' : 'bg-card'"
        :style="{ left: percent(item.x) + '%', top: percent(item.y) + '%', borderColor: item.color }" @click.stop="selected = item.id">{{ index + 1 }}</button>
    </div>
    <ul v-if="props.items.length" aria-label="Список отметок" class="flex flex-wrap gap-2">
      <li v-for="item in props.items" :key="item.id">
        <Button type="button" size="sm" :variant="item.id === selected ? 'secondary' : 'outline'" :aria-pressed="item.id === selected" @click="selected = item.id">{{ item.label }}</Button>
      </li>
    </ul>
  </section>
</template>
