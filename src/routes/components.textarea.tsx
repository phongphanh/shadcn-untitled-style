import { createFileRoute } from "@tanstack/react-router"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Textarea,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"
import { TextareaCharacterCountExample } from "./-textarea-character-count-example"

export const Route = createFileRoute("/components/textarea")({
  component: TextareaPage,
})

function TextareaPage() {
  return (
    <ComponentDocPage
      name="Textarea"
      summary="Multi-line text entry for notes, descriptions, and comments."
      usage="Use textarea for longer input while keeping helper text and validation close to the control."
      imports={["Textarea", "Field", "FieldLabel", "FieldDescription"]}
    >
      <ComponentExample
        title="Default"
        description="A compact multi-line field with vertical resize enabled."
      >
        <Field className="max-w-xl">
          <FieldLabel htmlFor="textarea-default">Release notes</FieldLabel>
          <Textarea
            id="textarea-default"
            defaultValue="Polish compact states before publishing."
          />
          <FieldDescription>Use for short operational notes.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Placeholder"
        description="Empty textarea with placeholder text to guide input."
      >
        <Field className="max-w-xl">
          <FieldLabel htmlFor="textarea-placeholder">Description</FieldLabel>
          <Textarea
            id="textarea-placeholder"
            placeholder="Describe the changes in this release..."
          />
          <FieldDescription>
            Provide context for reviewers and collaborators.
          </FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Invalid"
        description="Error treatment mirrors Input with no outer ring."
      >
        <Field className="max-w-xl" invalid>
          <FieldLabel htmlFor="textarea-invalid">Review note</FieldLabel>
          <Textarea id="textarea-invalid" aria-invalid defaultValue="" />
          <FieldError>Add a note before requesting review.</FieldError>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Disabled"
        description="Disabled textareas keep a muted border and do not react on hover."
      >
        <Field className="max-w-xl" disabled>
          <FieldLabel htmlFor="textarea-disabled">Internal note</FieldLabel>
          <Textarea
            id="textarea-disabled"
            disabled
            defaultValue="This note is locked after the review is approved."
          />
          <FieldDescription>
            Locked fields stay readable without looking interactive.
          </FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Character Count"
        description="Pair a max length with a quiet count for bounded notes."
      >
        <TextareaCharacterCountExample />
      </ComponentExample>
    </ComponentDocPage>
  )
}
