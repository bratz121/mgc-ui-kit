<script setup lang="ts">
import { computed, shallowRef } from "vue"
import { Button, OccurrencePicker, TimeBandEditor, UndoToolbar, occurrenceToRule, timeBandErrors, useUndoHistory, type OccurrenceRule, type TimeBand } from "@mgc/ui-vue"

type Plan = { rule: OccurrenceRule; bands: readonly TimeBand[] }
const initial: Plan = {
  rule: { frequency: "weekly", interval: 1, days: [2, 4] },
  bands: [{ id: "am", label: "Обход", start: "08:00", end: "09:00" }, { id: "pm", label: "Замеры", start: "10:00", end: "10:40" }],
}
const { value: plan, canUndo, canRedo, push, undo, redo } = useUndoHistory(initial)
const saved = shallowRef<Plan | null>(null)
const valid = computed(() => !timeBandErrors(plan.value.bands).size && (plan.value.rule.frequency === "once" || !!occurrenceToRule(plan.value.rule)))
let next = 1
function ruleChanged(rule: OccurrenceRule) { push((old) => ({ ...old, rule })) }
function bandsChanged(bands: readonly TimeBand[]) { push((old) => ({ ...old, bands })) }
function add() {
  const id = "window-" + next++
  bandsChanged([...plan.value.bands, { id, label: "", start: "11:00", end: "11:30" }])
}
</script>

<template>
  <div class="grid w-full min-w-0 gap-3">
    <UndoToolbar :can-undo="canUndo" :can-redo="canRedo" :status="saved === plan ? 'План зафиксирован' : saved ? 'Есть изменения после сохранения' : undefined" @undo="undo" @redo="redo" />
    <OccurrencePicker :model-value="plan.rule" @update:model-value="ruleChanged" />
    <TimeBandEditor :model-value="plan.bands" @update:model-value="bandsChanged" @add="add" />
    <Button type="button" size="sm" :disabled="!valid" class="justify-self-start" @click="saved = plan">Зафиксировать план</Button>
  </div>
</template>
