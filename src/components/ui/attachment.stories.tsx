import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"
import {
  AlertCircleIcon,
  FileTextIcon,
  RotateCcwIcon,
  UploadIcon,
  XIcon,
} from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "./attachment"
import { Spinner } from "./spinner"

const IMAGE =
  "https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=400&q=80"

const meta = {
  title: "UI/Attachment",
  component: Attachment,
  tags: ["autodocs"],
  args: { state: "done", size: "default", orientation: "horizontal" },
  argTypes: {
    state: {
      control: "select",
      options: ["idle", "uploading", "processing", "error", "done"],
    },
    size: { control: "select", options: ["default", "sm", "xs"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>quarterly-report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove attachment" onClick={fn()}>
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: "sm" } }
export const ExtraSmall: Story = { args: { size: "xs" } }

export const Uploading: Story = {
  args: { state: "uploading" },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>design-system.fig</AttachmentTitle>
        <AttachmentDescription>Uploading · 64%</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Cancel upload">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
}

export const ErrorState: Story = {
  args: { state: "error" },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <AlertCircleIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>large-video.mov</AttachmentTitle>
        <AttachmentDescription>File exceeds 100 MB limit</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Retry upload">
          <RotateCcwIcon />
        </AttachmentAction>
        <AttachmentAction aria-label="Remove attachment">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
}

export const Idle: Story = {
  args: { state: "idle" },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentTrigger aria-label="Upload a file" onClick={fn()} />
      <AttachmentMedia>
        <UploadIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Upload a file</AttachmentTitle>
        <AttachmentDescription>Drag & drop or click</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  ),
}

export const ImageAttachment: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia variant="image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGE} alt="Landscape" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>landscape.jpg</AttachmentTitle>
        <AttachmentDescription>1.2 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction variant="secondary" aria-label="Remove image">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
}

export const Group: Story = {
  render: (args) => (
    <AttachmentGroup className="max-w-xl">
      {[
        { name: "brief.docx", meta: "Word · 120 KB" },
        { name: "budget.xlsx", meta: "Excel · 48 KB" },
        { name: "notes.md", meta: "Markdown · 4 KB" },
        { name: "contract.pdf", meta: "PDF · 860 KB" },
      ].map((file) => (
        <Attachment key={file.name} {...args}>
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{file.name}</AttachmentTitle>
            <AttachmentDescription>{file.meta}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${file.name}`}>
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
}
