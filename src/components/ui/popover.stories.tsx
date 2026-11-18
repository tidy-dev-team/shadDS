import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"

const meta = {
  title: "UI/Popover",
  component: Popover,
  tags: ["autodocs"],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open popover
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>
            Set the dimensions for the layer.
          </PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-2">
          {[
            ["width", "Width", "100%"],
            ["maxWidth", "Max. width", "300px"],
            ["height", "Height", "25px"],
            ["maxHeight", "Max. height", "none"],
          ].map(([id, label, value]) => (
            <div key={id} className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor={id}>{label}</Label>
              <Input id={id} defaultValue={value} className="col-span-2 h-8" />
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const Simple: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        What is this?
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>About this feature</PopoverTitle>
          <PopoverDescription>
            Popovers display rich content in a portal, triggered by a button.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const Sides: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button variant="outline" />}>
            {side}
          </PopoverTrigger>
          <PopoverContent side={side} className="w-48">
            <PopoverDescription>Popover on the {side}.</PopoverDescription>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
}

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
  render: Simple.render,
}
