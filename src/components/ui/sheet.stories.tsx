import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet"

type Side = "top" | "right" | "bottom" | "left"

function EditProfileSheet({
  side = "right",
  showCloseButton = true,
}: {
  side?: Side
  showCloseButton?: boolean
}) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        {side === "right" ? "Open" : `Open ${side}`}
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re
            done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor={`sheet-name-${side}`}>Name</Label>
            <Input id={`sheet-name-${side}`} defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor={`sheet-username-${side}`}>Username</Label>
            <Input id={`sheet-username-${side}`} defaultValue="@peduarte" />
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  render: () => <EditProfileSheet />,
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sides: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <EditProfileSheet key={side} side={side} />
      ))}
    </div>
  ),
}

export const WithoutCloseButton: Story = {
  render: () => <EditProfileSheet showCloseButton={false} />,
}
