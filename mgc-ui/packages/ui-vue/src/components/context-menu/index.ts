import {
  ContextMenuContent as RekaContent,
  ContextMenuGroup as RekaGroup,
  ContextMenuItem as RekaItem,
  ContextMenuLabel as RekaLabel,
  ContextMenuPortal,
  ContextMenuRoot,
  ContextMenuSeparator as RekaSeparator,
  ContextMenuTrigger as RekaTrigger,
} from "reka-ui"
import { defineComponent, h, type PropType } from "vue"

import { slotComponent, type ClassProp } from "@/lib/simple"
import { cn } from "@/lib/utils"

import { contextMenu } from "@kit/recipes/context-menu"
import { combobox } from "@kit/recipes/combobox"

/* Контекстное меню (правый клик / долгое нажатие). Классы — как в React-ките (ui/context-menu.tsx). */
export const ContextMenu = ContextMenuRoot
export const ContextMenuGroup = RekaGroup
export const ContextMenuTrigger = slotComponent("ContextMenuTrigger", RekaTrigger, "context-menu-trigger", "select-none")

export const ContextMenuContent = defineComponent({
  name: "ContextMenuContent",
  inheritAttrs: false,
  props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
  setup(props, { slots, attrs }) {
    return () =>
      h(ContextMenuPortal, null, () =>
        h(
          RekaContent,
          {
            ...attrs,
            "data-slot": "context-menu-content",
            class: cn(
              "z-50 max-h-(--reka-context-menu-content-available-height) min-w-36 origin-(--reka-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-lg border border-border duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
              props.class
            ),
          },
          slots
        )
      )
  },
})

/** Пункт. Опасное действие: <ContextMenuItem data-variant="destructive">. */
export const ContextMenuItem = slotComponent(
  "ContextMenuItem",
  RekaItem,
  "context-menu-item",
  "group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-highlighted:*:[svg]:text-accent-foreground data-[variant=destructive]:*:[svg]:text-destructive"
)
export const ContextMenuLabel = slotComponent("ContextMenuLabel", RekaLabel, "context-menu-label", contextMenu.label)
export const ContextMenuSeparator = slotComponent("ContextMenuSeparator", RekaSeparator, "context-menu-separator", combobox.separator)
export const ContextMenuShortcut = slotComponent(
  "ContextMenuShortcut",
  "span",
  "context-menu-shortcut",
  "ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/context-menu-item:text-accent-foreground"
)

export {
  ContextMenuCheckboxItem,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from "./parts"
