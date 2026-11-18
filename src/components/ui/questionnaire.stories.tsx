import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire"

function SurveyQuestions() {
  return (
    <>
      <QuestionnaireItem name="role" required>
        <QuestionnaireTitle>What best describes your role?</QuestionnaireTitle>
        <QuestionnaireDescription>
          This helps us tailor the onboarding experience.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="engineer">Engineer</QuestionnaireChoice>
          <QuestionnaireChoice value="designer">Designer</QuestionnaireChoice>
          <QuestionnaireChoice value="product">Product manager</QuestionnaireChoice>
          <QuestionnaireChoice value="other">Other</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="features" multiple>
        <QuestionnaireTitle>Which features are you interested in?</QuestionnaireTitle>
        <QuestionnaireDescription>Select all that apply.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="components">
            Components
            <QuestionnaireChoiceDescription>
              Accessible, composable UI primitives.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="blocks">
            Blocks
            <QuestionnaireChoiceDescription>
              Pre-built sections for dashboards and marketing pages.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="themes">
            Themes
            <QuestionnaireChoiceDescription>
              Color and radius presets for your brand.
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="email">
        <QuestionnaireTitle>Where should we send updates?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Optional. We will never share your email.
        </QuestionnaireDescription>
        <QuestionnaireInput type="email" placeholder="you@example.com" />
        <QuestionnaireError />
      </QuestionnaireItem>
    </>
  )
}

function QuestionnaireDemo(
  props: Omit<React.ComponentProps<typeof Questionnaire>, "onSubmit">
) {
  const [submitted, setSubmitted] = React.useState<Record<string, string[]> | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const result: Record<string, string[]> = {}
    data.forEach((value, key) => {
      result[key] = [...(result[key] ?? []), String(value)]
    })
    setSubmitted(result)
  }

  if (submitted) {
    return (
      <div className="flex w-full max-w-md flex-col gap-4 text-sm">
        <p className="font-medium">Thanks for your answers!</p>
        <pre className="rounded-lg bg-muted p-3 text-xs">
          {JSON.stringify(submitted, null, 2)}
        </pre>
        <Button variant="outline" onClick={() => setSubmitted(null)}>
          Start over
        </Button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <Questionnaire {...props} onSubmit={handleSubmit}>
        <QuestionnaireProgress />
        <SurveyQuestions />
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  )
}

const meta = {
  title: "UI/Questionnaire",
  component: Questionnaire,
  tags: ["autodocs"],
} satisfies Meta<typeof Questionnaire>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <QuestionnaireDemo />,
}

export const LetterShortcuts: Story = {
  render: () => <QuestionnaireDemo shortcuts="letters" />,
}

export const NumberShortcuts: Story = {
  render: () => <QuestionnaireDemo shortcuts="numbers" />,
}

export const StartOnLastQuestion: Story = {
  render: () => <QuestionnaireDemo defaultItem="email" />,
}
