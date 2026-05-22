import { Label as LabelPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="untitled-label"
      className={cn(
        "text-sm font-medium text-neutral-800 group-data-[disabled=true]/untitled-field:cursor-not-allowed group-data-[disabled=true]/untitled-field:opacity-60 group-data-[invalid=true]/untitled-field:text-red-600 dark:text-neutral-200 dark:group-data-[invalid=true]/untitled-field:text-red-400",
        className
      )}
      {...props}
    />
  )
}

export { Label }
