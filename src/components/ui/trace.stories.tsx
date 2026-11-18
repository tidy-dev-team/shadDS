import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  CheckIcon,
  CircleAlertIcon,
  CircleDashedIcon,
  FileTextIcon,
  GlobeIcon,
  LoaderIcon,
  SearchIcon,
  TerminalIcon,
} from "lucide-react"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace"

const meta = {
  title: "UI/Trace",
  component: Trace,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Trace {...args}>
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>Searched the web for &quot;base ui toast&quot;</TraceTitle>
        <TraceDescription>8 results</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <GlobeIcon />
        </TraceIcon>
        <TraceTitle>Read base-ui.com/react/components/toast</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>Read src/components/ui/toast.tsx</TraceTitle>
        <TraceDescription>214 lines</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <LoaderIcon className="animate-spin" />
        </TraceIcon>
        <TraceTitle>Writing toast.stories.tsx</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <CircleDashedIcon />
        </TraceIcon>
        <TraceTitle>Run type check</TraceTitle>
      </TraceLine>
    </Trace>
  ),
} satisfies Meta<typeof Trace>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Statuses: Story = {
  render: (args) => (
    <Trace {...args}>
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Completed step</TraceTitle>
        <TraceDescription>1.2s</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <LoaderIcon className="animate-spin" />
        </TraceIcon>
        <TraceTitle>Running step</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <CircleDashedIcon />
        </TraceIcon>
        <TraceTitle>Pending step</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <CircleAlertIcon />
        </TraceIcon>
        <TraceTitle>Failed step</TraceTitle>
        <TraceDescription>exit code 1</TraceDescription>
      </TraceLine>
    </Trace>
  ),
}

export const Collapsible: Story = {
  render: (args) => (
    <Trace {...args}>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>Thought for 12 seconds</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          The user wants Storybook stories for the toast component. Toasts are
          fired through a toast manager, so the story needs a Toaster provider
          and a button that calls toast.add().
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran npx tsc --noEmit</TraceTitle>
            <TraceDescription>3.4s</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <pre className="font-mono text-xs">No errors found.</pre>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran npm test</TraceTitle>
            <TraceDescription>1 failed</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <pre className="font-mono text-xs">
            FAIL src/lib/format.test.ts{"\n"}  Expected &quot;1,000&quot; but
            received &quot;1000&quot;
          </pre>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
}

export const Links: Story = {
  render: (args) => (
    <Trace {...args}>
      <a href="#">
        <TraceLine>
          <TraceIcon>
            <GlobeIcon />
          </TraceIcon>
          <TraceTitle>Read ui.shadcn.com/docs/components/trace</TraceTitle>
        </TraceLine>
      </a>
      <button type="button">
        <TraceLine>
          <TraceIcon>
            <FileTextIcon />
          </TraceIcon>
          <TraceTitle>Opened package.json</TraceTitle>
        </TraceLine>
      </button>
    </Trace>
  ),
}
