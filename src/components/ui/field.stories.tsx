import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { Checkbox } from "./checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "./field"
import { Input } from "./input"
import { RadioGroup, RadioGroupItem } from "./radio-group"
import { Switch } from "./switch"
import { Textarea } from "./textarea"

const meta = {
  title: "UI/Field",
  component: Field,
  tags: ["autodocs"],
  args: { orientation: "vertical" },
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field {...args}>
      <FieldLabel htmlFor="field-username">Username</FieldLabel>
      <Input id="field-username" placeholder="Max Leiter" />
      <FieldDescription>
        Choose a unique username for your account.
      </FieldDescription>
    </Field>
  ),
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = {
  render: (args) => (
    <Field {...args} data-invalid>
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <Input id="field-email" type="email" defaultValue="max@" aria-invalid />
      <FieldError>Enter a valid email address.</FieldError>
    </Field>
  ),
}

export const MultipleErrors: Story = {
  render: (args) => (
    <Field {...args} data-invalid>
      <FieldLabel htmlFor="field-password">Password</FieldLabel>
      <Input id="field-password" type="password" defaultValue="abc" aria-invalid />
      <FieldError
        errors={[
          { message: "Password must be at least 8 characters." },
          { message: "Password must contain a number." },
        ]}
      />
    </Field>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <Field {...args} data-disabled>
      <FieldLabel htmlFor="field-disabled">Workspace</FieldLabel>
      <Input id="field-disabled" defaultValue="acme-inc" disabled />
      <FieldDescription>Contact an admin to change this.</FieldDescription>
    </Field>
  ),
}

export const Horizontal: Story = {
  args: { orientation: "horizontal" },
  render: (args) => (
    <Field {...args}>
      <FieldContent>
        <FieldLabel htmlFor="field-2fa">Multi-factor authentication</FieldLabel>
        <FieldDescription>
          Enable multi-factor authentication to secure your account.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-2fa" />
    </Field>
  ),
}

export const CheckboxField: Story = {
  args: { orientation: "horizontal" },
  render: (args) => (
    <Field {...args}>
      <Checkbox id="field-terms" defaultChecked />
      <FieldLabel htmlFor="field-terms" className="font-normal">
        Accept terms and conditions
      </FieldLabel>
    </Field>
  ),
}

export const ChoiceCards: Story = {
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Compute Environment</FieldLegend>
      <FieldDescription>
        Select the compute environment for your cluster.
      </FieldDescription>
      <RadioGroup defaultValue="kubernetes">
        <FieldLabel htmlFor="field-kubernetes">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Kubernetes</FieldTitle>
              <FieldDescription>
                Run GPU workloads on a K8s configured cluster.
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="kubernetes" id="field-kubernetes" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="field-vm">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Virtual Machine</FieldTitle>
              <FieldDescription>
                Access a VM configured cluster to run GPU workloads.
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="vm" id="field-vm" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
}

export const Form: Story = {
  render: () => (
    <form onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Payment Method</FieldLegend>
          <FieldDescription>
            All transactions are secure and encrypted.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-card-name">Name on Card</FieldLabel>
              <Input id="field-card-name" placeholder="Evil Rabbit" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-card-number">Card Number</FieldLabel>
              <Input
                id="field-card-number"
                placeholder="1234 5678 9012 3456"
                required
              />
              <FieldDescription>
                Enter your 16-digit card number.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Billing Address</FieldLegend>
          <FieldDescription>
            The billing address associated with your payment method.
          </FieldDescription>
          <FieldGroup>
            <Field orientation="horizontal">
              <Checkbox id="field-same-address" defaultChecked />
              <FieldLabel htmlFor="field-same-address" className="font-normal">
                Same as shipping address
              </FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator>Optional</FieldSeparator>
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-comments">Comments</FieldLabel>
              <Textarea
                id="field-comments"
                placeholder="Add any additional comments"
                className="resize-none"
              />
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
          <Button variant="outline" type="button">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  ),
}
