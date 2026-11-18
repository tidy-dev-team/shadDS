import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"
import { fn } from "storybook/test"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "./input-otp"

// InputOTP's props are a union (render fn | children), which doesn't map well
// onto Storybook args, so the stories drive this small typed wrapper.
function InputOTPDemo({
  maxLength = 6,
  groups = [3, 3],
  disabled,
  invalid,
  pattern,
  defaultValue,
  onComplete,
}: {
  maxLength?: number
  /** Number of slots in each group; groups are split by a separator. */
  groups?: number[]
  disabled?: boolean
  invalid?: boolean
  pattern?: string
  defaultValue?: string
  onComplete?: (value: string) => void
}) {
  // input-otp has no uncontrolled defaultValue, so seed controlled state instead.
  const [value, setValue] = useState(defaultValue ?? "")
  const starts = groups.map((_, i) =>
    groups.slice(0, i).reduce((sum, size) => sum + size, 0)
  )

  return (
    <InputOTP
      maxLength={maxLength}
      disabled={disabled}
      pattern={pattern}
      value={value}
      onChange={setValue}
      onComplete={onComplete}
    >
      {groups.map((size, groupIndex) => {
        const start = starts[groupIndex]
        return [
          groupIndex > 0 && <InputOTPSeparator key={`sep-${groupIndex}`} />,
          <InputOTPGroup key={`group-${groupIndex}`}>
            {Array.from({ length: size }).map((_, index) => (
              <InputOTPSlot
                key={start + index}
                index={start + index}
                aria-invalid={invalid || undefined}
              />
            ))}
          </InputOTPGroup>,
        ]
      })}
    </InputOTP>
  )
}

const meta = {
  title: "UI/Input OTP",
  component: InputOTPDemo,
  tags: ["autodocs"],
  args: {
    maxLength: 6,
    groups: [3, 3],
    pattern: REGEXP_ONLY_DIGITS,
    onComplete: fn(),
  },
} satisfies Meta<typeof InputOTPDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SingleGroup: Story = { args: { groups: [6] } }

export const WithSeparators: Story = { args: { groups: [2, 2, 2] } }

export const FourDigits: Story = { args: { maxLength: 4, groups: [4] } }

export const AlphanumericPattern: Story = {
  args: { groups: [6], pattern: REGEXP_ONLY_DIGITS_AND_CHARS },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "123456" },
}

export const Invalid: Story = {
  args: { groups: [6], invalid: true, defaultValue: "000000" },
}
