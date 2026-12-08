import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { empty as emptyClasses, emptyInline } from "@/recipes/empty"

/** variant="inline" — строка с пунктирной рамкой: подсказка слева, действие справа (пустой раздел записи). */
function Empty({ className, variant = "default", ...props }: React.ComponentProps<"div"> & { variant?: "default" | "inline" }) {
  return (
    <div
      data-slot="empty"
      data-variant={variant}
      className={cn(
        emptyClasses.root,
        variant === "inline" && emptyInline.root,
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(emptyClasses.header, className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  emptyClasses.mediaBase,
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: emptyClasses.mediaVariantIcon,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        emptyClasses.title,
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        emptyClasses.description,
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        emptyClasses.content,
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
