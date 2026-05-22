import { createFileRoute } from "@tanstack/react-router"

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/tabs")({
  component: TabsPage,
})

function TabsPage() {
  return (
    <ComponentDocPage
      name="Tabs"
      summary="Compact switching between related content panels."
      usage="Keep labels short and use tabs only when panels are peers in the same context."
      imports={["Tabs", "TabsList", "TabsTrigger", "TabsContent"]}
    >
      <ComponentExample
        title="Default"
        description="A segmented tab list for dense product surfaces."
      >
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Alert>
              <AlertTitle>Ready for composition</AlertTitle>
              <AlertDescription>
                Components export from a single barrel entrypoint.
              </AlertDescription>
            </Alert>
          </TabsContent>
          <TabsContent value="activity">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Keyboard navigation is handled by Radix primitives.
            </p>
          </TabsContent>
          <TabsContent value="settings">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Neutral tokens can be extended with accents later.
            </p>
          </TabsContent>
        </Tabs>
      </ComponentExample>
      <ComponentExample
        title="Two Tabs"
        description="A minimal tab set for binary content switching."
      >
        <Tabs defaultValue="code">
          <TabsList>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <TabsContent value="code">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              View the source code for this component.
            </p>
          </TabsContent>
          <TabsContent value="preview">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Live preview of the rendered output.
            </p>
          </TabsContent>
        </Tabs>
      </ComponentExample>
      <ComponentExample
        title="Many Tabs"
        description="Five or more tabs for content-rich interfaces."
      >
        <Tabs defaultValue="general">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>
          <TabsContent value="general">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Workspace name, description, and default settings.
            </p>
          </TabsContent>
          <TabsContent value="members">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Invite and manage team members and their roles.
            </p>
          </TabsContent>
          <TabsContent value="billing">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Manage your subscription, invoices, and payment methods.
            </p>
          </TabsContent>
          <TabsContent value="integrations">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Connect third-party services and APIs.
            </p>
          </TabsContent>
          <TabsContent value="security">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Two-factor authentication and session management.
            </p>
          </TabsContent>
          <TabsContent value="logs">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Audit trail and system event history.
            </p>
          </TabsContent>
        </Tabs>
      </ComponentExample>
      <ComponentExample
        title="Disabled Tab"
        description="Disable a tab trigger to prevent interaction while keeping it visible."
      >
        <Tabs defaultValue="active">
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
            <TabsTrigger disabled value="drafts">
              Drafts
            </TabsTrigger>
          </TabsList>
          <TabsContent value="active">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Currently active projects in this workspace.
            </p>
          </TabsContent>
          <TabsContent value="archived">
            <p className="text-neutral-500 text-sm dark:text-neutral-400">
              Previously archived projects.
            </p>
          </TabsContent>
        </Tabs>
      </ComponentExample>
    </ComponentDocPage>
  )
}
