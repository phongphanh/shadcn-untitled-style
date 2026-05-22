import { createFileRoute } from "@tanstack/react-router"
import {
  BriefcaseBusinessIcon,
  CheckIcon,
  SearchIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  XIcon,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"

import {
  Avatar,
  AvatarFallback,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/select")({
  component: SelectPage,
})

function SelectPage() {
  return (
    <ComponentDocPage
      name="Select"
      summary="Single-value selection with retained open-state focus styling."
      usage="Use Select for short option sets where custom styling and keyboard behavior matter."
      imports={[
        "Select",
        "SelectTrigger",
        "SelectValue",
        "SelectContent",
        "SelectItem",
        "SelectGroup",
        "SelectLabel",
      ]}
    >
      <ComponentExample
        title="Default"
        description="A labeled select with placeholder and hint text mirrors the common form pattern."
      >
        <Field className="max-w-sm">
          <FieldLabel>Team member</FieldLabel>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="olivia">Olivia Rhye</SelectItem>
              <SelectItem value="phoenix">Phoenix Baker</SelectItem>
              <SelectItem value="lana">Lana Steiner</SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>This is a hint text to help user.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Disabled"
        description="Disabled selects use the same muted treatment as text fields and do not open."
      >
        <Field className="max-w-sm" disabled>
          <FieldLabel>Team member</FieldLabel>
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="olivia">Olivia Rhye</SelectItem>
              <SelectItem value="phoenix">Phoenix Baker</SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>This is a hint text to help user.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Sizes"
        description="Small, medium, and large triggers cover compact forms and roomier settings pages."
      >
        <div className="grid max-w-sm gap-4">
          {(["sm", "md", "lg"] as const).map((size) => (
            <Field key={size}>
              <FieldLabel>Team member</FieldLabel>
              <Select>
                <SelectTrigger size={size}>
                  <SelectValue placeholder={`Select team member (${size})`} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={`${size}-olivia`}>Olivia Rhye</SelectItem>
                  <SelectItem value={`${size}-phoenix`}>
                    Phoenix Baker
                  </SelectItem>
                </SelectContent>
              </Select>
              <FieldDescription>
                This is a hint text to help user.
              </FieldDescription>
            </Field>
          ))}
        </div>
      </ComponentExample>
      <ComponentExample
        title="Icon Leading"
        description="Use a leading icon when every option belongs to the same object type."
      >
        <Field className="max-w-sm">
          <FieldLabel>Team member</FieldLabel>
          <Select>
            <SelectTrigger leading={<UserRoundIcon />}>
              <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem leading={<UserRoundIcon />} value="olivia">
                Olivia Rhye
              </SelectItem>
              <SelectItem leading={<UserRoundIcon />} value="phoenix">
                Phoenix Baker
              </SelectItem>
              <SelectItem leading={<UserRoundIcon />} value="lana">
                Lana Steiner
              </SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>This is a hint text to help user.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Avatar Leading"
        description="Avatar-leading options make people and teams easier to scan."
      >
        <Field className="max-w-sm">
          <FieldLabel>Team member</FieldLabel>
          <Select>
            <SelectTrigger leadingAvatar={<MiniAvatar initials="OR" />}>
              <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                avatar={<MiniAvatar initials="OR" />}
                supportingText="olivia@example.com"
                value="olivia"
              >
                Olivia Rhye
              </SelectItem>
              <SelectItem
                avatar={<MiniAvatar initials="PB" />}
                supportingText="phoenix@example.com"
                value="phoenix"
              >
                Phoenix Baker
              </SelectItem>
              <SelectItem
                avatar={<MiniAvatar initials="LS" />}
                supportingText="lana@example.com"
                value="lana"
              >
                Lana Steiner
              </SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>This is a hint text to help user.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Dot Leading"
        description="Dot-leading selects are useful for status, environments, and availability."
      >
        <Field className="max-w-sm">
          <FieldLabel>Environment</FieldLabel>
          <Select defaultValue="production">
            <SelectTrigger leadingDot="bg-emerald-500">
              <SelectValue placeholder="Choose environment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem dotClassName="bg-neutral-400" value="development">
                Development
              </SelectItem>
              <SelectItem dotClassName="bg-amber-500" value="staging">
                Staging
              </SelectItem>
              <SelectItem dotClassName="bg-emerald-500" value="production">
                Production
              </SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>This is a hint text to help user.</FieldDescription>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Search"
        description="For search-first selection flows, pair the select surface with the same field styling and leading icon."
      >
        <SearchSelectExample />
      </ComponentExample>
      <ComponentExample
        title="Tags"
        description="Selected values can be summarized as compact tags above a search-style field."
      >
        <TagSelectExample />
      </ComponentExample>
      <ComponentExample
        title="Invalid"
        description="Use Field invalid with aria-invalid on the trigger for error styling."
      >
        <Field className="max-w-sm" invalid>
          <FieldLabel>Deployment region</FieldLabel>
          <Select defaultValue="unknown">
            <SelectTrigger aria-invalid leading={<ShieldCheckIcon />}>
              <SelectValue placeholder="Choose region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us-east">US East</SelectItem>
              <SelectItem value="eu-west">EU West</SelectItem>
              <SelectItem value="unknown">Unknown region</SelectItem>
            </SelectContent>
          </Select>
          <FieldError>Select a supported deployment region.</FieldError>
        </Field>
      </ComponentExample>
      <ComponentExample
        title="Grouped Items"
        description="Use SelectGroup and SelectLabel to organize items into categories."
      >
        <div className="max-w-sm">
          <Select>
            <SelectTrigger leading={<BriefcaseBusinessIcon />}>
              <SelectValue placeholder="Choose a framework" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Frontend</SelectLabel>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="vue">Vue</SelectItem>
                <SelectItem value="angular">Angular</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Backend</SelectLabel>
                <SelectItem value="node">Node.js</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="go">Go</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}

const peopleOptions = [
  {
    id: "olivia",
    name: "Olivia Rhye",
    supportingText: "olivia@example.com",
    initials: "OR",
  },
  {
    id: "phoenix",
    name: "Phoenix Baker",
    supportingText: "phoenix@example.com",
    initials: "PB",
  },
  {
    id: "lana",
    name: "Lana Steiner",
    supportingText: "lana@example.com",
    initials: "LS",
  },
  {
    id: "demi",
    name: "Demi Wilkinson",
    supportingText: "demi@example.com",
    initials: "DW",
  },
  {
    id: "candice",
    name: "Candice Wu",
    supportingText: "candice@example.com",
    initials: "CW",
  },
  {
    id: "natali",
    name: "Natali Craig",
    supportingText: "natali@example.com",
    initials: "NC",
  },
  {
    id: "abraham",
    name: "Abraham Baker",
    supportingText: "abraham@example.com",
    initials: "AB",
  },
  {
    id: "adem",
    name: "Adem Lane",
    supportingText: "adem@example.com",
    initials: "AL",
  },
  {
    id: "jackson",
    name: "Jackson Reed",
    supportingText: "jackson@example.com",
    initials: "JR",
  },
  {
    id: "jessie",
    name: "Jessie Meyton",
    supportingText: "jessie@example.com",
    initials: "JM",
  },
  {
    id: "sophia",
    name: "Sophia Chen",
    supportingText: "sophia@example.com",
    initials: "SC",
  },
  {
    id: "marcus",
    name: "Marcus Rivera",
    supportingText: "marcus@example.com",
    initials: "MR",
  },
  {
    id: "isabel",
    name: "Isabel Park",
    supportingText: "isabel@example.com",
    initials: "IP",
  },
  {
    id: "ethan",
    name: "Ethan Brooks",
    supportingText: "ethan@example.com",
    initials: "EB",
  },
  {
    id: "maya",
    name: "Maya Patel",
    supportingText: "maya@example.com",
    initials: "MP",
  },
  {
    id: "noah",
    name: "Noah Kim",
    supportingText: "noah@example.com",
    initials: "NK",
  },
]

const teamOptions = [
  { id: "design", label: "Design" },
  { id: "product", label: "Product" },
  { id: "engineering", label: "Engineering" },
  { id: "growth", label: "Growth" },
  { id: "support", label: "Support" },
]

function SearchSelectExample() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const selectedOption = peopleOptions.find(
    (option) => option.id === selectedId
  )

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery || query === selectedOption?.name) {
      return peopleOptions
    }

    return peopleOptions.filter((option) =>
      `${option.name} ${option.supportingText}`
        .toLowerCase()
        .includes(normalizedQuery)
    )
  }, [query, selectedOption])

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current?.contains(event.target as Node)) {
        return
      }

      setOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)

    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  useEffect(() => {
    if (!(open && selectedId)) {
      return
    }

    const animationFrame = requestAnimationFrame(() => {
      const selectedElement = resultsRef.current?.querySelector<HTMLElement>(
        `[data-option-id="${selectedId}"]`
      )

      selectedElement?.scrollIntoView({ block: "nearest" })
    })

    return () => cancelAnimationFrame(animationFrame)
  }, [open, selectedId])

  return (
    <Field className="max-w-sm">
      <FieldLabel>Search</FieldLabel>
      <div className="relative" ref={containerRef}>
        <div className="relative">
          <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-3 size-4 text-neutral-500" />
          <Input
            aria-autocomplete="list"
            aria-controls="select-search-results"
            aria-expanded={open}
            aria-label="Search team members"
            className="pr-14 pl-9"
            onClick={() => setOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setOpen(false)
              }
            }}
            onPointerDown={() => setOpen(true)}
            placeholder="Search"
            role="combobox"
            value={query}
          />
          <kbd className="-translate-y-1/2 pointer-events-none absolute top-1/2 right-2 inline-flex h-5 items-center rounded border border-neutral-200 bg-neutral-50 px-1.5 font-medium text-[11px] text-neutral-500 shadow-xs dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
            ⌘K
          </kbd>
        </div>
        {open ? (
          <div
            className="absolute top-full left-0 z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-lg border border-neutral-200 bg-white p-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-950"
            id="select-search-results"
            ref={resultsRef}
            role="listbox"
          >
            <SearchOptions
              emptyText="No team members found."
              onSelect={(id) => {
                const option = peopleOptions.find((item) => item.id === id)

                if (!option) {
                  return
                }

                setSelectedId(option.id)
                setQuery(option.name)
                setOpen(false)
              }}
              options={filteredOptions}
              selectedIds={selectedId ? [selectedId] : []}
            />
          </div>
        ) : null}
      </div>
      <FieldDescription>
        {selectedOption
          ? `Selected ${selectedOption.name}.`
          : "This is a hint text to help user."}
      </FieldDescription>
    </Field>
  )
}

function TagSelectExample() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedIds, setSelectedIds] = useState(() => ["design", "product"])
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return teamOptions
    }

    return teamOptions.filter((option) =>
      option.label.toLowerCase().includes(normalizedQuery)
    )
  }, [query])

  const selectedOptions = teamOptions.filter((option) =>
    selectedIds.includes(option.id)
  )

  function toggleTag(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((currentId) => currentId !== id)
        : [...current, id]
    )
  }

  function selectTag(id: string) {
    toggleTag(id)
    setQuery("")
    setOpen(true)
  }

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current?.contains(event.target as Node)) {
        return
      }

      setOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)

    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  return (
    <Field className="max-w-sm">
      <FieldLabel>Search</FieldLabel>
      <div className="relative" ref={containerRef}>
        <div className="grid min-h-9 gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 shadow-xs transition-colors focus-within:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950 dark:focus-within:border-neutral-600">
          <div className="flex min-h-5 flex-wrap gap-1.5">
            {selectedOptions.map((option) => (
              <span
                className="inline-flex h-5 items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-2 text-neutral-700 text-xs font-medium dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                data-slot="untitled-select-tag"
                key={option.id}
              >
                {option.label}
                <button
                  aria-label={`Remove ${option.label}`}
                  className="-mr-0.5 rounded-full text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-50"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleTag(option.id)
                  }}
                  type="button"
                >
                  <XIcon className="size-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="relative">
            <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-0 size-4 text-neutral-500" />
            <input
              aria-autocomplete="list"
              aria-controls="select-tag-results"
              aria-expanded={open}
              aria-label="Search teams"
              className="h-5 w-full bg-transparent pr-1 pl-6 text-sm outline-none placeholder:text-neutral-500"
              onClick={() => setOpen(true)}
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setOpen(false)
                }
              }}
              onPointerDown={() => setOpen(true)}
              placeholder="Search teams"
              role="combobox"
              value={query}
            />
          </div>
        </div>
        {open ? (
          <div
            aria-multiselectable="true"
            className="absolute top-full left-0 z-50 mt-1 w-full rounded-lg border border-neutral-200 bg-white p-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-950"
            id="select-tag-results"
            role="listbox"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const selected = selectedIds.includes(option.id)

                return (
                  <button
                    aria-selected={selected}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-neutral-100 aria-selected:bg-neutral-100 dark:hover:bg-neutral-900 dark:aria-selected:bg-neutral-900"
                    key={option.id}
                    onClick={() => selectTag(option.id)}
                    role="option"
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-4 shrink-0 items-center justify-center rounded border border-neutral-300 bg-white text-white data-[selected=true]:border-neutral-950 data-[selected=true]:bg-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:data-[selected=true]:border-neutral-50 dark:data-[selected=true]:bg-neutral-50 dark:data-[selected=true]:text-neutral-950"
                      data-selected={selected}
                    >
                      {selected ? <CheckIcon className="size-3" /> : null}
                    </span>
                    <span className="truncate">{option.label}</span>
                  </button>
                )
              })
            ) : (
              <div className="px-2 py-2 text-neutral-500 text-sm dark:text-neutral-400">
                No teams found.
              </div>
            )}
          </div>
        ) : null}
      </div>
      <FieldDescription>
        {selectedOptions.length} selected. This is a hint text to help user.
      </FieldDescription>
    </Field>
  )
}

function SearchOptions({
  emptyText,
  onSelect,
  options,
  selectedIds,
}: {
  emptyText: string
  onSelect: (id: string) => void
  options: typeof peopleOptions
  selectedIds: string[]
}) {
  if (options.length === 0) {
    return (
      <div className="px-2 py-2 text-neutral-500 text-sm dark:text-neutral-400">
        {emptyText}
      </div>
    )
  }

  return (
    <>
      {options.map((option) => {
        const selected = selectedIds.includes(option.id)

        return (
          <button
            aria-selected={selected}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-neutral-100 aria-selected:bg-neutral-100 dark:hover:bg-neutral-900 dark:aria-selected:bg-neutral-900"
            data-option-id={option.id}
            key={option.id}
            onClick={() => onSelect(option.id)}
            role="option"
            type="button"
          >
            <MiniAvatar initials={option.initials} />
            <span className="grid min-w-0 flex-1 gap-0.5">
              <span className="truncate font-medium text-neutral-950 dark:text-neutral-50">
                {option.name}
              </span>
              <span className="truncate text-neutral-500 text-xs dark:text-neutral-400">
                {option.supportingText}
              </span>
            </span>
            {selected ? (
              <CheckIcon className="size-4 text-neutral-950 dark:text-neutral-50" />
            ) : null}
          </button>
        )
      })}
    </>
  )
}

function MiniAvatar({ initials }: { initials: string }) {
  return (
    <Avatar size="sm">
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}
