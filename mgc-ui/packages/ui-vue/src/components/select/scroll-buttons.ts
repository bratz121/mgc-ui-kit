import { ChevronDownIcon, ChevronUpIcon } from "@lucide/vue"
import { SelectScrollDownButton as RekaDown, SelectScrollUpButton as RekaUp } from "reka-ui"
import { defineComponent, h, type Component, type PropType } from "vue"

import type { ClassProp } from "@/lib/simple"
import { cn } from "@/lib/utils"

/* Стрелки прокрутки длинного списка. SelectContent ставит их сам. */
function scrollButton(name: string, button: Component, icon: Component, slot: string, edge: string) {
  return defineComponent({
    name,
    props: { class: { type: [String, Array, Object] as PropType<ClassProp>, default: undefined } },
    setup(props) {
      return () =>
        h(
          button as never,
          {
            "data-slot": slot,
            class: cn(
              edge,
              "z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
              props.class
            ),
          },
          { default: () => h(icon as never) }
        )
    },
  })
}
export const SelectScrollUpButton = scrollButton("SelectScrollUpButton", RekaUp, ChevronUpIcon, "select-scroll-up-button", "top-0")
export const SelectScrollDownButton = scrollButton("SelectScrollDownButton", RekaDown, ChevronDownIcon, "select-scroll-down-button", "bottom-0")
