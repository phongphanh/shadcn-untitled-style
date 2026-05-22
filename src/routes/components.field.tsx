import { createFileRoute } from "@tanstack/react-router"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/field")({
  component: FieldPage,
})

function FieldPage() {
  return (
    <ComponentDocPage
      name="Field and Label"
      summary="Form structure for labels, descriptions, grouped controls, and validation."
      usage="Use Field as the smallest form layout unit and FieldGroup to stack related fields."
      imports={[
        "Field",
        "FieldGroup",
        "FieldLabel",
        "FieldDescription",
        "FieldError",
        "Input",
      ]}
    >
      <ComponentExample
        title="Single Field"
        description="A complete field with label, description, and input control."
      >
        <Field className="max-w-xl">
          <FieldLabel htmlFor="field-display-name">Display name</FieldLabel>
          <FieldDescription>
            This is the name shown to other team members.
          </FieldDescription>
          <Input id="field-display-name" defaultValue="Alice Chen" />
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Field Group"
        description="Group related controls with consistent spacing."
      >
        <FieldGroup className="max-w-xl">
          <Field>
            <FieldLabel htmlFor="field-title">Project title</FieldLabel>
            <Input id="field-title" defaultValue="Untitled preview" />
            <FieldDescription>
              Helper text sits close to the control.
            </FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="field-owner">Owner</FieldLabel>
            <Input id="field-owner" defaultValue="Design systems" />
          </Field>
        </FieldGroup>
      </ComponentExample>
      <ComponentExample
        title="Invalid Field"
        description="Use `invalid` on the wrapper and `aria-invalid` on the control."
      >
        <Field className="max-w-xl" invalid>
          <FieldLabel htmlFor="field-slug">Slug</FieldLabel>
          <Input id="field-slug" aria-invalid defaultValue="preview!" />
          <FieldError>Use lowercase letters, numbers, and hyphens.</FieldError>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Error with Description"
        description="Show both description and error when validation fails on a described field."
      >
        <Field className="max-w-xl" invalid>
          <FieldLabel htmlFor="field-api-key">API key</FieldLabel>
          <FieldDescription>
            Your key is used to authenticate API requests.
          </FieldDescription>
          <Input id="field-api-key" aria-invalid defaultValue="sk_test_" />
          <FieldError>API key must be at least 20 characters.</FieldError>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Disabled Field"
        description="Use `disabled` on Field to mute the label and helper text together."
      >
        <Field className="max-w-xl" disabled>
          <FieldLabel htmlFor="field-disabled">Workspace ID</FieldLabel>
          <Input id="field-disabled" disabled defaultValue="ws_prod_29x" />
          <FieldDescription>
            This value is generated and cannot be edited.
          </FieldDescription>
        </Field>
      </ComponentExample>
    </ComponentDocPage>
  )
}
