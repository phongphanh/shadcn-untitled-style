import {
  BellIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  SearchIcon,
  Settings2Icon,
} from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/untitled"

export function App() {
  return (
    <TooltipProvider>
      <div className="min-h-svh bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
        <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 border-neutral-200 border-b pb-5 dark:border-neutral-800 md:flex-row md:items-end md:justify-between">
            <div className="grid gap-2">
              <Badge>Untitled namespace</Badge>
              <div className="grid gap-1">
                <h1 className="font-semibold text-2xl tracking-[-0.02em]">
                  Neutral-first component system
                </h1>
                <p className="max-w-2xl text-neutral-500 text-sm leading-6 dark:text-neutral-400">
                  A source-owned component set for dense SaaS interfaces, built
                  separately from the existing shadcn components.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline">
                <DownloadIcon />
                Export
              </Button>
              <Button>
                <Settings2Icon />
                Configure
              </Button>
            </div>
          </header>

          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
                <CardDescription>
                  Button, badge, form, and selection states.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="flex flex-wrap gap-2">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Delete</Button>
                  <Button loading>Saving</Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge>Neutral</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Active</Badge>
                  <Badge variant="warning">Pending</Badge>
                  <Badge variant="destructive">Blocked</Badge>
                  <Badge variant="info">Info</Badge>
                </div>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="search">Search workspace</FieldLabel>
                    <div className="relative">
                      <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-3 size-4 text-neutral-500" />
                      <Input
                        id="search"
                        className="pl-9"
                        placeholder="Search components..."
                      />
                    </div>
                    <FieldDescription>
                      Inputs keep quiet borders until hover or focus.
                    </FieldDescription>
                  </Field>

                  <Field invalid>
                    <FieldLabel htmlFor="notes">Release notes</FieldLabel>
                    <Textarea
                      id="notes"
                      aria-invalid
                      defaultValue="Polish compact states before publishing."
                    />
                  </Field>

                  <div className="grid gap-3 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
                    <label
                      className="flex items-center gap-2 text-sm"
                      htmlFor="component-telemetry"
                    >
                      <Checkbox id="component-telemetry" defaultChecked />
                      Enable component telemetry
                    </label>
                    <label
                      className="flex items-center justify-between gap-3 text-sm"
                      htmlFor="auto-save"
                    >
                      <span>Auto-save drafts</span>
                      <Switch id="auto-save" defaultChecked />
                    </label>
                  </div>

                  <Select defaultValue="production">
                    <SelectTrigger>
                      <SelectValue placeholder="Choose environment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </FieldGroup>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Overlays</CardTitle>
                  <CardDescription>
                    Accessible primitives with neutral surfaces.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">
                        Actions
                        <ChevronDownIcon />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Project</DropdownMenuLabel>
                      <DropdownMenuItem>
                        View details
                        <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuCheckboxItem checked>
                        Auto publish
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        Archive project
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">Open dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Publish component set?</DialogTitle>
                        <DialogDescription>
                          This creates a stable export surface for the Untitled
                          namespace.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="outline">Cancel</Button>
                        <Button>Publish</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline">
                        <BellIcon />
                        Notifications
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="grid gap-3">
                      <div>
                        <div className="font-medium text-sm">Activity</div>
                        <p className="text-neutral-500 text-sm dark:text-neutral-400">
                          Three components are ready for review.
                        </p>
                      </div>
                      <Alert variant="success">
                        <AlertTitle>Build healthy</AlertTitle>
                        <AlertDescription>
                          No regressions detected.
                        </AlertDescription>
                      </Alert>
                    </PopoverContent>
                  </Popover>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        aria-label="More options"
                        size="icon"
                        variant="ghost"
                      >
                        <MoreHorizontalIcon />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>More options</TooltipContent>
                  </Tooltip>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tabs and identity</CardTitle>
                  <CardDescription>
                    Compact navigation and avatar grouping.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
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

                  <div className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
                    <AvatarGroup>
                      <Avatar>
                        <AvatarFallback>PH</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>UI</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>DS</AvatarFallback>
                      </Avatar>
                    </AvatarGroup>
                    <Badge variant="success">
                      <CheckCircle2Icon />
                      Synced
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <Card>
            <CardHeader>
              <CardTitle>Table</CardTitle>
              <CardDescription>
                Dense rows, subdued headers, and calm hover states.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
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
            </CardContent>
            <CardFooter>
              <Button variant="outline">View source</Button>
              <Button>Use components</Button>
            </CardFooter>
          </Card>
        </main>
      </div>
    </TooltipProvider>
  )
}

export default App
