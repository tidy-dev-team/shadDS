import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Label } from "./label"
import { RadioGroup, RadioGroupItem } from "./radio-group"

const options = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
]

const meta = {
  title: "UI/Radio Group",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { defaultValue: "comfortable", onValueChange: fn() },
  render: (args) => (
    <RadioGroup {...args} className="w-fit">
      {options.map((option) => (
        <div key={option.value} className="flex items-center gap-3">
          <RadioGroupItem value={option.value} id={`r-${option.value}`} />
          <Label htmlFor={`r-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const DisabledItem: Story = {
  render: (args) => (
    <RadioGroup {...args} className="w-fit">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="d-default" />
        <Label htmlFor="d-default">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="d-comfortable" />
        <Label htmlFor="d-comfortable">Comfortable</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="d-compact" disabled />
        <Label htmlFor="d-compact">Compact (unavailable)</Label>
      </div>
    </RadioGroup>
  ),
}

export const Invalid: Story = {
  args: { defaultValue: undefined },
  render: (args) => (
    <div className="flex flex-col gap-3">
      <RadioGroup {...args} className="w-fit">
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-3">
            <RadioGroupItem
              value={option.value}
              id={`i-${option.value}`}
              aria-invalid
            />
            <Label htmlFor={`i-${option.value}`}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
      <p className="text-sm text-destructive">Please select a density.</p>
    </div>
  ),
}

export const Horizontal: Story = {
  render: (args) => (
    <RadioGroup {...args} className="flex w-fit gap-6">
      {options.map((option) => (
        <div key={option.value} className="flex items-center gap-2">
          <RadioGroupItem value={option.value} id={`h-${option.value}`} />
          <Label htmlFor={`h-${option.value}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
}
