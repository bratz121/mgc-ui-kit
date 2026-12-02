<script setup lang="ts">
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
        :class="cn('group/step relative min-w-0 pb-5 last:pb-0', row && '@2xl:flex-1 @2xl:pr-4 @2xl:pb-0 @2xl:last:pr-0')"
      >
        <span
          aria-hidden="true"
          :class="
            cn(
              'absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 group-last/step:hidden',
              row && '@2xl:top-4 @2xl:right-2 @2xl:bottom-auto @2xl:left-10 @2xl:h-px @2xl:w-auto @2xl:translate-x-0',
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
              step.open && 'rounded-md outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50'
            )
          "
          @click="step.open && emit('step-click', step.id)"
        >
          <span
            aria-hidden="true"
            :class="
              cn(
                'flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums [&_svg]:size-4',
                step.status === 'done' && 'border-primary bg-primary text-primary-foreground',
                step.status === 'current' && 'border-2 border-primary bg-background text-foreground',
                step.status === 'upcoming' && 'border-input bg-background text-muted-foreground',
                step.status === 'skipped' && 'border-dashed border-muted-foreground bg-background text-muted-foreground',
                step.status === 'problem' && 'border-warning bg-warning-soft text-warning'
              )
            "
          >
            <CheckIcon v-if="step.status === 'done'" />
            <MinusIcon v-else-if="step.status === 'skipped'" />
            <TriangleAlertIcon v-else-if="step.status === 'problem'" />
            <template v-else>{{ step.number }}</template>
          </span>
          <span class="flex min-w-0 flex-col gap-0.5 pt-1.5 text-left">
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
