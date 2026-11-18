import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Slider } from "./slider"

const meta = {
  title: "UI/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { defaultValue: [50], max: 100, step: 1 },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Range: Story = { args: { defaultValue: [25, 75] } }

export const Step: Story = { args: { defaultValue: [40], step: 10 } }

export const Disabled: Story = { args: { disabled: true } }

export const Vertical: Story = {
  args: { orientation: "vertical", defaultValue: [60] },
  render: (args) => (
    <div className="flex h-48 justify-center">
      <Slider {...args} />
    </div>
  ),
}
