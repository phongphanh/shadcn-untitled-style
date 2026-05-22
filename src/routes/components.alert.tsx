import { createFileRoute } from "@tanstack/react-router"

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/alert")({
  component: AlertPage,
})

function AlertPage() {
  return (
    <ComponentDocPage
      name="Alert"
      summary="Inline feedback for success, warning, info, destructive, and neutral states."
      usage="Prefer one concise title and one sentence of supporting context."
      imports={["Alert", "AlertTitle", "AlertDescription"]}
    >
      <ComponentExample
        title="Variants"
        description="Use semantic variants for operational feedback."
      >
        <div className="grid gap-3">
          {[
            ["neutral", "Queued", "Changes are waiting for review."],
            ["info", "Heads up", "A new version is available."],
            ["success", "Published", "The component set is available."],
            ["warning", "Needs review", "One example still needs QA."],
            ["destructive", "Blocked", "Resolve build errors before release."],
          ].map(([variant, title, description]) => (
            <Alert key={variant} variant={variant as never}>
              <AlertTitle>{title}</AlertTitle>
              <AlertDescription>{description}</AlertDescription>
            </Alert>
          ))}
        </div>
      </ComponentExample>
      <ComponentExample
        title="Title Only"
        description="Use a single title when the message is self-explanatory."
      >
        <div className="grid gap-3">
          <Alert>
            <AlertTitle>All checks passed.</AlertTitle>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Rate limit approaching — 80% of quota used.</AlertTitle>
          </Alert>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Description Only"
        description="Omit the title for inline contextual hints."
      >
        <div className="grid gap-3">
          <Alert variant="info">
            <AlertDescription>
              Components are automatically published when merged to main.
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertDescription>
              Your workspace has been upgraded to the Pro plan.
            </AlertDescription>
          </Alert>
        </div>
      </ComponentExample>
      <ComponentExample
        title="With Action"
        description="Embed an action button inside the alert for immediate response."
      >
        <div className="grid gap-3">
          <Alert variant="warning">
            <div className="flex items-start justify-between gap-4">
              <div className="grid gap-1">
                <AlertTitle>API key expiring soon</AlertTitle>
                <AlertDescription>
                  Your production key expires in 3 days. Rotate it to avoid
                  downtime.
                </AlertDescription>
              </div>
              <Button size="sm" variant="outline">
                Rotate key
              </Button>
            </div>
          </Alert>
          <Alert variant="destructive">
            <div className="flex items-start justify-between gap-4">
              <div className="grid gap-1">
                <AlertTitle>Payment failed</AlertTitle>
                <AlertDescription>
                  Update your billing information to continue service.
                </AlertDescription>
              </div>
              <Button size="sm" variant="destructive">
                Update billing
              </Button>
            </div>
          </Alert>
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
