import { cva, type VariantProps } from "class-variance-authority"

import { field as fieldClasses } from "@kit/recipes/field"
import { inputGroup } from "@kit/recipes/input-group"

/* Классы — как в React-ките (ui/field.tsx, ui/input-group.tsx). */

export const fieldVariants = cva(fieldClasses.base, {
  variants: {
    orientation: {
      vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
      horizontal:
        fieldClasses.orientationHorizontal,
      responsive:
        fieldClasses.orientationResponsive,
    },
  },
  defaultVariants: { orientation: "vertical" },
})
export type FieldVariants = VariantProps<typeof fieldVariants>

export const inputGroupAddonVariants = cva(
  inputGroup.addonBase,
  {
    variants: {
      align: {
        "inline-start": inputGroup.addonAlignInlineStart,
        "inline-end": inputGroup.addonAlignInlineEnd,
        "block-start": inputGroup.addonAlignBlockStart,
        "block-end": inputGroup.addonAlignBlockEnd,
      },
    },
    defaultVariants: { align: "inline-start" },
  }
)
export type InputGroupAddonVariants = VariantProps<typeof inputGroupAddonVariants>

export const inputGroupButtonVariants = cva(inputGroup.buttonBase, {
  variants: {
    size: {
      xs: inputGroup.buttonSizeXs,
      sm: "",
      "icon-xs": inputGroup.buttonSizeIconXs,
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: { size: "xs" },
})
export type InputGroupButtonVariants = VariantProps<typeof inputGroupButtonVariants>
