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

import { alert as alertClasses } from "@kit/recipes/alert"
import { avatar as avatarClasses } from "@kit/recipes/avatar"
import { accordion as accordionClasses } from "@kit/recipes/accordion"
import { breadcrumb as breadcrumbClasses } from "@kit/recipes/breadcrumb"
import { pagination as paginationClasses } from "@kit/recipes/pagination"
import { empty as emptyClasses } from "@kit/recipes/empty"
import { item as itemClasses } from "@kit/recipes/item"
import { buttonGroup } from "@kit/recipes/button-group"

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
  alertClasses.title
)
export const AlertDescription = slotComponent(
  "AlertDescription",
  "div",
  "alert-description",
  alertClasses.description
)
export const AlertAction = slotComponent("AlertAction", "div", "alert-action", "absolute top-2 right-2")

/* ── Avatar: size = default | sm | lg ── */
export const Avatar = variantComponent(
  "Avatar",
  AvatarRoot,
  "avatar",
  (() =>
    avatarClasses.root) as never,
  ["size"]
)
export const AvatarImage = slotComponent("AvatarImage", RekaAvatarImage, "avatar-image", avatarClasses.image)
export const AvatarFallback = slotComponent(
  "AvatarFallback",
  RekaAvatarFallback,
  "avatar-fallback",
  avatarClasses.fallback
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
  avatarClasses.group
)
export const AvatarGroupCount = slotComponent(
  "AvatarGroupCount",
  "div",
  "avatar-group-count",
  avatarClasses.groupCount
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
        { ...attrs, "data-slot": "accordion-content", class: accordionClasses.content },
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
export const BreadcrumbList = slotComponent("BreadcrumbList", "ol", "breadcrumb-list", breadcrumbClasses.list)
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
      h("span", { "data-slot": "breadcrumb-ellipsis", role: "presentation", "aria-hidden": "true", class: cn(breadcrumbClasses.ellipsis, props.class) }, [
        h(MoreHorizontalIcon),
        h("span", { class: "sr-only" }, "Ещё"),
      ])
  },
})

/* ── Pagination (MGC: ориентир «Страницы») ── */
export const Pagination = slotComponent("Pagination", "nav", "pagination", paginationClasses.root, { "aria-label": "Страницы" })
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
  emptyClasses.root
)
export const EmptyHeader = slotComponent("EmptyHeader", "div", "empty-header", emptyClasses.header)
export const EmptyMedia = variantComponent("EmptyMedia", "div", "empty-icon", emptyMediaVariants as never, ["variant"])
export const EmptyTitle = slotComponent("EmptyTitle", "div", "empty-title", emptyClasses.title)
export const EmptyDescription = slotComponent(
  "EmptyDescription",
  "p",
  "empty-description",
  emptyClasses.description
)
export const EmptyContent = slotComponent("EmptyContent", "div", "empty-content", emptyClasses.content)

/* ── Item (MGC: внутри ItemGroup (role=list) — ставьте role="listitem"; разделитель декоративный) ── */
export const ItemGroup = slotComponent(
  "ItemGroup",
  "div",
  "item-group",
  itemClasses.group,
  { role: "list" }
)
export const ItemSeparator = slotComponent("ItemSeparator", "div", "item-separator", itemClasses.separator, { role: "none" })
export const Item = variantComponent("Item", "div", "item", itemVariants as never, ["variant", "size"])
export const ItemMedia = variantComponent("ItemMedia", "div", "item-media", itemMediaVariants as never, ["variant"])
export const ItemContent = slotComponent("ItemContent", "div", "item-content", itemClasses.content)
export const ItemTitle = slotComponent("ItemTitle", "div", "item-title", itemClasses.title)
export const ItemDescription = slotComponent(
  "ItemDescription",
  "p",
  "item-description",
  itemClasses.description
)
export const ItemActions = slotComponent("ItemActions", "div", "item-actions", "flex items-center gap-2")
export const ItemHeader = slotComponent("ItemHeader", "div", "item-header", itemClasses.header)
export const ItemFooter = slotComponent("ItemFooter", "div", "item-footer", itemClasses.header)

/* ── ButtonGroup: orientation = horizontal | vertical ── */
export const ButtonGroup = variantComponent("ButtonGroup", "div", "button-group", buttonGroupVariants as never, ["orientation"], { role: "group" })
export const ButtonGroupText = slotComponent(
  "ButtonGroupText",
  "div",
  "button-group-text",
  buttonGroup.text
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
  buttonGroup.separator,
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
