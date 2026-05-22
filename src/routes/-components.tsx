import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/untitled"

type ComponentPageLink = {
  to: string
  name: string
  summary: string
  usage: string
  exampleCount: number
}

function ComponentsIndexPage({ pages }: { pages: ComponentPageLink[] }) {
  return (
    <main className="grid w-full gap-8">
      <header className="grid gap-4 border-neutral-200 border-b pb-6 dark:border-neutral-800">
        <Badge className="w-fit">Component preview</Badge>
        <div className="grid gap-2">
          <h1 className="font-semibold text-3xl tracking-[-0.03em]">
            Untitled component docs
          </h1>
          <p className="max-w-2xl text-neutral-500 text-sm leading-6 dark:text-neutral-400">
            Each component has its own route file with examples for variants,
            states, and common usage patterns.
          </p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pages.map((item) => (
          <Card key={item.to}>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="grid gap-1">
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription>{item.summary}</CardDescription>
                </div>
                <Badge variant="outline">{item.exampleCount} examples</Badge>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <p className="line-clamp-2 text-neutral-600 text-sm dark:text-neutral-300">
                {item.usage}
              </p>
              <Button asChild className="w-fit" size="sm" variant="outline">
                <Link to={item.to}>
                  View {item.name}
                  <ArrowRightIcon />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}

function ComponentDocPage({
  children,
  imports,
  name,
  summary,
  usage,
}: {
  children: ReactNode
  imports: string[]
  name: string
  summary: string
  usage: string
}) {
  return (
    <main className="grid w-full gap-6">
      <header className="grid gap-4 border-neutral-200 border-b pb-6 dark:border-neutral-800">
        <div className="grid gap-3">
          <Badge className="w-fit" variant="outline">
            import from @/components/untitled
          </Badge>
          <div className="grid gap-2">
            <h1 className="font-semibold text-3xl tracking-[-0.03em]">
              {name}
            </h1>
            <p className="max-w-3xl text-neutral-500 text-sm leading-6 dark:text-neutral-400">
              {summary}
            </p>
            <p className="max-w-3xl text-neutral-700 text-sm dark:text-neutral-300">
              {usage}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {imports.map((item) => (
              <Badge key={item} variant="outline">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </header>

      <div className="grid gap-4">{children}</div>
    </main>
  )
}

function ComponentExample({
  children,
  description,
  title,
}: {
  children: ReactNode
  description: string
  title: string
}) {
  return (
    <section className="overflow-visible rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="grid gap-1 border-neutral-200 border-b p-4 dark:border-neutral-800">
        <h2 className="font-medium text-base">{title}</h2>
        <p className="text-neutral-500 text-sm leading-6 dark:text-neutral-400">
          {description}
        </p>
      </div>
      <div className="p-4">{children}</div>
    </section>
  )
}

export type { ComponentPageLink }
export { ComponentDocPage, ComponentExample, ComponentsIndexPage }
