import type { Meta, StoryObj } from '@storybook/react';

import { Faq } from './Faq';

const meta = {
  title: 'Sections/Faq',
  component: Faq,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    eyebrow: 'Questions',
    title: 'The things buyers ask before signing',
    description: 'Straight answers, no discovery call required.',
    contact: { label: 'hello@paalstack.com', href: 'mailto:hello@paalstack.com' },
    items: [
      {
        question: 'Can we move our existing bookings across?',
        answer:
          'Yes. Send a CSV of bookings, units and payments and we import it during onboarding. Anything we cannot map cleanly we hand back as a list rather than guess.',
      },
      {
        question: 'Does it work on a phone on site?',
        answer:
          'Every screen is built mobile first. Snagging lists, photos and handover sign-off all run on a phone with a weak signal, and sync when the signal returns.',
      },
      {
        question: 'Who owns the data?',
        answer:
          'You do. Export bookings, invoices and audit logs at any time as CSV, and the Owned plan runs entirely on your infrastructure.',
      },
      {
        question: 'Is GST handled?',
        answer:
          'Invoices carry GST breakdowns per line, with HSN codes, and the ledger exports in the format your accountant already asks for.',
      },
      {
        question: 'What happens when we outgrow the plan?',
        answer:
          'Nothing breaks and nothing is deleted. You move up a plan and keep the same workspace, projects and history.',
      },
    ],
  },
} satisfies Meta<typeof Faq>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
