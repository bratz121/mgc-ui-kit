import * as React from "react"
import { cn } from "cn"

import { textarea as textareaClasses } from "@/recipes/textarea"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        textareaClasses.root,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
