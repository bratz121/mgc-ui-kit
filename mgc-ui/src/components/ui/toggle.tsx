"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggle as toggleClasses } from "@/recipes/toggle"

const toggleVariants = cva(
  toggleClasses.base,
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: toggleClasses.variantOutline,
      },
      size: {
        default:
          toggleClasses.sizeDefault,
        sm: toggleClasses.sizeSm,
        lg: toggleClasses.sizeLg,
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
