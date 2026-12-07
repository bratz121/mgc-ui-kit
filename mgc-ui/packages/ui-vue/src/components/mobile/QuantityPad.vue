<script setup lang="ts">
import { pressQuantityKey, QUANTITY_KEYS, quantityHint } from "@kit/components/mgc/logic"
import { quantityPad } from "@kit/recipes/mobile"
import { DeleteIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Табло количества и клавиатура с «00» и стиранием. v-model — число. plan — подсказка «осталось N», сверх плана — янтарное предупреждение. */
const props = withDefaults(defineProps<{ label?: string; plan?: number; maxDigits?: number; class?: HTMLAttributes["class"] }>(), {
  label: "Количество",
  maxDigits: 6,
})
const model = defineModel<number>({ required: true })
const hint = computed(() => quantityHint(model.value, props.plan))
</script>

<template>
  <div data-slot="quantity-pad" :class="cn(quantityPad.root, props.class)">
    <div :class="quantityPad.display">
      <div>
        <p :class="quantityPad.label">{{ props.label }}</p>
        <p :class="cn(quantityPad.value, hint?.over && quantityPad.valueWarning)" aria-live="polite">{{ model.toLocaleString("ru-RU") }}</p>
      </div>
      <p v-if="hint && props.plan !== undefined" :class="quantityPad.hint">
        план <span :class="quantityPad.plan">{{ props.plan.toLocaleString("ru-RU") }}</span><br />
        <span :class="cn(hint.over && quantityPad.hintWarning)">{{ hint.text }}</span>
      </p>
    </div>
    <div :class="quantityPad.keys">
      <button
        v-for="k in QUANTITY_KEYS"
        :key="k"
        type="button"
        :class="cn(quantityPad.key, (k === '00' || k === 'backspace') && quantityPad.keyAlt)"
        @click="model = pressQuantityKey(model, k, props.maxDigits)"
      >
        <template v-if="k === 'backspace'"><DeleteIcon aria-hidden="true" /><span class="sr-only">Стереть</span></template>
        <template v-else>{{ k }}</template>
      </button>
    </div>
  </div>
</template>
