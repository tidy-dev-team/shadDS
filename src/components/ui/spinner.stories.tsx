import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { Spinner } from "./spinner"

const meta = {
  title: "UI/Spinner",
  component: Spinner,
  tags: ["autodocs"],
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner className="size-3" />
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
}

export const Colors: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner className="size-6 text-muted-foreground" />
      <Spinner className="size-6 text-primary" />
      <Spinner className="size-6 text-destructive" />
    </div>
  ),
}

export const InButton: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        Please wait
      </Button>
    </div>
  ),
}
