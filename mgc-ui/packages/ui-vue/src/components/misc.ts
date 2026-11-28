import { Separator as RekaSeparator } from "reka-ui"

import { slotComponent } from "@/lib/simple"

/** Разделитель (Reka Separator). Вертикальный: orientation="vertical". Декоративный по умолчанию в шапке/тулбарах — :decorative="true". */
export const Separator = slotComponent(
  "Separator",
  RekaSeparator,
  "separator",
  "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch"
)

export const Skeleton = slotComponent("Skeleton", "div", "skeleton", "animate-pulse rounded-md bg-muted")
