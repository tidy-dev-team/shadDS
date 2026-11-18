import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "./bubble"

const meta = {
  title: "UI/Bubble",
  component: Bubble,
  tags: ["autodocs"],
  args: { variant: "default", align: "start" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "muted",
        "tinted",
        "outline",
        "ghost",
        "destructive",
      ],
    },
    align: { control: "select", options: ["start", "end"] },
  },
  render: (args) => (
    <div className="flex w-96 flex-col">
      <Bubble {...args}>
        <BubbleContent>
          Hey! Did you get a chance to look at the new design system?
        </BubbleContent>
      </Bubble>
    </div>
  ),
} satisfies Meta<typeof Bubble>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: "secondary" } }
export const Muted: Story = { args: { variant: "muted" } }
export const Tinted: Story = { args: { variant: "tinted" } }
export const Outline: Story = { args: { variant: "outline" } }
export const Ghost: Story = { args: { variant: "ghost" } }
export const Destructive: Story = {
  args: { variant: "destructive" },
  render: (args) => (
    <div className="flex w-96 flex-col">
      <Bubble {...args}>
        <BubbleContent>Message failed to send. Tap to retry.</BubbleContent>
      </Bubble>
    </div>
  ),
}
export const AlignEnd: Story = { args: { align: "end" } }

export const Conversation: Story = {
  render: () => (
    <BubbleGroup className="w-96">
      <Bubble variant="muted">
        <BubbleContent>Hey! Are we still on for lunch tomorrow?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes! 12:30 at the usual place?</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Perfect, see you there.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Great, I&apos;ll book a table for two.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}

export const WithReactions: Story = {
  render: () => (
    <BubbleGroup className="w-96 gap-6">
      <Bubble variant="muted">
        <BubbleContent>We just shipped the new release!</BubbleContent>
        <BubbleReactions align="start">🎉 2</BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Amazing work, team.</BubbleContent>
        <BubbleReactions>❤️</BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
}

export const Interactive: Story = {
  render: (args) => (
    <div className="flex w-96 flex-col">
      <Bubble {...args} variant="outline">
        <BubbleContent render={<button type="button" onClick={fn()} />}>
          Suggested reply: Sounds good to me!
        </BubbleContent>
      </Bubble>
    </div>
  ),
}
