import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"
import { BoldIcon, BookmarkIcon, ItalicIcon } from "lucide-react"

import { Toggle } from "./toggle"

const meta = {
  title: "UI/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: {
    "aria-label": "Toggle bold",
    children: <BoldIcon />,
    onPressedChange: fn(),
  },
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["default", "sm", "lg"] },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: "outline", "aria-label": "Toggle italic", children: <ItalicIcon /> },
}

export const WithText: Story = {
  args: {
    "aria-label": "Toggle italic",
    children: (
      <>
        <ItalicIcon data-icon="inline-start" />
        Italic
      </>
    ),
  },
}

export const Pressed: Story = {
  args: {
    variant: "outline",
    defaultPressed: true,
    "aria-label": "Toggle bookmark",
    children: (
      <>
        <BookmarkIcon data-icon="inline-start" />
        Bookmark
      </>
    ),
  },
}

export const Small: Story = { args: { size: "sm" } }

export const Large: Story = { args: { size: "lg" } }

export const Disabled: Story = { args: { disabled: true } }
