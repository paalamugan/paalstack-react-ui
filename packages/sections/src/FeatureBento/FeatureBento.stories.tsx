import type { Meta, StoryObj } from '@storybook/react';

import { FeatureBento } from './FeatureBento';

const meta = {
  title: 'Sections/FeatureBento',
  component: FeatureBento,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    eyebrow: 'Product',
    title: 'Everything the site team needs, nothing they do not',
    description: 'Each surface is one screen deep. If a task takes more than two taps, it does not ship.',
    features: [
      {
        title: 'Bookings that survive site reality',
        description:
          'Unit numbers, not ticket ids. Move a client between villas without losing the payment trail or the audit log.',
        wide: true,
        icon: <span className="text-lg font-semibold">01</span>,
      },
      {
        title: 'Invoices, generated',
        description: 'GST-ready invoices raised from the booking, not retyped into a spreadsheet.',
        icon: <span className="text-lg font-semibold">02</span>,
      },
      {
        title: 'Handover checklists',
        description: 'Snagging lists with photos, signed off on the phone before the client leaves.',
        icon: <span className="text-lg font-semibold">03</span>,
      },
      {
        title: 'Collections view',
        description: 'Who owes what, due in how many days, sorted by what threatens the month.',
        icon: <span className="text-lg font-semibold">04</span>,
      },
      {
        title: 'Role-based access',
        description: 'Site engineers see their jobs. Finance sees the ledger. Nobody sees everything.',
        icon: <span className="text-lg font-semibold">05</span>,
      },
    ],
  },
} satisfies Meta<typeof FeatureBento>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
