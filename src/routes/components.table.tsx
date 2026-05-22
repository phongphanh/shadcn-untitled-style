import { createFileRoute } from "@tanstack/react-router"
import { PencilIcon, Trash2Icon } from "lucide-react"

import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/table")({
  component: TablePage,
})

function TablePage() {
  return (
    <ComponentDocPage
      name="Table"
      summary="Dense data rows with subdued headers and stable alignment."
      usage="Use compact status badges and right-align numeric or action columns."
      imports={["Table", "TableHeader", "TableBody", "TableRow", "TableCell"]}
    >
      <ComponentExample
        title="Status Table"
        description="A compact table for component inventory and status."
      >
        <InventoryTable />
      </ComponentExample>
      <ComponentExample
        title="Table with Footer"
        description="Use TableFooter for summary rows like totals."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead className="text-right">Seats</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Starter", "5", "$29"],
              ["Pro", "20", "$99"],
              ["Enterprise", "Unlimited", "$299"],
            ].map(([plan, seats, price]) => (
              <TableRow key={plan}>
                <TableCell className="font-medium text-neutral-950 dark:text-neutral-50">
                  {plan}
                </TableCell>
                <TableCell className="text-right">{seats}</TableCell>
                <TableCell className="text-right">{price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell className="font-medium">Total</TableCell>
              <TableCell className="text-right">—</TableCell>
              <TableCell className="text-right font-medium">$427</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </ComponentExample>
      <ComponentExample
        title="Table with Caption"
        description="Use TableCaption for accessible context about the table data."
      >
        <Table>
          <TableCaption>
            Recent deployments for the current project.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Environment</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Production", "main", "success", "42s"],
              ["Staging", "feature/auth", "success", "38s"],
              ["Preview", "fix/layout", "warning", "1m 12s"],
            ].map(([env, branch, status, duration]) => (
              <TableRow key={env}>
                <TableCell className="font-medium text-neutral-950 dark:text-neutral-50">
                  {env}
                </TableCell>
                <TableCell>
                  <code className="text-xs">{branch}</code>
                </TableCell>
                <TableCell>
                  <Badge variant={status === "success" ? "success" : "warning"}>
                    {status === "success" ? "Deployed" : "Building"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{duration}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ComponentExample>
      <ComponentExample
        title="Table with Actions"
        description="Add action buttons in the last column for row-level operations."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              ["Alice Chen", "Admin", "Active"],
              ["Bob Kim", "Editor", "Active"],
              ["Carol Davis", "Viewer", "Invited"],
            ].map(([name, role, status]) => (
              <TableRow key={name}>
                <TableCell className="font-medium text-neutral-950 dark:text-neutral-50">
                  {name}
                </TableCell>
                <TableCell>{role}</TableCell>
                <TableCell>
                  <Badge variant={status === "Active" ? "success" : "outline"}>
                    {status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      aria-label={`Edit ${name}`}
                      size="icon"
                      variant="ghost"
                    >
                      <PencilIcon />
                    </Button>
                    <Button
                      aria-label={`Remove ${name}`}
                      size="icon"
                      variant="ghost"
                    >
                      <Trash2Icon />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ComponentExample>
    </ComponentDocPage>
  )
}

function InventoryTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Component</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Primitive</TableHead>
          <TableHead className="text-right">Coverage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["Button", "Stable", "CVA", "5 variants"],
          ["Dialog", "Stable", "Radix", "Keyboard"],
          ["Select", "Stable", "Radix", "Items"],
          ["Table", "Stable", "Native", "Rows"],
        ].map(([name, status, primitive, coverage]) => (
          <TableRow key={name}>
            <TableCell className="font-medium text-neutral-950 dark:text-neutral-50">
              {name}
            </TableCell>
            <TableCell>
              <Badge variant="success">{status}</Badge>
            </TableCell>
            <TableCell>{primitive}</TableCell>
            <TableCell className="text-right">{coverage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
