import { createFileRoute } from "@tanstack/react-router"

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/dialog")({
  component: DialogPage,
})

function DialogPage() {
  return (
    <ComponentDocPage
      name="Dialog"
      summary="Focused confirmation and creation flows with accessible focus trapping."
      usage="Use dialogs for blocking choices that need a clear title, description, and footer actions."
      imports={[
        "Dialog",
        "DialogTrigger",
        "DialogContent",
        "DialogHeader",
        "DialogFooter",
      ]}
    >
      <ComponentExample
        title="Confirmation Dialog"
        description="Use concise copy and clear primary/secondary actions."
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Publish component set?</DialogTitle>
              <DialogDescription>
                This creates a stable export surface for the Untitled namespace.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Publish</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ComponentExample>
      <ComponentExample
        title="Destructive Dialog"
        description="Use a destructive primary button for irreversible actions."
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">Delete project</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete this project?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. All data, deployments, and
                associated resources will be permanently removed.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button variant="destructive">Delete project</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ComponentExample>
      <ComponentExample
        title="Form Dialog"
        description="Embed input fields inside dialog content for creation flows."
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button>Create workspace</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New workspace</DialogTitle>
              <DialogDescription>
                Create a workspace to organize your projects and team members.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <Field>
                <FieldLabel htmlFor="dialog-name">Workspace name</FieldLabel>
                <Input id="dialog-name" placeholder="Acme Inc." />
              </Field>
              <Field>
                <FieldLabel htmlFor="dialog-slug">Slug</FieldLabel>
                <Input id="dialog-slug" placeholder="acme-inc" />
              </Field>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ComponentExample>
      <ComponentExample
        title="Scrollable Content"
        description="Long content scrolls within the dialog while header and footer stay fixed."
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">View terms</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Terms of service</DialogTitle>
              <DialogDescription>
                Please review and accept the terms before continuing.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-60 overflow-y-auto text-neutral-600 text-sm leading-6 dark:text-neutral-300">
              <div className="grid gap-3">
                <p>
                  By accessing or using our services, you agree to be bound by
                  these Terms of Service and all applicable laws and
                  regulations. If you do not agree with any of these terms, you
                  are prohibited from using or accessing this service.
                </p>
                <p>
                  We reserve the right to modify these terms at any time.
                  Changes will be effective immediately upon posting to the
                  platform. Your continued use of the service constitutes
                  acceptance of the modified terms.
                </p>
                <p>
                  You are responsible for maintaining the confidentiality of
                  your account credentials and for all activities that occur
                  under your account. You agree to notify us immediately of any
                  unauthorized use.
                </p>
                <p>
                  Our services are provided &quot;as is&quot; without warranties
                  of any kind. We do not guarantee that the service will be
                  uninterrupted, secure, or error-free.
                </p>
                <p>
                  You retain ownership of all content you submit through the
                  service. By submitting content, you grant us a license to use,
                  display, and distribute that content as necessary to operate
                  the platform.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Decline</Button>
              <Button>Accept</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ComponentExample>
    </ComponentDocPage>
  )
}
