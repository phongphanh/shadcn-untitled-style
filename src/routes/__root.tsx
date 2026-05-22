import { createRootRoute, Link, Outlet } from "@tanstack/react-router"

import { Badge, Button } from "@/components/untitled"

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-svh bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <header className="sticky top-0 z-40 border-neutral-200 border-b bg-white/88 backdrop-blur supports-[backdrop-filter]:bg-white/72 dark:border-neutral-800 dark:bg-neutral-950/88">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-sm tracking-[-0.01em]"
          >
            <span className="grid size-6 place-items-center rounded-md bg-neutral-950 text-white text-xs dark:bg-neutral-50 dark:text-neutral-950">
              U
            </span>
            Untitled components
          </Link>
          <nav className="flex items-center gap-2">
            <Badge className="hidden sm:inline-flex" variant="outline">
              Neutral system
            </Badge>
            <Button asChild size="sm" variant="ghost">
              <Link to="/components">Components</Link>
            </Button>
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
