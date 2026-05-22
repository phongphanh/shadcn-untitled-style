import { Switch as SwitchPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

import { focusRing } from "./styles"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="untitled-switch"
      className={cn(
        `${focusRing} peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent bg-neutral-200 p-0.5 shadow-inner transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-neutral-950 dark:bg-neutral-800 dark:data-[state=checked]:bg-neutral-50`,
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="untitled-switch-thumb"
        className="pointer-events-none block size-4 rounded-full bg-white shadow-sm transition-transform data-[state=checked]:translate-x-4 dark:bg-neutral-950 dark:data-[state=checked]:bg-neutral-950"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
