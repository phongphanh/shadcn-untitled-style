import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

import { focusRing } from "./styles"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="untitled-checkbox"
      className={cn(
        `${focusRing} peer flex size-4 shrink-0 items-center justify-center rounded border border-neutral-300 bg-white text-white shadow-xs transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-neutral-950 data-[state=checked]:bg-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:data-[state=checked]:border-neutral-50 dark:data-[state=checked]:bg-neutral-50 dark:data-[state=checked]:text-neutral-950`,
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="untitled-checkbox-indicator"
        className="flex items-center justify-center"
      >
        <CheckIcon className="size-3" aria-hidden="true" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
