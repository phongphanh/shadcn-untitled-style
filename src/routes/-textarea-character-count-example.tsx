import { useId, useState } from "react"

import {
  Field,
  FieldDescription,
  FieldLabel,
  Textarea,
} from "@/components/untitled"

const initialValue = "Ask reviewers to focus on keyboard and hover states."
const maxLength = 160

function TextareaCharacterCountExample() {
  const id = useId()
  const [value, setValue] = useState(initialValue)

  return (
    <Field className="max-w-xl">
      <FieldLabel htmlFor={id}>Reviewer guidance</FieldLabel>
      <Textarea
        id={id}
        value={value}
        maxLength={maxLength}
        onChange={(event) => setValue(event.target.value)}
      />
      <div className="flex items-center justify-between gap-3">
        <FieldDescription>Keep the guidance concise.</FieldDescription>
        <span className="text-neutral-500 text-xs dark:text-neutral-400">
          {value.length} / {maxLength}
        </span>
      </div>
    </Field>
  )
}

export { TextareaCharacterCountExample }
