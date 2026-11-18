import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "./button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer"

function GoalAdjuster() {
  const [goal, setGoal] = React.useState(350)

  return (
    <div className="flex items-center justify-center gap-4 p-4">
      <Button
        variant="outline"
        size="icon"
        className="rounded-full"
        onClick={() => setGoal((value) => Math.max(200, value - 10))}
        disabled={goal <= 200}
      >
        <MinusIcon />
        <span className="sr-only">Decrease</span>
      </Button>
      <div className="flex-1 text-center">
        <div className="text-6xl font-bold tracking-tighter">{goal}</div>
        <div className="text-xs text-muted-foreground uppercase">
          Calories/day
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full"
        onClick={() => setGoal((value) => Math.min(400, value + 10))}
        disabled={goal >= 400}
      >
        <PlusIcon />
        <span className="sr-only">Increase</span>
      </Button>
    </div>
  )
}

const meta = {
  title: "UI/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  args: { swipeDirection: "down", showSwipeHandle: true },
  argTypes: {
    swipeDirection: {
      control: "select",
      options: ["down", "up", "left", "right"],
    },
  },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open Drawer
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <GoalAdjuster />
          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose render={<Button variant="outline" />}>
              Cancel
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

const sideRender: Story["render"] = (args) => (
  <Drawer {...args}>
    <DrawerTrigger render={<Button variant="outline" />}>
      Open {args.swipeDirection} drawer
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Edit profile</DrawerTitle>
        <DrawerDescription>
          Make changes to your profile here. Click save when you&apos;re done.
        </DrawerDescription>
      </DrawerHeader>
      <div className="flex-1 overflow-y-auto p-4 text-sm text-muted-foreground">
        Drawers can slide in from any edge of the screen. Swipe toward the
        edge to dismiss.
      </div>
      <DrawerFooter>
        <Button>Save changes</Button>
        <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
)

export const Top: Story = { args: { swipeDirection: "up" }, render: sideRender }
export const Left: Story = {
  args: { swipeDirection: "left" },
  render: sideRender,
}
export const Right: Story = {
  args: { swipeDirection: "right" },
  render: sideRender,
}
export const WithoutSwipeHandle: Story = { args: { showSwipeHandle: false } }
