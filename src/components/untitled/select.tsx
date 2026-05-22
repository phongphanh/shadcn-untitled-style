import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

import { fieldControl, fieldFocus, menuItem } from "./styles"

type SelectSize = "sm" | "md" | "lg"

const selectTriggerSize = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-3.5 text-sm",
  lg: "h-11 px-4 text-base",
} satisfies Record<SelectSize, string>

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="untitled-select" {...props} />
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="untitled-select-group"
      className={cn("p-1", className)}
      {...props}
    />
  )
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="untitled-select-value" {...props} />
}

function SelectTrigger({
  className,
  children,
  leading,
  leadingAvatar,
  leadingDot,
  size = "sm",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  leading?: React.ReactNode
  leadingAvatar?: React.ReactNode
  leadingDot?: string
  size?: SelectSize
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="untitled-select-trigger"
      data-size={size}
      className={cn(
        `${fieldControl} ${fieldFocus} flex items-center justify-between gap-2 data-[state=open]:border-neutral-400 data-[placeholder]:text-neutral-500 dark:data-[state=open]:border-neutral-600 [&_svg]:size-4 [&_svg]:shrink-0`,
        selectTriggerSize[size],
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2">
        {leading ? (
          <span
            data-slot="untitled-select-trigger-leading"
            className="flex shrink-0 items-center text-neutral-500 dark:text-neutral-400"
          >
            {leading}
          </span>
        ) : null}
        {leadingAvatar ? (
          <span
            data-slot="untitled-select-trigger-avatar"
            className="flex shrink-0 items-center"
          >
            {leadingAvatar}
          </span>
        ) : null}
        {leadingDot ? (
          <span
            aria-hidden="true"
            data-slot="untitled-select-trigger-dot"
            className={cn("size-2 shrink-0 rounded-full", leadingDot)}
          />
        ) : null}
        <span className="min-w-0 truncate">{children}</span>
      </span>
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="text-neutral-500" aria-hidden="true" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="untitled-select-content"
        position={position}
        sideOffset={sideOffset}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-40 overflow-hidden rounded-lg border border-neutral-200 bg-white text-neutral-950 shadow-lg shadow-neutral-950/8 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50",
          position === "popper" &&
            "w-(--radix-select-trigger-width) data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
          className
        )}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport className="p-1">
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="untitled-select-label"
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-neutral-500",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  avatar,
  className,
  children,
  dotClassName,
  leading,
  supportingText,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item> & {
  avatar?: React.ReactNode
  dotClassName?: string
  leading?: React.ReactNode
  supportingText?: React.ReactNode
}) {
  return (
    <SelectPrimitive.Item
      data-slot="untitled-select-item"
      className={cn(`${menuItem} pr-8`, className)}
      {...props}
    >
      <span className="absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="size-4" aria-hidden="true" />
        </SelectPrimitive.ItemIndicator>
      </span>
      {leading ? (
        <span
          data-slot="untitled-select-item-leading"
          className="flex shrink-0 items-center text-neutral-500 dark:text-neutral-400"
        >
          {leading}
        </span>
      ) : null}
      {avatar ? (
        <span
          data-slot="untitled-select-item-avatar"
          className="flex shrink-0 items-center"
        >
          {avatar}
        </span>
      ) : null}
      {dotClassName ? (
        <span
          aria-hidden="true"
          data-slot="untitled-select-item-dot"
          className={cn("size-2 shrink-0 rounded-full", dotClassName)}
        />
      ) : null}
      <SelectPrimitive.ItemText>
        <span className="grid min-w-0 gap-0.5">
          <span className="truncate">{children}</span>
          {supportingText ? (
            <span className="truncate text-neutral-500 text-xs dark:text-neutral-400">
              {supportingText}
            </span>
          ) : null}
        </span>
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="untitled-select-separator"
      className={cn(
        "-mx-1 my-1 h-px bg-neutral-200 dark:bg-neutral-800",
        className
      )}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="untitled-select-scroll-up"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronUpIcon className="size-4" aria-hidden="true" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="untitled-select-scroll-down"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronDownIcon className="size-4" aria-hidden="true" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
