import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CalendarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card"

type Side = "top" | "right" | "bottom" | "left"

function HoverCardDemo({ side = "bottom" }: { side?: Side }) {
  return (
    <HoverCard>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        render={<Button variant="link" />}
      >
        @nextjs
      </HoverCardTrigger>
      <HoverCardContent side={side} className="w-80">
        <div className="flex justify-between gap-4">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              The React Framework – created and maintained by @vercel.
            </p>
            <div className="flex items-center gap-1 pt-1 text-xs text-muted-foreground">
              <CalendarIcon className="size-3" />
              Joined December 2021
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

const meta = {
  title: "UI/Hover Card",
  component: HoverCardDemo,
  tags: ["autodocs"],
  args: { side: "bottom" },
  argTypes: {
    side: { control: "select", options: ["top", "right", "bottom", "left"] },
  },
} satisfies Meta<typeof HoverCardDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Top: Story = { args: { side: "top" } }
export const Right: Story = { args: { side: "right" } }
export const Left: Story = { args: { side: "left" } }
