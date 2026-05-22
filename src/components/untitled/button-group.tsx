import { cva, type VariantProps } from "class-variance-authority"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

import { focusRing, iconButton } from "./styles"

const buttonGroupItemVariants = cva(
  `relative inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-neutral-300 bg-white px-3.5 text-sm font-medium text-neutral-700 shadow-xs transition-colors outline-none hover:bg-neutral-50 hover:text-neutral-950 active:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-neutral-700 data-[state=on]:z-10 data-[state=on]:border-neutral-950 data-[state=on]:bg-neutral-950 data-[state=on]:text-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:active:bg-neutral-800 dark:disabled:hover:bg-neutral-950 dark:disabled:hover:text-neutral-300 dark:data-[state=on]:border-neutral-50 dark:data-[state=on]:bg-neutral-50 dark:data-[state=on]:text-neutral-950 ${focusRing} ${iconButton}`,
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-3.5",
        lg: "h-10 px-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const buttonGroupVariants = cva(
  "group/untitled-button-group m-0 inline-flex min-w-0 max-w-full items-center overflow-hidden rounded-lg border-0 p-0",
  {
    variants: {
      orientation: {
        horizontal:
          "[&>[data-slot=untitled-button-group-item]]:rounded-none [&>[data-slot=untitled-button-group-item]+[data-slot=untitled-button-group-item]]:-ml-px [&>[data-slot=untitled-button-group-item]:first-child]:rounded-l-lg [&>[data-slot=untitled-button-group-item]:last-child]:rounded-r-lg",
        vertical:
          "flex-col [&>[data-slot=untitled-button-group-item]]:w-full [&>[data-slot=untitled-button-group-item]]:rounded-none [&>[data-slot=untitled-button-group-item]+[data-slot=untitled-button-group-item]]:-mt-px [&>[data-slot=untitled-button-group-item]:first-child]:rounded-t-lg [&>[data-slot=untitled-button-group-item]:last-child]:rounded-b-lg",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

type ButtonGroupProps = React.ComponentProps<"fieldset"> &
  VariantProps<typeof buttonGroupVariants> & {
    disabled?: boolean
  }

function ButtonGroup({
  className,
  disabled,
  orientation,
  ...props
}: ButtonGroupProps) {
  return (
    <fieldset
      aria-disabled={disabled || undefined}
      data-disabled={disabled || undefined}
      data-orientation={orientation ?? "horizontal"}
      data-slot="untitled-button-group"
      disabled={disabled}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupItem({
  className,
  disabled,
  size,
  type = "button",
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonGroupItemVariants>) {
  return (
    <button
      data-slot="untitled-button-group-item"
      disabled={disabled}
      type={type}
      className={cn(
        buttonGroupItemVariants({ size }),
        "group-data-[disabled=true]/untitled-button-group:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupToggle({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof buttonGroupVariants>) {
  return (
    <ToggleGroupPrimitive.Root
      data-orientation={orientation}
      data-slot="untitled-button-group"
      orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupToggleItem({
  className,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof buttonGroupItemVariants>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="untitled-button-group-item"
      className={cn(buttonGroupItemVariants({ size }), className)}
      {...props}
    />
  )
}

function ButtonGroupDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="untitled-button-group-dot"
      className={cn(
        "size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgb(16_185_129_/_0.12)]",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupDot,
  ButtonGroupItem,
  ButtonGroupToggle,
  ButtonGroupToggleItem,
  buttonGroupItemVariants,
  buttonGroupVariants,
}
