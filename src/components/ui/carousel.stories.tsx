import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Card, CardContent } from "./card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./carousel"

const slides = Array.from({ length: 5 }, (_, i) => i + 1)

const meta = {
  title: "UI/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  args: { orientation: "horizontal" },
  render: (args) => (
    <div className="px-12">
      <Carousel {...args} className="w-full max-w-xs">
        <CarouselContent>
          {slides.map((n) => (
            <CarouselItem key={n}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{n}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Loop: Story = { args: { opts: { loop: true } } }

export const MultipleItems: Story = {
  args: { opts: { align: "start" } },
  render: (args) => (
    <div className="px-12">
      <Carousel {...args} className="w-full max-w-sm">
        <CarouselContent>
          {slides.map((n) => (
            <CarouselItem key={n} className="basis-1/2 lg:basis-1/3">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{n}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}

export const Vertical: Story = {
  args: { orientation: "vertical", opts: { align: "start" } },
  render: (args) => (
    <div className="py-14">
      <Carousel {...args} className="w-full max-w-xs">
        <CarouselContent className="-mt-1 h-[200px]">
          {slides.map((n) => (
            <CarouselItem key={n} className="basis-1/2 pt-1">
              <Card>
                <CardContent className="flex items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{n}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}

function CarouselWithCounter() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) return
    const update = () => {
      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap() + 1)
    }
    update()
    api.on("select", update)
    api.on("reInit", update)
    return () => {
      api.off("select", update)
      api.off("reInit", update)
    }
  }, [api])

  return (
    <div className="px-12">
      <Carousel setApi={setApi} className="w-full max-w-xs">
        <CarouselContent>
          {slides.map((n) => (
            <CarouselItem key={n}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{n}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="py-2 text-center text-sm text-muted-foreground">
        Slide {current} of {count}
      </div>
    </div>
  )
}

export const WithApi: Story = { render: () => <CarouselWithCounter /> }
