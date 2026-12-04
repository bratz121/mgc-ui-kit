<script setup lang="ts">
import { field as fieldClasses } from "@kit/recipes/field"
import { Comment, computed, Fragment, Text, useSlots, type HTMLAttributes, type VNode } from "vue"

import { cn } from "@/lib/utils"

/*
 * Ошибка поля: текст в слоте или список errors ({ message } или строки). Пусто — ничего не выводится,
 * в том числе пустой слот: <FieldError>{{ errors.serial }}</FieldError> без ошибки не оставляет пустой role="alert".
 */
const props = defineProps<{ class?: HTMLAttributes["class"]; errors?: (string | { message?: string } | undefined)[] }>()
const messages = computed(() => {
  const list = (props.errors ?? []).map((e) => (typeof e === "string" ? e : e?.message)).filter((m): m is string => !!m)
  return [...new Set(list)]
})
const slots = useSlots()
const filled = (nodes: VNode[]): boolean =>
  nodes.some((n) =>
    n.type === Comment ? false : n.type === Text ? String(n.children ?? "").trim() !== "" : n.type === Fragment ? filled((n.children as VNode[]) ?? []) : true
  )
const hasSlot = () => !!slots.default && filled(slots.default())
</script>

<template>
  <div v-if="hasSlot() || messages.length" role="alert" data-slot="field-error" :class="cn('text-sm font-normal text-warning', props.class)">
    <slot>
      <template v-if="messages.length === 1">{{ messages[0] }}</template>
      <ul v-else :class="fieldClasses.error">
        <li v-for="m in messages" :key="m">{{ m }}</li>
      </ul>
    </slot>
  </div>
</template>
