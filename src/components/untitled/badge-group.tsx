import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "@/lib/utils"

const badgeGroupVariants = cva(
  "inline-flex w-fit max-w-full items-center gap-1 rounded-full text-sm font-medium transition-colors",
  {
    variants: {
      variant: {
        "pill-color": "border px-1 py-1",
        modern: "border bg-white px-3 py-1.5 shadow-xs dark:bg-neutral-950",
      },
      color: {
        gray: "",
        brand: "",
        error: "",
        warning: "",
        success: "",
      },
    },
    compoundVariants: [
      {
        variant: "pill-color",
        color: "gray",
        className:
          "border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300",
      },
      {
        variant: "pill-color",
        color: "brand",
        className:
          "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950 dark:text-indigo-300",
      },
      {
        variant: "pill-color",
        color: "error",
        className:
          "border-red-200 bg-red-50 text-red-700 dark:border-red-900/70 dark:bg-red-950 dark:text-red-300",
      },
      {
        variant: "pill-color",
        color: "warning",
        className:
          "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/70 dark:bg-amber-950 dark:text-amber-300",
      },
      {
        variant: "pill-color",
        color: "success",
        className:
          "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950 dark:text-emerald-300",
      },
      {
        variant: "modern",
        color: "gray",
        className:
          "border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300",
      },
      {
        variant: "modern",
        color: "brand",
        className:
          "border-indigo-200 text-indigo-700 dark:border-indigo-900/70 dark:text-indigo-300",
      },
      {
        variant: "modern",
        color: "error",
        className:
          "border-red-200 text-red-700 dark:border-red-900/70 dark:text-red-300",
      },
      {
        variant: "modern",
        color: "warning",
        className:
          "border-amber-200 text-amber-800 dark:border-amber-900/70 dark:text-amber-300",
      },
      {
        variant: "modern",
        color: "success",
        className:
          "border-emerald-200 text-emerald-700 dark:border-emerald-900/70 dark:text-emerald-300",
      },
    ],
    defaultVariants: {
      color: "gray",
      variant: "pill-color",
    },
  }
)

const badgeGroupBadgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center rounded-full px-2 text-xs font-medium",
  {
    variants: {
      variant: {
        "pill-color": "",
        modern: "",
      },
      color: {
        gray: "",
        brand: "",
        error: "",
        warning: "",
        success: "",
      },
    },
    compoundVariants: [
      {
        variant: "pill-color",
        color: "gray",
        className:
          "bg-white text-neutral-700 shadow-xs dark:bg-neutral-950 dark:text-neutral-300",
      },
      {
        variant: "pill-color",
        color: "brand",
        className:
          "bg-white text-indigo-700 shadow-xs dark:bg-indigo-900/50 dark:text-indigo-200",
      },
      {
        variant: "pill-color",
        color: "error",
        className:
          "bg-white text-red-700 shadow-xs dark:bg-red-900/50 dark:text-red-200",
      },
      {
        variant: "pill-color",
        color: "warning",
        className:
          "bg-white text-amber-800 shadow-xs dark:bg-amber-900/50 dark:text-amber-200",
      },
      {
        variant: "pill-color",
        color: "success",
        className:
          "bg-white text-emerald-700 shadow-xs dark:bg-emerald-900/50 dark:text-emerald-200",
      },
      {
        variant: "modern",
        color: "gray",
        className:
          "bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300",
      },
      {
        variant: "modern",
        color: "brand",
        className:
          "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
      },
      {
        variant: "modern",
        color: "error",
        className: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
      },
      {
        variant: "modern",
        color: "warning",
        className:
          "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
      },
      {
        variant: "modern",
        color: "success",
        className:
          "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
      },
    ],
    defaultVariants: {
      color: "gray",
      variant: "pill-color",
    },
  }
)

type BadgeGroupProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeGroupVariants> & {
    badge: React.ReactNode
    badgeClassName?: string
    badgePosition?: "leading" | "trailing"
    contentClassName?: string
  }

function BadgeGroup({
  badge,
  badgeClassName,
  badgePosition = "leading",
  children,
  className,
  color,
  contentClassName,
  variant,
  ...props
}: BadgeGroupProps) {
  const badgeNode = (
    <span
      data-slot="untitled-badge-group-badge"
      className={cn(
        badgeGroupBadgeVariants({ color, variant }),
        badgeClassName
      )}
    >
      {badge}
    </span>
  )

  const contentNode = (
    <span
      data-slot="untitled-badge-group-content"
      className={cn("min-w-0 truncate px-1.5", contentClassName)}
    >
      {children}
    </span>
  )

  return (
    <span
      data-slot="untitled-badge-group"
      className={cn(badgeGroupVariants({ color, variant }), className)}
      {...props}
    >
      {badgePosition === "leading" ? badgeNode : contentNode}
      {badgePosition === "leading" ? contentNode : badgeNode}
    </span>
  )
}

export { BadgeGroup, badgeGroupBadgeVariants, badgeGroupVariants }
