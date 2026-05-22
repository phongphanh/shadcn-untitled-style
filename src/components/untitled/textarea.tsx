import type * as React from "react"

import { cn } from "@/lib/utils"

import { fieldControl, fieldFocus } from "./styles"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="untitled-textarea"
      className={cn(
        `${fieldControl} ${fieldFocus} min-h-24 resize-y px-3 py-2 leading-5`,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
