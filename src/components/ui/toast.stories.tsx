import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Button } from "./button"
import { Toaster, toast } from "./toast"

const onUndo = fn()

function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title: "Event has been created",
          description: "Sunday, December 03, 2023 at 9:00 AM",
          actionProps: {
            children: "Undo",
            onClick: onUndo,
          },
        })
      }
    >
      Show Toast
    </Button>
  )
}

const types = [
  {
    type: "success",
    label: "Success",
    title: "Changes saved",
    description: "Your profile has been updated.",
  },
  {
    type: "info",
    label: "Info",
    title: "New version available",
    description: "Refresh the page to get the latest features.",
  },
  {
    type: "warning",
    label: "Warning",
    title: "Storage almost full",
    description: "You have used 90% of your storage quota.",
  },
  {
    type: "error",
    label: "Error",
    title: "Upload failed",
    description: "The file is larger than the 10MB limit.",
  },
  {
    type: "loading",
    label: "Loading",
    title: "Uploading file...",
    description: "This may take a few seconds.",
  },
] as const

function ToastTypesDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {types.map(({ type, label, title, description }) => (
        <Button
          key={type}
          variant="outline"
          onClick={() => toast.add({ type, title, description })}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

function ToastPromiseDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(
          new Promise<string>((resolve) =>
            setTimeout(() => resolve("Report"), 2000)
          ),
          {
            loading: { title: "Generating report..." },
            success: (name: string) => ({
              title: `${name} is ready`,
              description: "Your download will start shortly.",
            }),
            error: { title: "Something went wrong" },
          }
        )
      }
    >
      Generate report
    </Button>
  )
}

const meta = {
  title: "UI/Toast",
  component: Toaster,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <Toaster>
        <Story />
      </Toaster>
    ),
  ],
  render: () => <ToastDemo />,
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Types: Story = { render: () => <ToastTypesDemo /> }

export const PromiseToast: Story = { render: () => <ToastPromiseDemo /> }

export const TitleOnly: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => toast.add({ title: "Link copied to clipboard" })}
    >
      Copy link
    </Button>
  ),
}
