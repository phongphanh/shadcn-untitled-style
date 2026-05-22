import { createFileRoute } from "@tanstack/react-router"

import { ProgressBar, ProgressCircle } from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/progress-indicators")({
  component: ProgressIndicatorsPage,
})

function ProgressIndicatorsPage() {
  return (
    <ComponentDocPage
      name="Progress Indicators"
      summary="Linear, circular, and half-circle progress indicators for showing completion and resource usage."
      usage="Use progress indicators for determinate progress where the user benefits from knowing how much work or capacity remains."
      imports={["ProgressBar", "ProgressCircle"]}
    >
      <ComponentExample
        title="Default"
        description="A quiet linear progress indicator without visible text."
      >
        <div className="max-w-md">
          <ProgressBar
            label="Profile completion"
            showValue={false}
            value={40}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Text Right"
        description="Right-aligned text works well in dense forms and table-adjacent layouts."
      >
        <div className="max-w-md">
          <ProgressBar
            label="Workspace storage used"
            textPosition="right"
            value={40}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Text Bottom"
        description="Bottom text keeps the bar visually clean while preserving numeric context."
      >
        <div className="max-w-md">
          <ProgressBar
            label="Onboarding completion"
            textPosition="bottom"
            value={40}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Text Top Floating"
        description="Floating labels make the current value easy to compare against the bar position."
      >
        <div className="max-w-md">
          <ProgressBar
            label="Monthly plan usage"
            textPosition="top-floating"
            value={40}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Text Bottom Floating"
        description="Bottom floating labels give the same positional cue without taking space above the bar."
      >
        <div className="max-w-md">
          <ProgressBar
            label="Import progress"
            textPosition="bottom-floating"
            value={40}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Semantic Progress"
        description="Use subtle semantic tones when progress also communicates health or urgency."
      >
        <div className="grid max-w-md gap-4">
          <ProgressBar
            label="Healthy completion"
            textPosition="right"
            tone="success"
            value={72}
          />
          <ProgressBar
            label="Approaching limit"
            textPosition="right"
            tone="warning"
            value={88}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Circle Progress Bar"
        description="Circular progress is useful for compact dashboards and quota cards."
      >
        <div className="flex flex-wrap items-end gap-8">
          <ProgressCircle label="Tasks" size="sm" value={40} />
          <ProgressCircle label="Tasks" size="md" value={40} />
          <ProgressCircle label="Tasks" size="lg" value={40} />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Circle Progress Bar Label"
        description="Add a label and description when the metric needs context beyond the percentage."
      >
        <div className="flex flex-wrap gap-8">
          <ProgressCircle description="Active users" label="Users" value={40} />
          <ProgressCircle
            description="Storage used"
            label="Storage"
            value={68}
          />
          <ProgressCircle
            description="Tickets resolved"
            label="Support"
            value={82}
          />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Half Circle Progress Bar"
        description="Half-circle progress gives a compact gauge-like display for dashboard summaries."
      >
        <div className="flex flex-wrap gap-8">
          <ProgressCircle label="Usage" shape="half" value={40} />
          <ProgressCircle label="Usage" shape="half" value={68} />
          <ProgressCircle label="Usage" shape="half" value={82} />
        </div>
      </ComponentExample>

      <ComponentExample
        title="Half Circle Progress Bar Label"
        description="Half-circle labels work well for plan usage, health checks, and completion snapshots."
      >
        <div className="flex flex-wrap gap-8">
          <ProgressCircle
            description="Active users"
            label="Users"
            shape="half"
            value={40}
          />
          <ProgressCircle
            description="Profile complete"
            label="Profile"
            shape="half"
            value={56}
          />
          <ProgressCircle
            description="Seats assigned"
            label="Seats"
            shape="half"
            value={74}
          />
        </div>
      </ComponentExample>
    </ComponentDocPage>
  )
}
