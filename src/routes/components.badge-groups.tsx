import { createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { BadgeGroup } from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/badge-groups")({
  component: BadgeGroupsPage,
})

const colors = ["gray", "brand", "error", "warning", "success"] as const

const examples = {
  gray: {
    badge: "New feature",
    message: "We've just released a new feature",
  },
  brand: {
    badge: "Update",
    message: "The dashboard workspace is now available",
  },
  error: {
    badge: "Error",
    message: "There was a problem with that action",
  },
  warning: {
    badge: "Warning",
    message: "Just to let you know this might be a problem",
  },
  success: {
    badge: "Success",
    message: "You've updated your profile and details",
  },
} satisfies Record<
  (typeof colors)[number],
  {
    badge: string
    message: string
  }
>

function BadgeGroupsPage() {
  return (
    <ComponentDocPage
      name="Badge Groups"
      summary="Inline announcement and status chips that combine a short badge with supporting text."
      usage="Use badge groups when a compact callout needs both a category label and a sentence-length message."
      imports={["BadgeGroup"]}
    >
      <ComponentExample
        title="Pill Color Leading"
        description="The leading badge makes the category scannable before the announcement copy."
      >
        <div className="grid gap-3">
          {colors.map((color) => (
            <BadgeGroup key={color} badge={examples[color].badge} color={color}>
              {examples[color].message}
            </BadgeGroup>
          ))}
        </div>
      </ComponentExample>

      <ComponentExample
        title="Pill Color Trailing"
        description="Trailing badges keep the message first while preserving compact status context."
      >
        <div className="grid gap-3">
          {colors.map((color) => (
            <BadgeGroup
              key={color}
              badge={examples[color].badge}
              badgePosition="trailing"
              color={color}
            >
              {examples[color].message}
            </BadgeGroup>
          ))}
        </div>
      </ComponentExample>

      <ComponentExample
        title="Modern Leading"
        description="The modern style uses a white surface, thin border, and subtle shadow for dashboard callouts."
      >
        <div className="grid gap-3">
          {colors.map((color) => (
            <BadgeGroup
              key={color}
              badge={examples[color].badge}
              color={color}
              variant="modern"
            >
              {examples[color].message}
            </BadgeGroup>
          ))}
        </div>
      </ComponentExample>

      <ComponentExample
        title="Modern Trailing"
        description="Trailing modern groups work well for feed items where the sentence should lead."
      >
        <div className="grid gap-3">
          {colors.map((color) => (
            <BadgeGroup
              key={color}
              badge={examples[color].badge}
              badgePosition="trailing"
              color={color}
              variant="modern"
            >
              {examples[color].message}
            </BadgeGroup>
          ))}
        </div>
      </ComponentExample>

      <ComponentExample
        title="With Action Icon"
        description="A subtle icon can make announcement groups feel clickable without turning the pattern into a full button."
      >
        <div className="grid gap-3">
          <BadgeGroup badge="New" color="gray" variant="modern">
            <span className="inline-flex min-w-0 items-center gap-1">
              <span className="truncate">Preview the billing redesign</span>
              <ArrowRightIcon className="size-3.5 shrink-0" />
            </span>
          </BadgeGroup>
          <BadgeGroup badge="Beta" color="brand">
            <span className="inline-flex min-w-0 items-center gap-1">
              <span className="truncate">
                Invite teammates to the new workspace
              </span>
              <ArrowRightIcon className="size-3.5 shrink-0" />
            </span>
          </BadgeGroup>
        </div>
      </ComponentExample>

      <ComponentExample
        title="Responsive Width"
        description="Long messages truncate within the group instead of pushing surrounding layout out of bounds."
      >
        <div className="grid max-w-sm gap-3">
          <BadgeGroup
            badge="Release"
            className="max-w-full"
            color="success"
            variant="modern"
          >
            A longer production release note that stays compact inside narrow
            layouts
          </BadgeGroup>
          <BadgeGroup
            badge="Incident"
            badgePosition="trailing"
            className="max-w-full"
            color="error"
          >
            Elevated API latency in one region while retries are recovering
          </BadgeGroup>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
