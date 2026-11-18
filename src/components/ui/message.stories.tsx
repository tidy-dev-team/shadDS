import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Bubble, BubbleContent } from "./bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "./message"

const meta = {
  title: "UI/Message",
  component: Message,
  tags: ["autodocs"],
  args: { align: "start" },
  argTypes: {
    align: { control: "inline-radio", options: ["start", "end"] },
  },
  render: (args) => (
    <div className="w-full max-w-md">
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="muted" align={args.align}>
            <BubbleContent>
              Hey! Did you get a chance to look at the new designs?
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  ),
} satisfies Meta<typeof Message>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AlignEnd: Story = { args: { align: "end" } }

export const WithHeaderAndFooter: Story = {
  render: (args) => (
    <div className="w-full max-w-md">
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>OL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Olivia Martin</MessageHeader>
          <Bubble variant="muted" align={args.align}>
            <BubbleContent>
              The launch is scheduled for Thursday at 10am.
            </BubbleContent>
          </Bubble>
          <MessageFooter>Delivered · 9:41 AM</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
}

export const Conversation: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>shadcn</MessageHeader>
          <MessageGroup>
            <Bubble variant="muted">
              <BubbleContent>Hey, are we still on for tomorrow?</BubbleContent>
            </Bubble>
            <Bubble variant="muted">
              <BubbleContent>I can bring the slides.</BubbleContent>
            </Bubble>
          </MessageGroup>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <MessageGroup>
            <Bubble align="end">
              <BubbleContent>Yes! 2pm works for me.</BubbleContent>
            </Bubble>
            <Bubble align="end">
              <BubbleContent>Slides would be great, thanks.</BubbleContent>
            </Bubble>
          </MessageGroup>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
}

export const Ghost: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <Message>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <Bubble variant="ghost">
            <BubbleContent>
              Here is a quick overview of the changes: the sidebar now
              collapses on mobile, and the settings page loads twice as fast.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  ),
}
