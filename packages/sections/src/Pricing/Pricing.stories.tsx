import type { Meta, StoryObj } from '@storybook/react';

import { Pricing } from './Pricing';

const meta = {
  title: 'Sections/Pricing',
  component: Pricing,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    eyebrow: 'Pricing',
    title: 'Priced per project office, not per seat',
    description: 'Add the whole team on day one. We charge for the office that owns the data.',
    footnote: 'All prices exclude GST. Cancel any month, export everything.',
    plans: [
      {
        name: 'Starter',
        price: '₹2,999',
        cadence: 'month',
        description: 'One office, up to five projects at a time.',
        features: ['Bookings and unit numbers', 'Invoice generation', 'Two team accounts', 'Email support'],
        cta: { label: 'Start free trial', href: '#trial' },
      },
      {
        name: 'Growth',
        price: '₹7,999',
        cadence: 'month',
        description: 'For offices running several sites and a finance desk.',
        featured: true,
        features: [
          'Everything in Starter',
          'Unlimited projects',
          'Collections view and ageing report',
          'Ten team accounts with roles',
          'Priority support, four hour response',
        ],
        cta: { label: 'Start free trial', href: '#trial' },
      },
      {
        name: 'Owned',
        price: 'Talk to us',
        description: 'Your infrastructure, your data residency, your audit requirements.',
        features: ['Everything in Growth', 'Self-hosted deployment', 'SSO and audit export', 'Named engineer'],
        cta: { label: 'Book a call', href: '#demo' },
      },
    ],
  },
} satisfies Meta<typeof Pricing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
