import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

const items = [
  {
    value: "shipping",
    title: "What are your shipping options?",
    content:
      "We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders over $100.",
  },
  {
    value: "returns",
    title: "What is your return policy?",
    content:
      "Returns are accepted within 30 days of purchase. Items must be unused and in their original packaging. Refunds are processed within 5-7 business days.",
  },
  {
    value: "support",
    title: "How can I contact customer support?",
    content:
      "Reach us via email, live chat, or phone. Our support team is available Monday through Friday, 9am to 6pm EST.",
  },
]

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    defaultValue: ["shipping"],
    multiple: false,
  },
  render: (args) => (
    <Accordion {...args} className="max-w-md">
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Multiple: Story = {
  args: { multiple: true, defaultValue: ["shipping", "returns"] },
}

export const Collapsed: Story = {
  args: { defaultValue: [] },
}

export const DisabledItem: Story = {
  render: (args) => (
    <Accordion {...args} className="max-w-md">
      <AccordionItem value="shipping">
        <AccordionTrigger>{items[0].title}</AccordionTrigger>
        <AccordionContent>{items[0].content}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns" disabled>
        <AccordionTrigger>{items[1].title} (disabled)</AccordionTrigger>
        <AccordionContent>{items[1].content}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>{items[2].title}</AccordionTrigger>
        <AccordionContent>{items[2].content}</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}
