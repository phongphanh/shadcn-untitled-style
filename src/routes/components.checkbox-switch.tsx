import { createFileRoute } from "@tanstack/react-router"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Switch,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/checkbox-switch")({
  component: CheckboxSwitchPage,
})

function CheckboxSwitchPage() {
  return (
    <ComponentDocPage
      name="Checkbox and Switch"
      summary="Binary controls for form choices, row selection, and settings."
      usage="Use Checkbox for explicit selections and Switch for immediately-applied preferences."
      imports={["Checkbox", "Switch"]}
    >
      <ComponentExample
        title="Checkbox"
        description="Best for opt-in choices and multi-select patterns."
      >
        <div className="grid gap-3">
          <label
            className="flex items-center gap-2 text-sm"
            htmlFor="checkbox-one"
          >
            <Checkbox id="checkbox-one" defaultChecked />
            Enable component telemetry
          </label>
          <label
            className="flex items-center gap-2 text-sm"
            htmlFor="checkbox-two"
          >
            <Checkbox id="checkbox-two" />
            Include experimental variants
          </label>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Disabled Checkbox"
        description="Disabled options remain visible but are removed from interaction."
      >
        <div className="grid gap-3">
          <label
            className="flex items-center gap-2 text-neutral-500 text-sm"
            htmlFor="checkbox-disabled"
          >
            <Checkbox id="checkbox-disabled" disabled />
            Require enterprise approval
          </label>
          <label
            className="flex items-center gap-2 text-neutral-500 text-sm"
            htmlFor="checkbox-disabled-checked"
          >
            <Checkbox id="checkbox-disabled-checked" defaultChecked disabled />
            Included in current plan
          </label>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Switch"
        description="Best for settings that take effect immediately."
      >
        <div className="grid max-w-md gap-3">
          <label
            className="flex items-center justify-between gap-3 text-sm"
            htmlFor="switch-one"
          >
            <span>Auto-save drafts</span>
            <Switch id="switch-one" defaultChecked />
          </label>
          <label
            className="flex items-center justify-between gap-3 text-sm"
            htmlFor="switch-two"
          >
            <span>Notify reviewers</span>
            <Switch id="switch-two" />
          </label>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Disabled Switch"
        description="Disabled switches show a muted state for both on and off positions."
      >
        <div className="grid max-w-md gap-3">
          <label
            className="flex items-center justify-between gap-3 text-neutral-500 text-sm"
            htmlFor="switch-disabled-off"
          >
            <span>Single sign-on (SSO)</span>
            <Switch id="switch-disabled-off" disabled />
          </label>
          <label
            className="flex items-center justify-between gap-3 text-neutral-500 text-sm"
            htmlFor="switch-disabled-on"
          >
            <span>Two-factor authentication</span>
            <Switch id="switch-disabled-on" defaultChecked disabled />
          </label>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Switch with Description"
        description="Add helper text below the label for additional context."
      >
        <div className="grid max-w-md gap-4">
          <label
            className="flex items-start justify-between gap-3"
            htmlFor="switch-desc-one"
          >
            <div className="grid gap-0.5">
              <span className="text-sm font-medium">Email notifications</span>
              <span className="text-neutral-500 text-xs dark:text-neutral-400">
                Receive email updates when team members publish changes.
              </span>
            </div>
            <Switch id="switch-desc-one" defaultChecked />
          </label>
          <label
            className="flex items-start justify-between gap-3"
            htmlFor="switch-desc-two"
          >
            <div className="grid gap-0.5">
              <span className="text-sm font-medium">Marketing emails</span>
              <span className="text-neutral-500 text-xs dark:text-neutral-400">
                Receive product updates and feature announcements.
              </span>
            </div>
            <Switch id="switch-desc-two" />
          </label>
        </div>
      </ComponentExample>
      <ComponentExample
        title="Settings Panel"
        description="Checkbox group inside a card for a realistic settings pattern."
      >
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Choose which events trigger a notification.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <label
                className="flex items-center gap-2 text-sm"
                htmlFor="setting-deploy"
              >
                <Checkbox id="setting-deploy" defaultChecked />
                Deployment completed
              </label>
              <label
                className="flex items-center gap-2 text-sm"
                htmlFor="setting-review"
              >
                <Checkbox id="setting-review" defaultChecked />
                Review requested
              </label>
              <label
                className="flex items-center gap-2 text-sm"
                htmlFor="setting-error"
              >
                <Checkbox id="setting-error" defaultChecked />
                Build errors
              </label>
              <label
                className="flex items-center gap-2 text-sm"
                htmlFor="setting-marketing"
              >
                <Checkbox id="setting-marketing" />
                Product updates
              </label>
            </div>
          </CardContent>
        </Card>
      </ComponentExample>
    </ComponentDocPage>
  )
}
