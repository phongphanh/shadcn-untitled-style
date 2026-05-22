import { createFileRoute } from "@tanstack/react-router"

import { type ComponentPageLink, ComponentsIndexPage } from "./-components"

export const Route = createFileRoute("/components/")({
  component: ComponentsRouteIndexPage,
})

const componentPages = [
  {
    to: "/components/button",
    name: "Button",
    summary:
      "Action controls for primary flows, secondary actions, icon tools, destructive decisions, and pending states.",
    usage:
      "Use primary for the main page action, outline for secondary actions, ghost for low-emphasis tools, and destructive only when the action is risky.",
    exampleCount: 11,
  },
  {
    to: "/components/button-groups",
    name: "Button Groups",
    summary: "Joined action and selection controls for compact command rows.",
    usage:
      "Use button groups when related actions or mutually related choices should read as one control.",
    exampleCount: 8,
  },
  {
    to: "/components/badge",
    name: "Badge",
    summary: "Compact labels for status, metadata, filters, and object state.",
    usage:
      "Default to neutral badges and reserve semantic colors for operational states.",
    exampleCount: 5,
  },
  {
    to: "/components/badge-groups",
    name: "Badge Groups",
    summary:
      "Inline announcement chips that pair a short badge with supporting text.",
    usage:
      "Use badge groups when a compact callout needs both a category label and a sentence-length message.",
    exampleCount: 6,
  },
  {
    to: "/components/input",
    name: "Input",
    summary:
      "Single-line text fields with quiet focus, invalid, disabled, and icon states.",
    usage:
      "Pair inputs with Field for labels and helper copy. Focus and error states use border treatment instead of an outer outline.",
    exampleCount: 5,
  },
  {
    to: "/components/textarea",
    name: "Textarea",
    summary: "Multi-line text entry for notes, descriptions, and comments.",
    usage:
      "Use textarea for longer input while keeping helper text and validation close to the control.",
    exampleCount: 5,
  },
  {
    to: "/components/field",
    name: "Field and Label",
    summary:
      "Form structure for labels, descriptions, grouped controls, and validation.",
    usage:
      "Use Field as the smallest form layout unit and FieldGroup to stack related fields.",
    exampleCount: 5,
  },
  {
    to: "/components/checkbox-switch",
    name: "Checkbox and Switch",
    summary: "Binary controls for form choices, row selection, and settings.",
    usage:
      "Use Checkbox for explicit selections and Switch for immediately-applied preferences.",
    exampleCount: 6,
  },
  {
    to: "/components/select",
    name: "Select",
    summary: "Single-value selection with retained open-state focus styling.",
    usage:
      "Use Select for short option sets where custom styling and keyboard behavior matter.",
    exampleCount: 10,
  },
  {
    to: "/components/dropdown-menu",
    name: "Dropdown Menu",
    summary:
      "Contextual commands, item groups, shortcuts, checkable items, and destructive actions.",
    usage:
      "Use grouped menus for contextual actions. Place destructive commands after a separator.",
    exampleCount: 5,
  },
  {
    to: "/components/dialog",
    name: "Dialog",
    summary:
      "Focused confirmation and creation flows with accessible focus trapping.",
    usage:
      "Use dialogs for blocking choices that need a clear title, description, and footer actions.",
    exampleCount: 4,
  },
  {
    to: "/components/popover-tooltip",
    name: "Popover and Tooltip",
    summary:
      "Contextual surfaces for interactive content and concise assistance.",
    usage:
      "Use Popover for interactive content and Tooltip for short labels or hints.",
    exampleCount: 5,
  },
  {
    to: "/components/progress-indicators",
    name: "Progress Indicators",
    summary:
      "Linear, circular, and half-circle indicators for completion and resource usage.",
    usage:
      "Use progress indicators for determinate progress where the user benefits from knowing how much work or capacity remains.",
    exampleCount: 10,
  },
  {
    to: "/components/tabs",
    name: "Tabs",
    summary: "Compact switching between related content panels.",
    usage:
      "Keep labels short and use tabs only when panels are peers in the same context.",
    exampleCount: 4,
  },
  {
    to: "/components/card",
    name: "Card",
    summary:
      "Contained content blocks with headers, bodies, and action footers.",
    usage:
      "Use cards for repeated objects and bounded tools. Avoid wrapping whole pages in cards.",
    exampleCount: 5,
  },
  {
    to: "/components/table",
    name: "Table",
    summary: "Dense data rows with subdued headers and stable alignment.",
    usage:
      "Use compact status badges and right-align numeric or action columns.",
    exampleCount: 4,
  },
  {
    to: "/components/alert",
    name: "Alert",
    summary:
      "Inline feedback for success, warning, info, destructive, and neutral states.",
    usage: "Prefer one concise title and one sentence of supporting context.",
    exampleCount: 4,
  },
  {
    to: "/components/avatar",
    name: "Avatar",
    summary: "Identity display for users, teams, and grouped collaborators.",
    usage: "Use initials fallback when an image is absent or still loading.",
    exampleCount: 5,
  },
] satisfies ComponentPageLink[]

function ComponentsRouteIndexPage() {
  return <ComponentsIndexPage pages={componentPages} />
}
