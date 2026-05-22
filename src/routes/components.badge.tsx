import { createFileRoute } from "@tanstack/react-router"
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  ClockIcon,
  Settings2Icon,
  XCircleIcon,
} from "lucide-react"

import { Badge } from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/badge")({
  component: BadgePage,
})

function BadgePage() {
  return (
    <ComponentDocPage
      name="Badge"
      summary="Compact labels for status, metadata, filters, and object state."
      usage="Default to neutral badges and reserve semantic colors for operational states."
      imports={["Badge"]}
    >
      <ComponentExample
        title="Variants"
        description="Neutral and semantic variants cover common SaaS status language."
      >
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="destructive">Blocked</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </ComponentExample>
      <ComponentExample
        title="With Icons"
        description="Small icons can reinforce status without becoming decorative noise."
      >
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">
            <CheckCircle2Icon />
            Synced
          </Badge>
          <Badge variant="outline">
            <Settings2Icon />
            Configured
          </Badge>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Outline Variants with Icons"
        description="Outline badges pair well with icons for lower-emphasis status indicators."
      >
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">
            <CheckCircle2Icon />
            Passed
          </Badge>
          <Badge variant="outline">
            <ClockIcon />
            Queued
          </Badge>
          <Badge variant="outline">
            <AlertCircleIcon />
            Needs review
          </Badge>
          <Badge variant="outline">
            <XCircleIcon />
            Failed
          </Badge>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Badge Groups"
        description="Inline rows of mixed semantic badges for a realistic status bar."
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="success">Deployed</Badge>
            <Badge variant="info">v2.4.1</Badge>
            <Badge variant="outline">3 regions</Badge>
          </div>
          <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" />
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="warning">2 warnings</Badge>
            <Badge variant="destructive">1 error</Badge>
          </div>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Content Lengths"
        description="Badges accommodate varying text lengths from short codes to descriptive labels."
      >
        <div className="flex flex-wrap gap-2">
          <Badge>v2</Badge>
          <Badge variant="outline">RC</Badge>
          <Badge variant="success">Production ready</Badge>
          <Badge variant="info">Last updated 2 hours ago</Badge>
          <Badge variant="warning">Requires team approval</Badge>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
