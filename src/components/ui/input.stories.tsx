import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "Email", type: "email", onChange: fn() },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "file", "tel", "url"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "not-an-email" },
}
export const Password: Story = {
  args: { type: "password", placeholder: "Password" },
}
export const File: Story = { args: { type: "file", placeholder: undefined } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-full gap-2">
      <Label htmlFor="input-email">Email</Label>
      <Input {...args} id="input-email" />
    </div>
  ),
}

export const WithButton: Story = {
  render: (args) => (
    <div className="flex w-full items-center gap-2">
      <Input {...args} />
      <Button type="submit" variant="outline">
        Subscribe
      </Button>
    </div>
  ),
}
