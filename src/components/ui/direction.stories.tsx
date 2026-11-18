import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { DirectionProvider, useDirection } from "./direction"
import { Input } from "./input"
import { Slider } from "./slider"

function DirectionDemo() {
  const direction = useDirection()

  return (
    <div dir={direction} className="flex w-80 flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Current direction: <span className="font-mono">{direction}</span>
      </p>
      <Input placeholder={direction === "rtl" ? "הקלד כאן..." : "Type here..."} />
      <Slider defaultValue={[30]} max={100} step={1} />
      <div className="flex gap-2">
        <Button>{direction === "rtl" ? "שמור" : "Save"}</Button>
        <Button variant="outline">{direction === "rtl" ? "ביטול" : "Cancel"}</Button>
      </div>
    </div>
  )
}

const meta = {
  title: "UI/Direction",
  component: DirectionProvider,
  tags: ["autodocs"],
  args: { direction: "ltr" },
  argTypes: {
    direction: { control: "inline-radio", options: ["ltr", "rtl"] },
  },
  render: (args) => (
    <DirectionProvider {...args}>
      <DirectionDemo />
    </DirectionProvider>
  ),
} satisfies Meta<typeof DirectionProvider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const RightToLeft: Story = { args: { direction: "rtl" } }
