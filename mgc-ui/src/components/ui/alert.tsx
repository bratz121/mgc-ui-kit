import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { alert as alertClasses } from "@/recipes/alert"

const alertVariants = cva(
  alertClasses.base,
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          alertClasses.variantDestructive,
        // MGC: статусные варианты — мягкая подложка, без рамки.
        success:
          alertClasses.variantSuccess,
        warning:
          alertClasses.variantWarning,
        info: alertClasses.variantInfo,
        critical:
          alertClasses.variantCritical,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        alertClasses.title,
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        alertClasses.description,
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
