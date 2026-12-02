import { ChevronRightIcon, Loader2Icon, MoreHorizontalIcon } from "@lucide/vue"
import {
  AccordionContent as RekaAccordionContent,
  AccordionItem as RekaAccordionItem,
  AccordionRoot,
  AvatarFallback as RekaAvatarFallback,
  AvatarImage as RekaAvatarImage,
  AvatarRoot,
} from "reka-ui"
import { defineComponent, h, type PropType } from "vue"

import { Separator } from "@/components/misc"
import { slotComponent, variantComponent, type ClassProp } from "@/lib/simple"
import { cn } from "@/lib/utils"
import { alertVariants, buttonGroupVariants, emptyMediaVariants, itemMediaVariants, itemVariants } from "./variants"

/* Классы — как в React-ките (ui/alert, avatar, accordion, breadcrumb, empty, item, button-group, spinner). */

export { alertVariants, buttonGroupVariants, emptyMediaVariants, itemMediaVariants, itemVariants } from "./variants"
export { default as AccordionTrigger } from "./AccordionTrigger.vue"
export { default as Progress } from "./Progress.vue"
export { default as PaginationLink } from "./PaginationLink.vue"
export { default as PaginationPrevious } from "./PaginationPrevious.vue"
export { default as PaginationNext } from "./PaginationNext.vue"

/* ── Alert: variant = default | destructive | success | warning | info | critical ── */
export const Alert = variantComponent("Alert", "div", "alert", alertVariants as never, ["variant"], { role: "alert" })
export const AlertTitle = slotComponent(
  "AlertTitle",
  "div",
  "alert-title",
  "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground"
)
export const AlertDescription = slotComponent(
  "AlertDescription",
  "div",
  "alert-description",
  "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4"
)
export const AlertAction = slotComponent("AlertAction", "div", "alert-action", "absolute top-2 right-2")

/* ── Avatar: size = default | sm | lg ── */
export const Avatar = variantComponent(
  "Avatar",
  AvatarRoot,
  "avatar",
  (() =>
    "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten") as never,
  ["size"]
)
export const AvatarImage = slotComponent("AvatarImage", RekaAvatarImage, "avatar-image", "aspect-square size-full rounded-full object-cover")
export const AvatarFallback = slotComponent(
  "AvatarFallback",
  RekaAvatarFallback,
  "avatar-fallback",
  "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs"
)
export const AvatarBadge = slotComponent(
  "AvatarBadge",
  "span",
  "avatar-badge",
  "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2 group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2"
)
export const AvatarGroup = slotComponent(
  "AvatarGroup",
  "div",
  "avatar-group",
  "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background"
)
export const AvatarGroupCount = slotComponent(
  "AvatarGroupCount",
  "div",
  "avatar-group-count",
  "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3"
)

/* ── Accordion: type="single" collapsible | type="multiple", v-model ── */
export const Accordion = slotComponent("Accordion", AccordionRoot, "accordion", "flex w-full flex-col")
export const AccordionItem = slotComponent("AccordionItem", RekaAccordionItem, "accordion-item", "not-last:border-b")
export const AccordionContent = defineComponent({
  name: "AccordionContent",
  inheritAttrs: false,
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        RekaAccordionContent,
        { ...attrs, "data-slot": "accordion-content", class: "overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up" },
        () =>
          h(
            "div",
            { class: cn("pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", props.class) },
            slots.default?.()
          )
      )
  },
})

/* ── Breadcrumb (MGC: имя ориентира — «Путь», «Ещё» по-русски) ── */
export const Breadcrumb = slotComponent("Breadcrumb", "nav", "breadcrumb", "", { "aria-label": "Путь" })
export const BreadcrumbList = slotComponent("BreadcrumbList", "ol", "breadcrumb-list", "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground")
export const BreadcrumbItem = slotComponent("BreadcrumbItem", "li", "breadcrumb-item", "inline-flex items-center gap-1")
export const BreadcrumbLink = slotComponent("BreadcrumbLink", "a", "breadcrumb-link", "transition-colors hover:text-foreground")
export const BreadcrumbPage = slotComponent("BreadcrumbPage", "span", "breadcrumb-page", "font-normal text-foreground", {
  role: "link",
  "aria-disabled": "true",
  "aria-current": "page",
})
export const BreadcrumbSeparator = defineComponent({
  name: "BreadcrumbSeparator",
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h("li", { "data-slot": "breadcrumb-separator", role: "presentation", "aria-hidden": "true", class: cn("[&>svg]:size-3.5", props.class) }, slots.default?.() ?? [h(ChevronRightIcon)])
  },
})
export const BreadcrumbEllipsis = defineComponent({
  name: "BreadcrumbEllipsis",
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props) {
    return () =>
      h("span", { "data-slot": "breadcrumb-ellipsis", role: "presentation", "aria-hidden": "true", class: cn("flex size-5 items-center justify-center [&>svg]:size-4", props.class) }, [
        h(MoreHorizontalIcon),
        h("span", { class: "sr-only" }, "Ещё"),
      ])
  },
})

/* ── Pagination (MGC: ориентир «Страницы») ── */
export const Pagination = slotComponent("Pagination", "nav", "pagination", "mx-auto flex w-full justify-center", { "aria-label": "Страницы" })
export const PaginationContent = slotComponent("PaginationContent", "ul", "pagination-content", "flex items-center gap-0.5")
export const PaginationItem = slotComponent("PaginationItem", "li", "pagination-item", "")
export const PaginationEllipsis = defineComponent({
  name: "PaginationEllipsis",
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props) {
    return () =>
      h("span", { "aria-hidden": "true", "data-slot": "pagination-ellipsis", class: cn("flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4", props.class) }, [
        h(MoreHorizontalIcon),
        h("span", { class: "sr-only" }, "Ещё страницы"),
      ])
  },
})

/* ── Empty ── */
export const Empty = slotComponent(
  "Empty",
  "div",
  "empty",
  "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance"
)
export const EmptyHeader = slotComponent("EmptyHeader", "div", "empty-header", "flex max-w-sm flex-col items-center gap-2")
export const EmptyMedia = variantComponent("EmptyMedia", "div", "empty-icon", emptyMediaVariants as never, ["variant"])
export const EmptyTitle = slotComponent("EmptyTitle", "div", "empty-title", "font-heading text-sm font-medium tracking-tight")
export const EmptyDescription = slotComponent(
  "EmptyDescription",
  "p",
  "empty-description",
  "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary"
)
export const EmptyContent = slotComponent("EmptyContent", "div", "empty-content", "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance")

/* ── Item (MGC: внутри ItemGroup (role=list) — ставьте role="listitem"; разделитель декоративный) ── */
export const ItemGroup = slotComponent(
  "ItemGroup",
  "div",
  "item-group",
  "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
  { role: "list" }
)
export const ItemSeparator = slotComponent("ItemSeparator", "div", "item-separator", "my-2 h-px w-full shrink-0 bg-border", { role: "none" })
export const Item = variantComponent("Item", "div", "item", itemVariants as never, ["variant", "size"])
export const ItemMedia = variantComponent("ItemMedia", "div", "item-media", itemMediaVariants as never, ["variant"])
export const ItemContent = slotComponent("ItemContent", "div", "item-content", "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none")
export const ItemTitle = slotComponent("ItemTitle", "div", "item-title", "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4")
export const ItemDescription = slotComponent(
  "ItemDescription",
  "p",
  "item-description",
  "line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary"
)
export const ItemActions = slotComponent("ItemActions", "div", "item-actions", "flex items-center gap-2")
export const ItemHeader = slotComponent("ItemHeader", "div", "item-header", "flex basis-full items-center justify-between gap-2")
export const ItemFooter = slotComponent("ItemFooter", "div", "item-footer", "flex basis-full items-center justify-between gap-2")

/* ── ButtonGroup: orientation = horizontal | vertical ── */
export const ButtonGroup = variantComponent("ButtonGroup", "div", "button-group", buttonGroupVariants as never, ["orientation"], { role: "group" })
export const ButtonGroupText = slotComponent(
  "ButtonGroupText",
  "div",
  "button-group-text",
  "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
)

/* ── Spinner ── */
export const Spinner = defineComponent({
  name: "Spinner",
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined }, label: { type: String, default: "Загрузка" } },
  setup(props) {
    return () => h(Loader2Icon, { "data-slot": "spinner", role: "status", "aria-label": props.label, class: cn("size-4 animate-spin", props.class) })
  },
})

export { default as ProgressIndicator } from "./ProgressIndicator.vue"
export { default as ProgressLabel } from "./ProgressLabel.vue"
export { default as ProgressTrack } from "./ProgressTrack.vue"
export { default as ProgressValue } from "./ProgressValue.vue"

export const ButtonGroupSeparator = slotComponent(
  "ButtonGroupSeparator",
  Separator,
  "button-group-separator",
  "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
  { orientation: "vertical" }
)

/** Блок с постоянным соотношением сторон: <AspectRatio :ratio="16 / 9">. */
export const AspectRatio = defineComponent({
  name: "AspectRatio",
  props: { ratio: { type: Number, required: true }, class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h("div", { "data-slot": "aspect-ratio", style: { "--ratio": props.ratio }, class: cn("relative aspect-(--ratio)", props.class) }, slots.default?.())
  },
})
