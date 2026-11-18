import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { fn } from "storybook/test"

import { Label } from "./label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
]

const timezones = {
  "North America": [
    { label: "Eastern Standard Time (EST)", value: "est" },
    { label: "Central Standard Time (CST)", value: "cst" },
    { label: "Mountain Standard Time (MST)", value: "mst" },
    { label: "Pacific Standard Time (PST)", value: "pst" },
  ],
  "Europe & Africa": [
    { label: "Greenwich Mean Time (GMT)", value: "gmt" },
    { label: "Central European Time (CET)", value: "cet" },
    { label: "Eastern European Time (EET)", value: "eet" },
    { label: "Central Africa Time (CAT)", value: "cat" },
  ],
  Asia: [
    { label: "India Standard Time (IST)", value: "ist" },
    { label: "China Standard Time (CST)", value: "cst_china" },
    { label: "Japan Standard Time (JST)", value: "jst" },
    { label: "Korea Standard Time (KST)", value: "kst" },
  ],
}

const allTimezones = Object.values(timezones).flat()

const meta = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
  args: { onValueChange: fn() },
  render: (args) => (
    <Select {...args} items={fruits}>
      <SelectTrigger className="w-45">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDefaultValue: Story = { args: { defaultValue: "banana" } }

export const Disabled: Story = { args: { disabled: true } }

export const Small: Story = {
  render: (args) => (
    <Select {...args} items={fruits}>
      <SelectTrigger size="sm" className="w-40">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit.value} value={fruit.value}>
            {fruit.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
}

export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label>Fruit</Label>
      <Select {...args} items={fruits}>
        <SelectTrigger aria-invalid className="w-45">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-sm text-destructive">Please select a fruit.</p>
    </div>
  ),
}

export const Scrollable: Story = {
  render: (args) => (
    <Select {...args} items={allTimezones}>
      <SelectTrigger className="w-70">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(timezones).map(([group, items], index) => (
          <SelectGroup key={group}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel>{group}</SelectLabel>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  ),
}
