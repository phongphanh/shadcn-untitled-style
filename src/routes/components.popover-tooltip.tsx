import { createFileRoute } from "@tanstack/react-router"
import {
  BellIcon,
  BoldIcon,
  ItalicIcon,
  MoreHorizontalIcon,
  UnderlineIcon,
} from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/popover-tooltip")({
  component: PopoverTooltipPage,
})

function PopoverTooltipPage() {
  return (
    <ComponentDocPage
      name="Popover and Tooltip"
      summary="Contextual surfaces for interactive content and concise assistance."
      usage="Use Popover for interactive content and Tooltip for short labels or hints."
      imports={["Popover", "Tooltip", "TooltipProvider"]}
    >
      <ComponentExample
        title="Popover"
        description="A small contextual panel with interactive content."
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <BellIcon />
              Notifications
            </Button>
          </PopoverTrigger>
          <PopoverContent className="grid gap-3">
            <div>
              <div className="font-medium text-sm">Activity</div>
              <p className="text-neutral-500 text-sm dark:text-neutral-400">
                Three components are ready for review.
              </p>
            </div>
            <Alert variant="success">
              <AlertTitle>Build healthy</AlertTitle>
              <AlertDescription>No regressions detected.</AlertDescription>
            </Alert>
          </PopoverContent>
        </Popover>
      </ComponentExample>
      <ComponentExample
        title="Tooltip"
        description="A concise label for icon-only controls."
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button aria-label="More options" size="icon" variant="ghost">
                <MoreHorizontalIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>More options</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </ComponentExample>
      <ComponentExample
        title="Popover with Form"
        description="Embed form controls inside a popover for inline editing flows."
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Edit name</Button>
          </PopoverTrigger>
          <PopoverContent className="grid gap-3">
            <Field>
              <FieldLabel htmlFor="popover-name">Display name</FieldLabel>
              <Input
                id="popover-name"
                defaultValue="Untitled project"
                placeholder="Project name"
              />
            </Field>
            <div className="flex justify-end gap-2">
              <Button size="sm" variant="outline">
                Cancel
              </Button>
              <Button size="sm">Save</Button>
            </div>
          </PopoverContent>
        </Popover>
      </ComponentExample>
      <ComponentExample
        title="Tooltip Sides"
        description="Tooltips can be positioned on any side of the trigger."
      >
        <TooltipProvider>
          <div className="flex flex-wrap items-center gap-4">
            {(["top", "right", "bottom", "left"] as const).map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger asChild>
                  <Button size="sm" variant="outline">
                    {side}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </ComponentExample>
      <ComponentExample
        title="Toolbar Tooltips"
        description="Multiple tooltips in a toolbar for labeling icon-only controls."
      >
        <TooltipProvider>
          <div className="flex items-center gap-1 rounded-lg border border-neutral-200 p-1 dark:border-neutral-800">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button aria-label="Bold" size="icon" variant="ghost">
                  <BoldIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Bold</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button aria-label="Italic" size="icon" variant="ghost">
                  <ItalicIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Italic</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button aria-label="Underline" size="icon" variant="ghost">
                  <UnderlineIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Underline</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </ComponentExample>
    </ComponentDocPage>
  )
}
