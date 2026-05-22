import { createFileRoute } from "@tanstack/react-router"
import {
  ArchiveIcon,
  CalendarDaysIcon,
  CheckIcon,
  Edit3Icon,
  Trash2Icon,
} from "lucide-react"

import {
  ButtonGroup,
  ButtonGroupDot,
  ButtonGroupItem,
  ButtonGroupToggle,
  ButtonGroupToggleItem,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/button-groups")({
  component: ButtonGroupsPage,
})

function ButtonGroupsPage() {
  return (
    <ComponentDocPage
      name="Button Groups"
      summary="Joined action and selection controls for compact command rows."
      usage="Use button groups when related actions or mutually related choices should read as one control."
      imports={[
        "ButtonGroup",
        "ButtonGroupItem",
        "ButtonGroupToggle",
        "ButtonGroupToggleItem",
        "ButtonGroupDot",
      ]}
    >
      <ComponentExample
        title="Button Group Example"
        description="A basic grouped command row keeps related actions visually connected."
      >
        <ButtonGroup aria-label="Project actions">
          <ButtonGroupItem>Archive</ButtonGroupItem>
          <ButtonGroupItem>Edit</ButtonGroupItem>
          <ButtonGroupItem>Delete</ButtonGroupItem>
        </ButtonGroup>
      </ComponentExample>

      <ComponentExample
        title="Leading Icon"
        description="Icons improve recognition for dense repeated actions without changing the joined shape."
      >
        <ButtonGroup aria-label="Project actions with icons">
          <ButtonGroupItem>
            <ArchiveIcon />
            Archive
          </ButtonGroupItem>
          <ButtonGroupItem>
            <Edit3Icon />
            Edit
          </ButtonGroupItem>
          <ButtonGroupItem>
            <Trash2Icon />
            Delete
          </ButtonGroupItem>
        </ButtonGroup>
      </ComponentExample>

      <ComponentExample
        title="With Dot"
        description="A small status dot works for grouped filters where each item carries live state."
      >
        <ButtonGroup aria-label="Pipeline status">
          <ButtonGroupItem>
            <ButtonGroupDot />
            Active
          </ButtonGroupItem>
          <ButtonGroupItem>
            <ButtonGroupDot className="bg-amber-500 shadow-[0_0_0_3px_rgb(245_158_11_/_0.14)]" />
            Pending
          </ButtonGroupItem>
          <ButtonGroupItem>
            <ButtonGroupDot className="bg-neutral-400 shadow-[0_0_0_3px_rgb(115_115_115_/_0.14)]" />
            Paused
          </ButtonGroupItem>
        </ButtonGroup>
      </ComponentExample>

      <ComponentExample
        title="Disabled"
        description="Disable every item when the whole grouped action is unavailable."
      >
        <ButtonGroup aria-label="Disabled project actions" disabled>
          <ButtonGroupItem disabled>
            <ArchiveIcon />
            Archive
          </ButtonGroupItem>
          <ButtonGroupItem disabled>
            <Edit3Icon />
            Edit
          </ButtonGroupItem>
          <ButtonGroupItem disabled>
            <Trash2Icon />
            Delete
          </ButtonGroupItem>
        </ButtonGroup>
      </ComponentExample>

      <ComponentExample
        title="Disabled Individual Item"
        description="Disable only the unavailable item when the rest of the group still applies."
      >
        <ButtonGroup aria-label="Project actions with one disabled item">
          <ButtonGroupItem>
            <ArchiveIcon />
            Archive
          </ButtonGroupItem>
          <ButtonGroupItem>
            <Edit3Icon />
            Edit
          </ButtonGroupItem>
          <ButtonGroupItem disabled>
            <Trash2Icon />
            Delete
          </ButtonGroupItem>
        </ButtonGroup>
      </ComponentExample>

      <ComponentExample
        title="Selection"
        description="Single selection uses a toggle group so one value can be active at a time."
      >
        <ButtonGroupToggle
          aria-label="Schedule range"
          defaultValue="today"
          type="single"
        >
          <ButtonGroupToggleItem value="today">
            <CalendarDaysIcon />
            Today
          </ButtonGroupToggleItem>
          <ButtonGroupToggleItem value="tomorrow">
            Tomorrow
          </ButtonGroupToggleItem>
          <ButtonGroupToggleItem value="week">This week</ButtonGroupToggleItem>
        </ButtonGroupToggle>
      </ComponentExample>

      <ComponentExample
        title="Multiple Selection"
        description="Multiple selection allows related filters to be active together."
      >
        <ButtonGroupToggle
          aria-label="Dashboard filters"
          defaultValue={["open", "mine"]}
          type="multiple"
        >
          <ButtonGroupToggleItem value="open">
            <CheckIcon />
            Open
          </ButtonGroupToggleItem>
          <ButtonGroupToggleItem value="mine">
            Assigned to me
          </ButtonGroupToggleItem>
          <ButtonGroupToggleItem value="flagged">Flagged</ButtonGroupToggleItem>
        </ButtonGroupToggle>
      </ComponentExample>

      <ComponentExample
        title="Sizes"
        description="Use compact sizes inside tables and larger sizes for toolbar controls."
      >
        <div className="grid gap-3">
          <ButtonGroup aria-label="Small size">
            <ButtonGroupItem size="sm">Day</ButtonGroupItem>
            <ButtonGroupItem size="sm">Week</ButtonGroupItem>
            <ButtonGroupItem size="sm">Month</ButtonGroupItem>
          </ButtonGroup>
          <ButtonGroup aria-label="Medium size">
            <ButtonGroupItem>Day</ButtonGroupItem>
            <ButtonGroupItem>Week</ButtonGroupItem>
            <ButtonGroupItem>Month</ButtonGroupItem>
          </ButtonGroup>
          <ButtonGroup aria-label="Large size">
            <ButtonGroupItem size="lg">Day</ButtonGroupItem>
            <ButtonGroupItem size="lg">Week</ButtonGroupItem>
            <ButtonGroupItem size="lg">Month</ButtonGroupItem>
          </ButtonGroup>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
