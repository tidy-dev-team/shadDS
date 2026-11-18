import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { FileCodeIcon, TerminalIcon, TriangleAlertIcon } from "lucide-react"

import { useHighlightedCode } from "@/hooks/use-highlighted-code"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block"

const tsxCode = `import { Button } from "@/components/ui/button"

export function App() {
  return (
    <Button variant="outline" onClick={() => alert("Hello")}>
      Click me
    </Button>
  )
}`

function HighlightedCode({
  code,
  language,
  lineNumbers,
}: {
  code: string
  language: string
  lineNumbers?: boolean
}) {
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlockContent lineNumbers={lineNumbers}>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

const meta = {
  title: "UI/Code Block",
  component: CodeBlock,
  tags: ["autodocs"],
  args: { variant: "default", size: "default" },
  argTypes: {
    variant: { control: "select", options: ["default", "destructive"] },
    size: { control: "select", options: ["default", "sm"] },
  },
  render: (args) => (
    <CodeBlock {...args} className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          app.tsx
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={tsxCode} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <HighlightedCode code={tsxCode} language="tsx" />
    </CodeBlock>
  ),
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: "sm" } }

export const LineNumbers: Story = {
  render: (args) => (
    <CodeBlock {...args} className="max-w-xl">
      <HighlightedCode code={tsxCode} language="tsx" lineNumbers />
      <CodeBlockActions>
        <CodeBlockCopyButton value={tsxCode} />
      </CodeBlockActions>
    </CodeBlock>
  ),
}

export const PlainText: Story = {
  render: (args) => (
    <CodeBlock {...args} className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          Terminal
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value="npx shadcn@latest add code-block" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>npx shadcn@latest add code-block</CodeBlockContent>
    </CodeBlock>
  ),
}

export const Diff: Story = {
  render: (args) => (
    <CodeBlock {...args} className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          button.tsx
        </CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers startLine={12}>
        <CodeBlockLine>{"<Button"}</CodeBlockLine>
        <CodeBlockLine variant="removed">{'  variant="default"'}</CodeBlockLine>
        <CodeBlockLine variant="added">{'  variant="outline"'}</CodeBlockLine>
        <CodeBlockLine variant="highlighted">{'  size="sm"'}</CodeBlockLine>
        <CodeBlockLine>{">"}</CodeBlockLine>
        <CodeBlockLine>{"  Save changes"}</CodeBlockLine>
        <CodeBlockLine>{"</Button>"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  ),
}

export const Wrapped: Story = {
  render: (args) => (
    <CodeBlock {...args} className="max-w-sm">
      <CodeBlockContent wrap>
        {
          "This is a very long line of text that would normally scroll horizontally, but with wrap enabled it breaks onto multiple lines instead."
        }
      </CodeBlockContent>
    </CodeBlock>
  ),
}

export const Destructive: Story = {
  args: { variant: "destructive" },
  render: (args) => (
    <CodeBlock {...args} className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TriangleAlertIcon />
          Build failed
        </CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        {`Error: Cannot find module "@/components/ui/buton"
    at app/page.tsx:3:1`}
      </CodeBlockContent>
      <CodeBlockFooter>Exited with code 1</CodeBlockFooter>
    </CodeBlock>
  ),
}
