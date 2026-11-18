import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Checkbox } from "./checkbox"
import { Label } from "./label"

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Indeterminate: Story = { args: { indeterminate: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
}
export const Invalid: Story = { args: { "aria-invalid": true } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Checkbox {...args} id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}

export const WithDescription: Story = {
  args: { defaultChecked: true },
  render: (args) => (
    <div className="flex items-start gap-3">
      <Checkbox {...args} id="terms-2" />
      <div className="grid gap-2">
        <Label htmlFor="terms-2">Accept terms and conditions</Label>
        <p className="text-sm text-muted-foreground">
          By clicking this checkbox, you agree to the terms and conditions.
        </p>
      </div>
    </div>
  ),
}

export const CardStyle: Story = {
  render: (args) => (
    <Label className="flex max-w-sm items-start gap-3 rounded-lg border p-3 hover:bg-accent/50 has-data-checked:border-primary has-data-checked:bg-primary/5">
      <Checkbox {...args} defaultChecked />
      <div className="grid gap-1.5 font-normal">
        <p className="text-sm leading-none font-medium">
          Enable notifications
        </p>
        <p className="text-sm text-muted-foreground">
          You can enable or disable notifications at any time.
        </p>
      </div>
    </Label>
  ),
}
