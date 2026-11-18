import type { Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import { Geist, Geist_Mono } from 'next/font/google'
import { TooltipProvider } from '../src/components/ui/tooltip'

// Same fonts as src/app/layout.tsx. The variables go on <html> (not a story
// wrapper) so portalled content like dialogs and popovers picks them up too.
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })
document.documentElement.classList.add(geistSans.variable, geistMono.variable, 'antialiased')

const preview: Preview = {
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;