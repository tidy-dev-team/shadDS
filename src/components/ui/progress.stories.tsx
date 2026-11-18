import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Progress, ProgressLabel, ProgressValue } from "./progress"

const meta = {
  title: "UI/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: { value: 60 },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
  },
  render: (args) => (
    <div className="w-full max-w-sm">
      <Progress {...args} />
    </div>
  ),
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { value: 0 } }
export const Complete: Story = { args: { value: 100 } }
export const Indeterminate: Story = { args: { value: null } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
      <Progress {...args}>
        <ProgressLabel>Upload progress</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  ),
}

function AnimatedProgress() {
  const [value, setValue] = React.useState(13)

  React.useEffect(() => {
    const timer = setInterval(() => {
      setValue((v) => (v >= 100 ? 0 : v + 10))
    }, 800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full max-w-sm">
      <Progress value={value}>
        <ProgressLabel>Installing dependencies</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}

export const Animated: Story = {
  render: () => <AnimatedProgress />,
}
