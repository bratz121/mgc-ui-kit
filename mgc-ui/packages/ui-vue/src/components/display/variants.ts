import { cva } from "class-variance-authority"

import { alert as alertClasses } from "@kit/recipes/alert"
import { empty as emptyClasses } from "@kit/recipes/empty"
import { item as itemClasses } from "@kit/recipes/item"
import { buttonGroup } from "@kit/recipes/button-group"

/* Классы — как в React-ките (ui/alert, ui/empty, ui/item, ui/button-group). */

export const alertVariants = cva(
  alertClasses.base,
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive: alertClasses.variantDestructive,
        // MGC: статусные варианты — мягкая подложка, без рамки.
        success: alertClasses.variantSuccess,
        warning: alertClasses.variantWarning,
        info: alertClasses.variantInfo,
        critical: alertClasses.variantCritical,
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export const emptyMediaVariants = cva(emptyClasses.mediaBase, {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: emptyClasses.mediaVariantIcon,
    },
  },
  defaultVariants: { variant: "default" },
})

export const itemVariants = cva(
  itemClasses.base,
  {
    variants: {
      variant: { default: "border-transparent", outline: "border-border", muted: "border-transparent bg-muted/50" },
      size: { default: "gap-2.5 px-3 py-2.5", sm: "gap-2.5 px-3 py-2.5", xs: itemClasses.sizeXs },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export const itemMediaVariants = cva(
  itemClasses.mediaBase,
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image: itemClasses.mediaVariantImage,
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export const buttonGroupVariants = cva(
  buttonGroup.base,
  {
    variants: {
      orientation: {
        horizontal:
          buttonGroup.orientationHorizontal,
        vertical:
          buttonGroup.orientationVertical,
      },
    },
    defaultVariants: { orientation: "horizontal" },
  }
)
