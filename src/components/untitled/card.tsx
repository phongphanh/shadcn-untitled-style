import type * as React from "react"

import { cn } from "@/lib/utils"

import { panel } from "./styles"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card"
      className={cn(`${panel} overflow-hidden`, className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card-header"
      className={cn(
        "grid gap-1 border-b border-neutral-200 p-4 dark:border-neutral-800",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card-title"
      className={cn("text-base font-semibold tracking-[-0.01em]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card-description"
      className={cn(
        "text-sm text-neutral-500 dark:text-neutral-400",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card-content"
      className={cn("p-4", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="untitled-card-footer"
      className={cn(
        "flex items-center justify-end gap-2 border-t border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/60",
        className
      )}
      {...props}
    />
  )
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
