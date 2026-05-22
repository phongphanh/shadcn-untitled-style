import { createFileRoute } from "@tanstack/react-router"
import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  TrendingUpIcon,
} from "lucide-react"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/card")({
  component: CardPage,
})

function CardPage() {
  return (
    <ComponentDocPage
      name="Card"
      summary="Contained content blocks with headers, bodies, and action footers."
      usage="Use cards for repeated objects and bounded tools. Avoid wrapping whole pages in cards."
      imports={["Card", "CardHeader", "CardContent", "CardFooter"]}
    >
      <ComponentExample
        title="Action Card"
        description="A bordered surface for a bounded workflow."
      >
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Component review</CardTitle>
            <CardDescription>All critical controls are ready.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm">Current status</span>
              <Badge variant="success">
                <CheckCircle2Icon />
                Synced
              </Badge>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Approve</Button>
          </CardFooter>
        </Card>
      </ComponentExample>
      <ComponentExample
        title="Simple Card"
        description="A card with header and content only, no footer actions."
      >
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Team workspace</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Manage your team members, roles, and workspace settings from a
              single place.
            </p>
          </CardContent>
        </Card>
      </ComponentExample>
      <ComponentExample
        title="Stats Card"
        description="Numeric KPI display for dashboard-style layouts."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total users", value: "12,482", change: "+14%" },
            { label: "Active projects", value: "284", change: "+7%" },
            { label: "Uptime", value: "99.98%", change: "+0.02%" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <CardDescription>{stat.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-2xl tracking-tight">
                    {stat.value}
                  </span>
                  <span className="flex items-center gap-0.5 text-green-600 text-xs dark:text-green-400">
                    <TrendingUpIcon className="size-3" />
                    {stat.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ComponentExample>
      <ComponentExample
        title="Content Only"
        description="A card without a header, useful for simple content blocks."
      >
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="grid gap-2">
              <p className="text-sm">
                Your trial ends in <strong>7 days</strong>. Upgrade to keep
                access to all features.
              </p>
              <Button className="w-fit" size="sm">
                Upgrade now
                <ArrowUpRightIcon />
              </Button>
            </div>
          </CardContent>
        </Card>
      </ComponentExample>
      <ComponentExample
        title="Card with Description"
        description="Use CardDescription in the header for additional context below the title."
      >
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Deployment settings</CardTitle>
            <CardDescription>
              Configure your build pipeline, environment variables, and deploy
              targets.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">
                  Environment
                </span>
                <Badge variant="outline">Production</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 dark:text-neutral-400">
                  Region
                </span>
                <Badge variant="outline">US East</Badge>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Reset</Button>
            <Button>Save changes</Button>
          </CardFooter>
        </Card>
      </ComponentExample>
    </ComponentDocPage>
  )
}
