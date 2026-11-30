import type { Meta, StoryObj } from '@storybook/react';

import { Hero } from './Hero';

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    eyebrow: 'Now in public beta',
    title: 'Ship the operations software your team actually uses',
    description:
      'Bookings, invoices and site handovers in one workspace. Built for builders who are tired of stitching five tools together.',
    primaryAction: { label: 'Start free trial', href: '#pricing' },
    secondaryAction: { label: 'Book a walkthrough', href: '#demo' },
    trustedBy: ['Northline Builders', 'Kaveri Homes', 'Aster Interiors', 'Bluegate Realty', 'Meridian Works'],
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutProof: Story = {
  args: { trustedBy: [], eyebrow: undefined },
};
