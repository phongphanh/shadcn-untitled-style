import type * as React from "react"

import { cn } from "@/lib/utils"

import { Label } from "./label"

function Field({
  className,
  disabled,
  invalid,
  ...props
}: React.ComponentProps<"div"> & {
  disabled?: boolean
  invalid?: boolean
}) {
  return (
    <div
      data-slot="untitled-field"
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
      className={cn("group/untitled-field grid gap-1.5", className)}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="untitled-field-label"
      className={cn("leading-5", className)}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="untitled-field-description"
      className={cn(
        "text-sm text-neutral-500 dark:text-neutral-400",
        className
      )}
      {...props}
    />
  )
}

function FieldError({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="untitled-field-error"
      className={cn(
        "text-sm font-medium text-red-600 dark:text-red-400",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-field-group"
      className={cn("grid gap-4", className)}
      {...props}
    />
  )
}

export { Field, FieldDescription, FieldError, FieldGroup, FieldLabel }
