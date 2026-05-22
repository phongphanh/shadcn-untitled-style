import { createFileRoute } from "@tanstack/react-router"
import { CheckCircle2Icon } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  Badge,
} from "@/components/untitled"

import { ComponentDocPage, ComponentExample } from "./-components"

export const Route = createFileRoute("/components/avatar")({
  component: AvatarPage,
})

function AvatarPage() {
  return (
    <ComponentDocPage
      name="Avatar"
      summary="Identity display for users, teams, and grouped collaborators."
      usage="Use initials fallback when an image is absent or still loading."
      imports={["Avatar", "AvatarFallback", "AvatarImage", "AvatarGroup"]}
    >
      <ComponentExample
        title="Fallbacks"
        description="Initials keep identity recognizable without images."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>PH</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>UI</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>
        </div>
      </ComponentExample>
      <ComponentExample
        title="With Images"
        description="Avatar images load asynchronously with an initials fallback."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Avatar size="sm">
            <AvatarImage
              alt="User avatar"
              src="https://api.dicebear.com/9.x/initials/svg?seed=AB"
            />
            <AvatarFallback>AB</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage
              alt="User avatar"
              src="https://api.dicebear.com/9.x/initials/svg?seed=CD"
            />
            <AvatarFallback>CD</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage
              alt="User avatar"
              src="https://api.dicebear.com/9.x/initials/svg?seed=EF"
            />
            <AvatarFallback>EF</AvatarFallback>
          </Avatar>
        </div>
      </ComponentExample>
      <ComponentExample
        title="All Sizes"
        description="Sizes range from compact inline indicators to prominent profile displays."
      >
        <div className="flex flex-wrap items-end gap-3">
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="grid place-items-center gap-1.5">
              <Avatar size={size}>
                <AvatarFallback>{size.toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="text-neutral-500 text-xs">{size}</span>
            </div>
          ))}
        </div>
      </ComponentExample>
      <ComponentExample
        title="Group"
        description="Use grouped avatars for active collaborators."
      >
        <div className="flex items-center gap-4">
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
      </ComponentExample>
      <ComponentExample
        title="Group with Overflow"
        description="Show an overflow count when the collaborator list exceeds the visible limit."
      >
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>BK</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>CM</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>+3</AvatarFallback>
          </Avatar>
        </AvatarGroup>
      </ComponentExample>
    </ComponentDocPage>
  )
}
