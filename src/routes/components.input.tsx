import { createFileRoute } from "@tanstack/react-router"
import { EyeIcon, LinkIcon, MailIcon, SearchIcon } from "lucide-react"

import {
  Button,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/input")({
  component: InputPage,
})

function InputPage() {
  return (
    <ComponentDocPage
      name="Input"
      summary="Single-line text fields with quiet focus, invalid, disabled, and icon states."
      usage="Pair inputs with Field for labels and helper copy. Focus and error states use border treatment instead of an outer outline."
      imports={["Input", "Field", "FieldLabel", "FieldDescription"]}
    >
      <ComponentExample
        title="Default and Placeholder"
        description="Use neutral borders and subtle placeholder text for dense forms."
      >
        <Field className="max-w-sm">
          <FieldLabel htmlFor="input-default">Workspace name</FieldLabel>
          <Input id="input-default" placeholder="Acme workspace" />
          <FieldDescription>No outer focus ring.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Leading Icon"
        description="Use icons for search, identity, or context hints."
      >
        <div className="grid max-w-sm gap-3">
          <div className="relative">
            <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-3 size-4 text-neutral-500" />
            <Input className="pl-9" placeholder="Search components..." />
          </div>
          <div className="relative">
            <MailIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-3 size-4 text-neutral-500" />
            <Input className="pl-9" defaultValue="team@example.com" />
          </div>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Invalid and Disabled"
        description="Invalid inputs use red borders without an outer ring."
      >
        <div className="grid max-w-sm gap-4">
          <Field invalid>
            <FieldLabel htmlFor="input-invalid">Email address</FieldLabel>
            <Input id="input-invalid" aria-invalid defaultValue="team@" />
            <FieldDescription className="text-red-600 dark:text-red-400">
              Enter a complete email address.
            </FieldDescription>
          </Field>
          <Input disabled defaultValue="Disabled input" />
        </div>
      </ComponentExample>
      <ComponentExample
        title="Input Types"
        description="Common HTML input types with consistent styling."
      >
        <div className="grid max-w-sm gap-4">
          <Field>
            <FieldLabel htmlFor="input-email">Email</FieldLabel>
            <Input
              id="input-email"
              placeholder="you@example.com"
              type="email"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="input-password">Password</FieldLabel>
            <Input
              id="input-password"
              placeholder="Enter password"
              type="password"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="input-number">Quantity</FieldLabel>
            <Input id="input-number" defaultValue="10" min="0" type="number" />
          </Field>
          <Field>
            <FieldLabel htmlFor="input-url">Website</FieldLabel>
            <Input
              id="input-url"
              placeholder="https://example.com"
              type="url"
            />
          </Field>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Trailing Icon"
        description="Trailing icons work for actions like toggling password visibility or links."
      >
        <div className="grid max-w-sm gap-3">
          <div className="relative">
            <Input className="pr-9" defaultValue="••••••••" type="password" />
            <Button
              aria-label="Show password"
              className="-translate-y-1/2 absolute top-1/2 right-1"
              size="icon"
              variant="ghost"
            >
              <EyeIcon className="size-4" />
            </Button>
          </div>
          <div className="relative">
            <Input className="pr-9" defaultValue="https://acme.com/docs" />
            <LinkIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 right-3 size-4 text-neutral-500" />
          </div>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
