import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"

import { cn } from "@/lib/utils"

function clampProgress(value: number) {
  return Math.min(100, Math.max(0, value))
}

const progressBarVariants = cva("grid gap-2", {
  variants: {
    textPosition: {
      none: "",
      right: "grid-cols-[1fr_auto] items-center gap-3",
      bottom: "",
      "top-floating": "pt-7",
      "bottom-floating": "pb-7",
    },
  },
  defaultVariants: {
    textPosition: "none",
  },
})

const progressBarFillVariants = cva(
  "h-full rounded-full bg-neutral-950 transition-[width] dark:bg-neutral-50",
  {
    variants: {
      tone: {
        neutral: "",
        success: "bg-emerald-600 dark:bg-emerald-400",
        warning: "bg-amber-500 dark:bg-amber-400",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
)

type ProgressBarProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof progressBarVariants> &
  VariantProps<typeof progressBarFillVariants> & {
    label?: string
    max?: number
    showValue?: boolean
    value: number
  }

function ProgressBar({
  className,
  label,
  max = 100,
  showValue = true,
  textPosition,
  tone,
  value,
  ...props
}: ProgressBarProps) {
  const percentage = clampProgress((value / max) * 100)
  const valueLabel = `${Math.round(percentage)}%`
  const resolvedTextPosition = textPosition ?? "none"
  const hasBottomText = resolvedTextPosition === "bottom"
  const hasFloatingText =
    resolvedTextPosition === "top-floating" ||
    resolvedTextPosition === "bottom-floating"
  const visibleValue = showValue ? valueLabel : null

  const track = (
    <div className="relative">
      {hasFloatingText && visibleValue ? (
        <span
          data-slot="untitled-progress-floating-label"
          className={cn(
            "absolute -translate-x-1/2 font-medium text-neutral-700 text-sm dark:text-neutral-300",
            resolvedTextPosition === "top-floating" ? "-top-7" : "top-4"
          )}
          style={{ left: `${percentage}%` }}
        >
          {visibleValue}
        </span>
      ) : null}
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={value}
        aria-valuetext={valueLabel}
        data-slot="untitled-progress-bar-track"
        role="progressbar"
        className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800"
      >
        <div
          data-slot="untitled-progress-bar-fill"
          className={progressBarFillVariants({ tone })}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )

  return (
    <div
      data-slot="untitled-progress-bar"
      className={cn(progressBarVariants({ textPosition }), className)}
      {...props}
    >
      {track}
      {resolvedTextPosition === "right" && visibleValue ? (
        <span className="font-medium text-neutral-700 text-sm dark:text-neutral-300">
          {visibleValue}
        </span>
      ) : null}
      {hasBottomText && visibleValue ? (
        <span className="font-medium text-neutral-700 text-sm dark:text-neutral-300">
          {visibleValue}
        </span>
      ) : null}
    </div>
  )
}

const progressCircleVariants = cva("grid w-fit justify-items-center gap-2", {
  variants: {
    shape: {
      circle: "",
      half: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: {
    shape: "circle",
    size: "md",
  },
})

const circleSize = {
  sm: {
    dimension: "size-20",
    label: "text-lg",
    stroke: 10,
  },
  md: {
    dimension: "size-28",
    label: "text-xl",
    stroke: 9,
  },
  lg: {
    dimension: "size-36",
    label: "text-2xl",
    stroke: 8,
  },
} as const

type ProgressCircleProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof progressCircleVariants> & {
    description?: string
    label?: string
    max?: number
    showValue?: boolean
    value: number
  }

function ProgressCircle({
  className,
  description,
  label,
  max = 100,
  shape = "circle",
  showValue = true,
  size = "md",
  value,
  ...props
}: ProgressCircleProps) {
  const percentage = clampProgress((value / max) * 100)
  const valueLabel = `${Math.round(percentage)}%`
  const sizeConfig = circleSize[size ?? "md"]
  const isHalf = shape === "half"

  return (
    <div
      data-slot="untitled-progress-circle"
      className={cn(progressCircleVariants({ shape, size }), className)}
      {...props}
    >
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={value}
        aria-valuetext={valueLabel}
        data-slot="untitled-progress-circle-graphic"
        role="progressbar"
        className={cn(
          "relative grid place-items-center",
          isHalf ? "h-16 w-32 overflow-hidden" : sizeConfig.dimension
        )}
      >
        {isHalf ? (
          <svg
            aria-hidden="true"
            className="h-16 w-32 overflow-visible"
            viewBox="0 0 120 64"
          >
            <path
              d="M 12 56 A 48 48 0 0 1 108 56"
              fill="none"
              pathLength={100}
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={10}
              className="text-neutral-100 dark:text-neutral-800"
            />
            <path
              d="M 12 56 A 48 48 0 0 1 108 56"
              fill="none"
              pathLength={100}
              stroke="currentColor"
              strokeDasharray={`${percentage} 100`}
              strokeLinecap="round"
              strokeWidth={10}
              className="text-neutral-950 transition-[stroke-dasharray] dark:text-neutral-50"
            />
          </svg>
        ) : (
          <svg aria-hidden="true" className="size-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              fill="none"
              r="42"
              stroke="currentColor"
              strokeWidth={sizeConfig.stroke}
              className="text-neutral-100 dark:text-neutral-800"
            />
            <circle
              cx="50"
              cy="50"
              fill="none"
              r="42"
              stroke="currentColor"
              strokeDasharray={`${percentage} 100`}
              strokeLinecap="round"
              strokeWidth={sizeConfig.stroke}
              className="-rotate-90 origin-center text-neutral-950 transition-[stroke-dasharray] dark:text-neutral-50"
              pathLength={100}
            />
          </svg>
        )}
        {showValue ? (
          <span
            className={cn(
              "absolute font-semibold text-neutral-950 dark:text-neutral-50",
              isHalf ? "bottom-0 text-xl" : sizeConfig.label
            )}
          >
            {valueLabel}
          </span>
        ) : null}
      </div>
      {label || description ? (
        <div className="grid justify-items-center gap-0.5 text-center">
          {label ? (
            <span className="font-medium text-neutral-950 text-sm dark:text-neutral-50">
              {label}
            </span>
          ) : null}
          {description ? (
            <span className="text-neutral-500 text-sm dark:text-neutral-400">
              {description}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export {
  ProgressBar,
  ProgressCircle,
  progressBarFillVariants,
  progressBarVariants,
  progressCircleVariants,
}
