import { createFileRoute } from "@tanstack/react-router"
import {
  ArrowRightIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"
import type { ComponentProps } from "react"

import { Button } from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/button")({
  component: ButtonPage,
})

const buttonSizes = ["sm", "md", "lg", "xl"] as const

function ButtonPage() {
  return (
    <ComponentDocPage
      name="Button"
      summary="Action controls for primary flows, secondary actions, link-like actions, destructive decisions, icon tools, loading, and disabled states."
      usage="Use primary for the main page action, secondary for supporting actions, tertiary or link styles for low-emphasis actions, and destructive variants only when the action is risky."
      imports={["Button"]}
    >
      <ComponentExample
        title="Button Example"
        description="A common action row with destructive, secondary, and primary intent."
      >
        <div className="flex flex-wrap gap-2">
          <Button variant="destructive">Delete project</Button>
          <Button variant="secondary">Stage for publish</Button>
          <Button>Publish now</Button>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Primary Buttons"
        description="Primary buttons cover the main action across compact and spacious layouts."
      >
        <ButtonSizeRow variant="primary" />
      </ComponentExample>
      <ComponentExample
        title="Secondary Buttons"
        description="Secondary buttons support the primary action without competing for attention."
      >
        <ButtonSizeRow variant="secondary" />
      </ComponentExample>
      <ComponentExample
        title="Tertiary Buttons"
        description="Tertiary buttons work well for quiet commands inside dense product surfaces."
      >
        <ButtonSizeRow variant="tertiary" />
      </ComponentExample>
      <ComponentExample
        title="Link Buttons"
        description="Use link-like buttons for navigation or very low-emphasis commands."
      >
        <div className="grid gap-3">
          <ButtonSizeRow variant="link" />
          <ButtonSizeRow variant="link-gray" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Icon Leading Buttons"
        description="A leading icon helps identify the action before the label is read."
      >
        <div className="grid gap-3">
          <ButtonSizeRow icon="leading" variant="primary" />
          <ButtonSizeRow icon="leading" variant="secondary" />
          <ButtonSizeRow icon="leading" variant="tertiary" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Icon Trailing Buttons"
        description="A trailing icon works well when the label leads and the icon implies direction."
      >
        <div className="grid gap-3">
          <ButtonSizeRow icon="trailing" variant="primary" />
          <ButtonSizeRow icon="trailing" variant="secondary" />
          <ButtonSizeRow icon="trailing" variant="tertiary" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Icon Only Buttons"
        description="Icon-only buttons need an accessible label for screen readers."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button aria-label="Add item" size="icon">
            <PlusIcon />
          </Button>
          <Button aria-label="Download" size="icon" variant="secondary">
            <DownloadIcon />
          </Button>
          <Button aria-label="More options" size="icon" variant="tertiary">
            <MoreHorizontalIcon />
          </Button>
          <Button aria-label="Delete" size="icon" variant="destructive">
            <Trash2Icon />
          </Button>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Loading Buttons"
        description="Loading buttons show work in progress and become non-interactive."
      >
        <div className="grid gap-3">
          <ButtonSizeRow loading variant="primary" />
          <ButtonSizeRow loading variant="secondary" />
          <ButtonSizeRow loading variant="tertiary" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Disabled Buttons"
        description="Disabled buttons keep their variant shape, reduce emphasis, and show a not-allowed cursor."
      >
        <div className="grid gap-3">
          <ButtonSizeRow disabled variant="primary" />
          <ButtonSizeRow disabled variant="secondary" />
          <ButtonSizeRow disabled variant="tertiary" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Destructive Buttons"
        description="Destructive actions keep the same hierarchy while switching to a warning color treatment."
      >
        <div className="grid gap-3">
          <ButtonSizeRow variant="destructive" />
          <ButtonSizeRow variant="destructive-secondary" />
          <ButtonSizeRow variant="destructive-tertiary" />
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}

function ButtonSizeRow({
  disabled,
  icon,
  loading,
  variant,
}: {
  disabled?: boolean
  icon?: "leading" | "trailing"
  loading?: boolean
  variant: ComponentProps<typeof Button>["variant"]
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {buttonSizes.map((size) => (
        <Button
          disabled={disabled}
          key={size}
          loading={loading}
          size={size}
          variant={variant}
        >
          {icon === "leading" ? <PlusIcon /> : null}
          Button {size}
          {icon === "trailing" ? <ArrowRightIcon /> : null}
        </Button>
      ))}
    </div>
  )
}
