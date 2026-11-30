import type { Meta, StoryObj } from '@storybook/react';

import { Testimonials } from './Testimonials';

const meta = {
  title: 'Sections/Testimonials',
  component: Testimonials,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    eyebrow: 'Customers',
    title: 'Sixteen offices moved their bookings across in a quarter',
    description: 'The migration is the hard part. Here is what changed after it.',
    testimonials: [
      {
        quote:
          'We used to reconcile payments across three spreadsheets every Friday. It is one screen now, and the Friday meeting is fifteen minutes shorter.',
        name: 'Ranjani Iyer',
        role: 'Finance lead, Kaveri Homes',
        initials: 'RI',
        rating: 5,
      },
      {
        quote:
          'The unit number is the record. That sounds small until you have chased a handover for a villa whose ticket was filed under the wrong client.',
        name: 'Deepak Menon',
        role: 'Project head, Northline Builders',
        initials: 'DM',
        rating: 5,
      },
      {
        quote:
          'Set up took a weekend including the data import. Site engineers were raising snagging lists on their phones on the Monday.',
        name: 'Farah Qureshi',
        role: 'Operations, Aster Interiors',
        initials: 'FQ',
        rating: 4,
      },
    ],
  },
} satisfies Meta<typeof Testimonials>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
