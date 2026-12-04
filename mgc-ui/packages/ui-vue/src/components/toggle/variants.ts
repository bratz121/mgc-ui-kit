import { cva, type VariantProps } from "class-variance-authority"

import { toggle as toggleClasses } from "@kit/recipes/toggle"
import { toggleGroup } from "@kit/recipes/toggle-group"

/* Классы — как у Toggle в React-ките (ui/toggle.tsx). */
export const toggleVariants = cva(
  toggleClasses.base,
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: toggleClasses.variantOutline,
      },
      size: {
        default: toggleClasses.sizeDefault,
        sm: toggleClasses.sizeSm,
        lg: toggleClasses.sizeLg,
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)
export type ToggleVariants = VariantProps<typeof toggleVariants>

export const TOGGLE_GROUP_ITEM =
  toggleGroup.item
