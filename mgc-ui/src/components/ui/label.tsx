import * as React from "react"
import { cn } from "cn"

import { label as labelClasses } from "@/recipes/label"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        labelClasses.root,
        className
      )}
      {...props}
    />
  )
}

export { Label }
