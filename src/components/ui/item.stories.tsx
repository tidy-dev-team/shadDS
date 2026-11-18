import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { BadgeCheckIcon, ChevronRightIcon, ShieldAlertIcon } from "lucide-react"
import { fn } from "storybook/test"

import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
import { Button } from "./button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "./item"

const meta = {
  title: "UI/Item",
  component: Item,
  tags: ["autodocs"],
  args: { variant: "outline", size: "default" },
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "muted"] },
    size: { control: "select", options: ["default", "sm", "xs"] },
  },
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args}>
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>
            A simple item with title and description.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={fn()}>
            Action
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const DefaultVariant: Story = { args: { variant: "default" } }
export const Muted: Story = { args: { variant: "muted" } }
export const Small: Story = { args: { size: "sm" } }
export const ExtraSmall: Story = { args: { size: "xs" } }

export const WithIcon: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args}>
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>
            New login detected from unknown device.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          </Button>
        </ItemActions>
      </Item>
    </div>
  ),
}

export const AsLink: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item {...args} render={<a href="#" />}>
        <ItemMedia>
          <BadgeCheckIcon className="size-5" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified.</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions>
      </Item>
    </div>
  ),
}

const people = [
  { username: "shadcn", avatar: "https://github.com/shadcn.png", email: "shadcn@vercel.com" },
  { username: "maxleiter", avatar: "https://github.com/maxleiter.png", email: "maxleiter@vercel.com" },
  { username: "evilrabbit", avatar: "https://github.com/evilrabbit.png", email: "evilrabbit@vercel.com" },
]

export const Group: Story = {
  args: { variant: "default" },
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ItemGroup>
        {people.map((person, index) => (
          <div key={person.username}>
            <Item {...args}>
              <ItemMedia>
                <Avatar>
                  <AvatarImage src={person.avatar} className="grayscale" />
                  <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent className="gap-1">
                <ItemTitle>{person.username}</ItemTitle>
                <ItemDescription>{person.email}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="ghost" size="sm">
                  Invite
                </Button>
              </ItemActions>
            </Item>
            {index !== people.length - 1 && <ItemSeparator />}
          </div>
        ))}
      </ItemGroup>
    </div>
  ),
}
