import { createFileRoute } from "@tanstack/react-router"
import {
  ChevronDownIcon,
  CopyIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Share2Icon,
  Trash2Icon,
} from "lucide-react"
import { useState } from "react"

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/dropdown-menu")({
  component: DropdownMenuPage,
})

function DropdownMenuPage() {
  return (
    <ComponentDocPage
      name="Dropdown Menu"
      summary="Contextual commands, item groups, shortcuts, checkable items, and destructive actions."
      usage="Use grouped menus for contextual actions. Place destructive commands after a separator."
      imports={[
        "DropdownMenu",
        "DropdownMenuTrigger",
        "DropdownMenuContent",
        "DropdownMenuItem",
      ]}
    >
      <ComponentExample
        title="Actions Menu"
        description="A compact menu with labels, shortcuts, checked state, and destructive actions."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Actions
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Project</DropdownMenuLabel>
            <DropdownMenuItem>
              View details
              <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Configure
              <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuCheckboxItem checked>
              Auto publish
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              Archive project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentExample>
      <ComponentExample
        title="With Submenu"
        description="Nested submenus for grouped secondary actions."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              File
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              New file
              <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Open
              <DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <CopyIcon />
                  Copy link
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2Icon />
                  Share to team
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentExample>
      <ComponentExample
        title="Groups with Labels"
        description="Multiple labeled groups organize related actions into sections."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Manage
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Content</DropdownMenuLabel>
              <DropdownMenuItem>
                <PencilIcon />
                Edit page
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Collaboration</DropdownMenuLabel>
              <DropdownMenuItem>
                <Share2Icon />
                Share
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentExample>
      <ComponentExample
        title="Icon-Only Trigger"
        description="Use an icon button as the menu trigger for compact layouts."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-label="More options" size="icon" variant="tertiary">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <PencilIcon />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Share2Icon />
              Share
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ComponentExample>
      <ComponentExample
        title="Checkbox Items"
        description="Use checkbox items for toggleable settings within a menu."
      >
        <CheckboxMenuExample />
      </ComponentExample>
    </ComponentDocPage>
  )
}

function CheckboxMenuExample() {
  const [showIcons, setShowIcons] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [compactMode, setCompactMode] = useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Display
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>View options</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={showIcons}
          onCheckedChange={setShowIcons}
        >
          Show icons
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showLabels}
          onCheckedChange={setShowLabels}
        >
          Show labels
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={compactMode}
          onCheckedChange={setCompactMode}
        >
          Compact mode
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
