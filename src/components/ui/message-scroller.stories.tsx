import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Bubble, BubbleContent } from "./bubble"
import { Button } from "./button"
import { Message, MessageContent } from "./message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const initialMessages: ChatMessage[] = Array.from({ length: 20 }, (_, i) => ({
  id: `m${i + 1}`,
  role: i % 2 === 0 ? "user" : "assistant",
  text:
    i % 2 === 0
      ? `Question ${i / 2 + 1}: how do I configure the theme for dark mode?`
      : "You can toggle the `dark` class on the root element. All color tokens are redefined under `.dark`, so components pick up the new values automatically.",
}))

function ChatMessages({ messages }: { messages: ChatMessage[] }) {
  return (
    <>
      {messages.map((message) => (
        <MessageScrollerItem
          key={message.id}
          messageId={message.id}
          scrollAnchor={message.role === "user"}
        >
          <Message align={message.role === "user" ? "end" : "start"}>
            <MessageContent>
              <Bubble
                variant={message.role === "user" ? "default" : "muted"}
                align={message.role === "user" ? "end" : "start"}
              >
                <BubbleContent>{message.text}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageScrollerItem>
      ))}
    </>
  )
}

function MessageScrollerDemo({
  defaultScrollPosition = "end",
}: {
  defaultScrollPosition?: "start" | "end" | "last-anchor"
}) {
  const [messages, setMessages] = React.useState(initialMessages)

  const addMessage = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: `m${prev.length + 1}`,
        role: prev.length % 2 === 0 ? "user" : "assistant",
        text: `New message #${prev.length + 1}`,
      },
    ])
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="h-96 rounded-lg border">
        <MessageScrollerProvider defaultScrollPosition={defaultScrollPosition}>
          <MessageScroller>
            <MessageScrollerViewport aria-label="Conversation">
              <MessageScrollerContent className="p-4">
                <ChatMessages messages={messages} />
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton direction="start" />
            <MessageScrollerButton direction="end" />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
      <Button variant="outline" onClick={addMessage}>
        Add message
      </Button>
    </div>
  )
}

const meta = {
  title: "UI/Message Scroller",
  component: MessageScroller,
  tags: ["autodocs"],
} satisfies Meta<typeof MessageScroller>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <MessageScrollerDemo />,
}

export const StartAtTop: Story = {
  render: () => <MessageScrollerDemo defaultScrollPosition="start" />,
}

export const StartAtLastAnchor: Story = {
  render: () => <MessageScrollerDemo defaultScrollPosition="last-anchor" />,
}
