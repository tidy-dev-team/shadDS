import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { BellIcon, MoreHorizontalIcon } from "lucide-react"

import { Button } from "./button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"
import { Input } from "./input"
import { Label } from "./label"

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  args: { size: "default" },
  argTypes: {
    size: { control: "select", options: ["default", "sm"] },
  },
  render: (args) => (
    <Card {...args} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <a
                href="#"
                className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              >
                Forgot your password?
              </a>
            </div>
            <Input id="password" type="password" />
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Login
        </Button>
        <Button variant="outline" className="w-full">
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  args: { size: "sm" },
  render: (args) => (
    <Card {...args} className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="More">
            <MoreHorizontalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <BellIcon className="size-4" />
          <div className="flex-1">
            <p className="font-medium">Push notifications</p>
            <p className="text-muted-foreground">Send to device.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
}

export const Simple: Story = {
  render: (args) => (
    <Card {...args} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Total Revenue</CardTitle>
        <CardDescription>January - June 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tabular-nums">$45,231.89</p>
        <p className="text-muted-foreground">+20.1% from last month</p>
      </CardContent>
    </Card>
  ),
}

export const WithImage: Story = {
  render: (args) => (
    <Card {...args} className="w-full max-w-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&q=80"
        alt="Mountain landscape"
        className="aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>Weekend in the Alps</CardTitle>
        <CardDescription>
          Three days of hiking, fresh air, and alpine lakes.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">Book now</Button>
      </CardFooter>
    </Card>
  ),
}
