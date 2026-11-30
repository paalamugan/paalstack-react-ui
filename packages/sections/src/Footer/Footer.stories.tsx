import type { Meta, StoryObj } from '@storybook/react';

import { Footer } from './Footer';

const meta = {
  title: 'Sections/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    brand: 'PaalStack',
    description: 'Operations software for builders, run by people who have shipped buildings.',
    socials: [
      { label: 'GitHub', href: 'https://github.com/paalamugan' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/paalamugan' },
    ],
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Bookings', href: '#bookings' },
          { label: 'Invoicing', href: '#invoicing' },
          { label: 'Handovers', href: '#handovers' },
          { label: 'Pricing', href: '#pricing' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '#about' },
          { label: 'Customers', href: '#customers' },
          { label: 'Careers', href: '#careers' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Docs', href: '#docs' },
          { label: 'Changelog', href: '#changelog' },
          { label: 'Status', href: '#status' },
          { label: 'Contact', href: '#contact' },
        ],
      },
    ],
    newsletter: {
      title: 'Ship notes',
      description: 'One email a month on what changed and why.',
      placeholder: 'you@company.com',
      cta: 'Subscribe',
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
