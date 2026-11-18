import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ArrowUpRightIcon, BadgeCheckIcon } from "lucide-react"

import { Badge } from "./badge"
import { Spinner } from "./spinner"

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Badge" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline", "ghost", "link"],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: "secondary" } }
export const Destructive: Story = { args: { variant: "destructive" } }
export const Outline: Story = { args: { variant: "outline" } }
export const Ghost: Story = { args: { variant: "ghost" } }
export const Link: Story = { args: { variant: "link" } }

export const WithIcon: Story = {
  args: {
    variant: "secondary",
    children: (
      <>
        <BadgeCheckIcon data-icon="inline-start" />
        Verified
      </>
    ),
  },
}

export const WithSpinner: Story = {
  args: {
    variant: "outline",
    children: (
      <>
        <Spinner data-icon="inline-start" />
        Syncing
      </>
    ),
  },
}

export const Counters: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Badge {...args} className="h-5 min-w-5 rounded-full px-1 tabular-nums">
        8
      </Badge>
      <Badge
        {...args}
        variant="destructive"
        className="h-5 min-w-5 rounded-full px-1 tabular-nums"
      >
        99
      </Badge>
      <Badge
        {...args}
        variant="outline"
        className="h-5 min-w-5 rounded-full px-1 tabular-nums"
      >
        20+
      </Badge>
    </div>
  ),
}

export const AsLink: Story = {
  args: {
    render: <a href="#" />,
    children: (
      <>
        Open link
        <ArrowUpRightIcon data-icon="inline-end" />
      </>
    ),
  },
}
