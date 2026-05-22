import { Avatar as AvatarPrimitive } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "md",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "sm" | "md" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="untitled-avatar"
      data-size={size}
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full border border-white bg-neutral-100 shadow-xs ring-1 ring-neutral-950/8 data-[size=lg]:size-10 data-[size=md]:size-8 data-[size=sm]:size-6 dark:border-neutral-950 dark:bg-neutral-800 dark:ring-white/10",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="untitled-avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="untitled-avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center bg-neutral-100 text-sm font-medium text-neutral-600 data-[size=sm]:text-xs dark:bg-neutral-800 dark:text-neutral-300",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-avatar-group"
      className={cn("flex -space-x-2", className)}
      {...props}
    />
  )
}

export { Avatar, AvatarFallback, AvatarGroup, AvatarImage }
