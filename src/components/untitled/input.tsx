import type * as React from "react"

import { cn } from "@/lib/utils"

import { fieldControl, fieldFocus } from "./styles"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="untitled-input"
      type={type}
      className={cn(`${fieldControl} ${fieldFocus} h-9 px-3`, className)}
      {...props}
    />
  )
}

export { Input }
