import { cva, type VariantProps } from "class-variance-authority"

import { tabs as tabsClasses } from "@kit/recipes/tabs"

export const tabsListVariants = cva(
  tabsClasses.listBase,
  {
    variants: { variant: { default: "bg-muted", line: "gap-1 bg-transparent" } },
    defaultVariants: { variant: "default" },
  }
)
export type TabsListVariants = VariantProps<typeof tabsListVariants>

