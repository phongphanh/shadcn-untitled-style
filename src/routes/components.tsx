import { createFileRoute, Link, Outlet } from "@tanstack/react-router"
import { MenuIcon } from "lucide-react"
import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/untitled"

export const Route = createFileRoute("/components")({
  component: ComponentsLayout,
})

const componentNav = [
  { to: "/components/alert", label: "Alert" },
  { to: "/components/avatar", label: "Avatar" },
  { to: "/components/badge", label: "Badge" },
  { to: "/components/badge-groups", label: "Badge Groups" },
  { to: "/components/button", label: "Button" },
  { to: "/components/button-groups", label: "Button Groups" },
  { to: "/components/card", label: "Card" },
  { to: "/components/checkbox-switch", label: "Checkbox and Switch" },
  { to: "/components/dialog", label: "Dialog" },
  { to: "/components/dropdown-menu", label: "Dropdown Menu" },
  { to: "/components/field", label: "Field and Label" },
  { to: "/components/input", label: "Input" },
  { to: "/components/popover-tooltip", label: "Popover and Tooltip" },
  { to: "/components/progress-indicators", label: "Progress Indicators" },
  { to: "/components/select", label: "Select" },
  { to: "/components/table", label: "Table" },
  { to: "/components/tabs", label: "Tabs" },
  { to: "/components/textarea", label: "Textarea" },
] as const

function NavItems({ onClick }: { onClick?: () => void }) {
  return (
    <ul className="grid gap-0.5">
      {componentNav.map((item) => (
        <li key={item.to}>
          <Link
            to={item.to}
            onClick={onClick}
            activeOptions={{ exact: true }}
            className="block rounded-md px-2.5 py-1.5 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50"
            activeProps={{
              className:
                "bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50",
            }}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="md:hidden" size="sm" variant="outline">
          <MenuIcon />
          Components
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 sm:max-w-64">
        <SheetHeader>
          <SheetTitle>Components</SheetTitle>
        </SheetHeader>
        <nav className="overflow-y-auto px-4 pb-4">
          <NavItems onClick={() => setOpen(false)} />
        </nav>
      </SheetContent>
    </Sheet>
  )
}

function ComponentsLayout() {
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <aside className="hidden w-52 shrink-0 md:block">
        <nav className="sticky top-20">
          <h3 className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Components
          </h3>
          <NavItems />
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-4 md:hidden">
          <MobileNav />
        </div>
        <Outlet />
      </div>
    </div>
  )
}
