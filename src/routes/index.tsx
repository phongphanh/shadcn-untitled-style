import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/untitled"

export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="grid min-h-[calc(100svh-8rem)] content-center gap-6">
        <div className="grid max-w-3xl gap-4">
          <Badge className="w-fit">Source-owned UI kit</Badge>
          <div className="grid gap-3">
            <h1 className="max-w-2xl font-semibold text-4xl tracking-[-0.035em] sm:text-5xl">
              Untitled-inspired components for dense product interfaces
            </h1>
            <p className="max-w-2xl text-base text-neutral-500 leading-7 dark:text-neutral-400">
              A neutral-first React component set built beside the existing
              shadcn layer, with local examples and docs for previewing every
              primitive.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/components">
                Browse components
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a
                href="https://www.untitledui.com/"
                rel="noreferrer"
                target="_blank"
              >
                Reference style
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "Separate namespace",
              "Untitled components live under their own import surface.",
            ],
            [
              "Neutral styling",
              "Compact spacing, quiet borders, and restrained state colors.",
            ],
            [
              "Route-based docs",
              "Preview pages are routed with TanStack Router.",
            ],
          ].map(([title, description]) => (
            <Card key={title}>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900">
                  <div className="h-full w-2/3 rounded-full bg-neutral-950 dark:bg-neutral-50" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
