import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CalendarIcon, CheckCircle2Icon, InfoIcon } from "lucide-react"

import { Marker, MarkerContent, MarkerIcon } from "./marker"

const meta = {
  title: "UI/Marker",
  component: Marker,
  tags: ["autodocs"],
  args: { variant: "default" },
  argTypes: {
    variant: { control: "select", options: ["default", "separator", "border"] },
  },
  render: (args) => (
    <div className="w-full max-w-md">
      <Marker {...args}>
        <MarkerIcon>
          <InfoIcon />
        </MarkerIcon>
        <MarkerContent>Conversation started with Assistant</MarkerContent>
      </Marker>
    </div>
  ),
} satisfies Meta<typeof Marker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Separator: Story = {
  args: { variant: "separator" },
  render: (args) => (
    <div className="w-full max-w-md">
      <Marker {...args}>
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  ),
}

export const Border: Story = {
  args: { variant: "border" },
  render: (args) => (
    <div className="w-full max-w-md">
      <Marker {...args}>
        <MarkerIcon>
          <CalendarIcon />
        </MarkerIcon>
        <MarkerContent>Monday, March 3</MarkerContent>
      </Marker>
    </div>
  ),
}

export const WithLink: Story = {
  render: (args) => (
    <div className="w-full max-w-md">
      <Marker {...args}>
        <MarkerIcon>
          <CheckCircle2Icon />
        </MarkerIcon>
        <MarkerContent>
          Task completed. <a href="#">View changes</a>
        </MarkerContent>
      </Marker>
    </div>
  ),
}

export const InConversation: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4 text-sm">
      <Marker variant="separator">
        <MarkerContent>Yesterday</MarkerContent>
      </Marker>
      <p>Can you summarize the meeting notes?</p>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <p>Sure, here is a summary of the key decisions.</p>
      <Marker>
        <MarkerIcon>
          <InfoIcon />
        </MarkerIcon>
        <MarkerContent>Assistant left the conversation</MarkerContent>
      </Marker>
    </div>
  ),
}
