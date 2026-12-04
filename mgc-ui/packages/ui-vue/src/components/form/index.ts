import { CollapsibleContent as RekaCollapsibleContent, CollapsibleRoot, CollapsibleTrigger as RekaCollapsibleTrigger, Label as RekaLabel } from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { label as labelClasses } from "@kit/recipes/label"
import { field as fieldClasses } from "@kit/recipes/field"
import { kbd as kbdClasses } from "@kit/recipes/kbd"
import { inputGroup } from "@kit/recipes/input-group"

/*
 * Формы — классы как в React-ките (ui/label, ui/field, ui/kbd, ui/native-select).
 * Варианты data-checked / data-active / data-horizontal из shadcn/tailwind.css (в теме @mgc/ui)
 * понимают и атрибуты Reka (data-state, data-orientation), поэтому классы перенесены как есть.
 */

export { default as Textarea } from "./Textarea.vue"
export { default as Switch } from "./Switch.vue"
export { default as RadioGroup } from "./RadioGroup.vue"
export { default as RadioGroupItem } from "./RadioGroupItem.vue"
export { default as Slider } from "./Slider.vue"
export { default as NativeSelect } from "./NativeSelect.vue"
export { default as Field } from "./Field.vue"
export { default as FieldError } from "./FieldError.vue"
export { default as FieldSeparator } from "./FieldSeparator.vue"
export { default as InputGroup } from "./InputGroup.vue"
export { default as InputGroupAddon } from "./InputGroupAddon.vue"
export { default as InputGroupInput } from "./InputGroupInput.vue"
export { default as InputGroupButton } from "./InputGroupButton.vue"

export const Label = slotComponent(
  "Label",
  RekaLabel,
  "label",
  labelClasses.root
)

export const FieldSet = slotComponent(
  "FieldSet",
  "fieldset",
  "field-set",
  fieldClasses.set
)
/** Подпись группы полей. Вариант «как подпись поля»: <FieldLegend data-variant="label">. */
export const FieldLegend = slotComponent(
  "FieldLegend",
  "legend",
  "field-legend",
  "mb-1.5 font-medium text-base data-[variant=label]:text-sm data-[variant=legend]:text-base"
)
export const FieldGroup = slotComponent(
  "FieldGroup",
  "div",
  "field-group",
  fieldClasses.group
)
export const FieldContent = slotComponent("FieldContent", "div", "field-content", fieldClasses.content)
/** Подпись поля: <FieldLabel for="id">. */
export const FieldLabel = slotComponent(
  "FieldLabel",
  RekaLabel,
  "field-label",
  "group/field-label peer/field-label flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"
)
export const FieldTitle = slotComponent(
  "FieldTitle",
  "div",
  "field-label",
  fieldClasses.label
)
export const FieldDescription = slotComponent(
  "FieldDescription",
  "p",
  "field-description",
  "text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary"
)

export const Kbd = slotComponent(
  "Kbd",
  "kbd",
  "kbd",
  kbdClasses.root
)
export const KbdGroup = slotComponent("KbdGroup", "span", "kbd-group", "inline-flex items-center gap-1")

export const NativeSelectOption = slotComponent("NativeSelectOption", "option", "native-select-option", "bg-[Canvas] text-[CanvasText]")
export const NativeSelectOptGroup = slotComponent("NativeSelectOptGroup", "optgroup", "native-select-optgroup", "bg-[Canvas] text-[CanvasText]")

/** Сворачиваемый блок — Reka Collapsible: v-model:open. */
export const Collapsible = CollapsibleRoot
export const CollapsibleTrigger = RekaCollapsibleTrigger
export const CollapsibleContent = RekaCollapsibleContent

export { fieldVariants, inputGroupAddonVariants, inputGroupButtonVariants, type FieldVariants } from "./variants"

export const InputGroupText = slotComponent(
  "InputGroupText",
  "span",
  "input-group-text",
  inputGroup.text
)

export { default as InputGroupTextarea } from "./InputGroupTextarea.vue"
