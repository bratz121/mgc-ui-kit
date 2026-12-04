<script setup lang="ts">
import { stepper as stepperClasses } from "@kit/recipes/stepper"
import { CheckIcon, MinusIcon, TriangleAlertIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { resolveSteps, STEP_STATUS_LABEL, type StepperStep } from "./time-scale"

/*
 * Этапы процесса. В широком блоке — в ряд, в узком — столбцом (по ширине блока, а не экрана).
 * Статус передают знак и текст для скринридера. clickable и @step-click — открыть этап; будущие не нажимаются.
 */
const props = withDefaults(
  defineProps<{
    steps: StepperStep[]
    /** id текущего этапа. */
    value?: string
    /** Процесс завершён: все этапы без своего статуса выполнены. */
    completed?: boolean
    /** vertical — всегда столбцом. */
    orientation?: "auto" | "vertical"
    clickable?: boolean
    /** Доступное имя списка. */
    label?: string
    class?: HTMLAttributes["class"]
  }>(),
  { orientation: "auto", label: "Этапы" }
)
const emit = defineEmits<{ "step-click": [id: string] }>()

const row = computed(() => props.orientation === "auto")
const items = computed(() =>
  resolveSteps(props.steps, props.value, props.completed).map((step) => ({
    ...step,
    passed: step.status === "done" || step.status === "skipped",
    open: props.clickable && step.status !== "upcoming",
  }))
)
</script>

<template>
  <div data-slot="stepper" :class="cn('@container w-full min-w-0', props.class)">
    <ol :aria-label="props.label" :class="cn('flex flex-col', row && '@2xl:flex-row')">
      <li
        v-for="step in items"
        :key="step.id"
        :data-status="step.status"
        :aria-current="step.isCurrent ? 'step' : undefined"
        :class="cn(stepperClasses.step, row && stepperClasses.stepRow)"
      >
        <span
          aria-hidden="true"
          :class="
            cn(
              stepperClasses.connector,
              row && stepperClasses.connectorRow,
              step.passed ? 'bg-primary' : 'bg-border'
            )
          "
        />
        <component
          :is="step.open ? 'button' : 'div'"
          :type="step.open ? 'button' : undefined"
          :class="
            cn(
              'flex min-w-0 gap-3',
              row && '@2xl:flex-col @2xl:gap-1',
              step.open && stepperClasses.link
            )
          "
          @click="step.open && emit('step-click', step.id)"
        >
          <span
            aria-hidden="true"
            :class="
              cn(
                stepperClasses.marker,
                step.status === 'done' && 'border-primary bg-primary text-primary-foreground',
                step.status === 'current' && stepperClasses.markerCurrent,
                step.status === 'upcoming' && 'border-input bg-background text-muted-foreground',
                step.status === 'skipped' && stepperClasses.markerSkipped,
                step.status === 'problem' && 'border-warning bg-warning-soft text-warning'
              )
            "
          >
            <CheckIcon v-if="step.status === 'done'" />
            <MinusIcon v-else-if="step.status === 'skipped'" />
            <TriangleAlertIcon v-else-if="step.status === 'problem'" />
            <template v-else>{{ step.number }}</template>
          </span>
          <span :class="stepperClasses.text">
            <span
              :class="
                cn(
                  'text-sm leading-5 break-words',
                  step.isCurrent ? 'font-semibold' : 'font-medium',
                  !step.isCurrent && step.status !== 'done' && step.status !== 'problem' && 'text-muted-foreground'
                )
              "
              >{{ step.title }}<span class="sr-only">, {{ STEP_STATUS_LABEL[step.status] }}</span></span
            >
            <span v-if="step.description" class="text-xs break-words text-muted-foreground">{{ step.description }}</span>
          </span>
        </component>
      </li>
    </ol>
  </div>
</template>
