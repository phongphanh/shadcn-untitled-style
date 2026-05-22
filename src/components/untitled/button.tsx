import { cva, type VariantProps } from "class-variance-authority"
import { Loader2Icon } from "lucide-react"
import { Slot } from "radix-ui"
import type * as React from "react"

import { cn } from "@/lib/utils"

import { controlBase, focusRing, iconButton } from "./styles"

const buttonVariants = cva(
  `${controlBase} ${focusRing} ${iconButton} border shadow-xs active:translate-y-px`,
  {
    variants: {
      variant: {
        primary:
          "border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800 disabled:hover:bg-neutral-950 dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 dark:disabled:hover:bg-neutral-50",
        secondary:
          "border-neutral-200 bg-neutral-100 text-neutral-950 hover:bg-neutral-200 disabled:hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 dark:disabled:hover:bg-neutral-800",
        outline:
          "border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-50 hover:text-neutral-950 disabled:hover:bg-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900 dark:disabled:hover:bg-neutral-950",
        tertiary:
          "border-transparent bg-transparent text-neutral-700 shadow-none hover:bg-neutral-100 hover:text-neutral-950 disabled:hover:bg-transparent dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:disabled:hover:bg-transparent",
        ghost:
          "border-transparent bg-transparent text-neutral-700 shadow-none hover:bg-neutral-100 hover:text-neutral-950 disabled:hover:bg-transparent dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 dark:disabled:hover:bg-transparent",
        link: "h-auto border-transparent bg-transparent px-0 text-neutral-950 shadow-none hover:text-neutral-700 disabled:hover:text-neutral-950 dark:text-neutral-50 dark:hover:text-neutral-300 dark:disabled:hover:text-neutral-50",
        "link-gray":
          "h-auto border-transparent bg-transparent px-0 text-neutral-600 shadow-none hover:text-neutral-950 disabled:hover:text-neutral-600 dark:text-neutral-400 dark:hover:text-neutral-50 dark:disabled:hover:text-neutral-400",
        destructive:
          "border-red-600 bg-red-600 text-white hover:bg-red-700 focus-visible:border-red-600 focus-visible:ring-red-600/20 disabled:hover:bg-red-600 dark:border-red-500 dark:bg-red-500 dark:text-white dark:hover:bg-red-400 dark:disabled:hover:bg-red-500",
        "destructive-secondary":
          "border-red-200 bg-red-50 text-red-700 hover:bg-red-100 focus-visible:border-red-600 focus-visible:ring-red-600/20 disabled:hover:bg-red-50 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/70 dark:disabled:hover:bg-red-950/40",
        "destructive-tertiary":
          "border-transparent bg-transparent text-red-700 shadow-none hover:bg-red-50 focus-visible:border-red-600 focus-visible:ring-red-600/20 disabled:hover:bg-transparent dark:text-red-300 dark:hover:bg-red-950/40 dark:disabled:hover:bg-transparent",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-3.5",
        lg: "h-10 px-4",
        xl: "h-11 px-5 text-base",
        icon: "size-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    loading?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="untitled-button"
      data-loading={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2Icon className="animate-spin" aria-hidden="true" />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
