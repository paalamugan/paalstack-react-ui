import { fireEvent, render, screen, within } from '@testing-library/react';

import { Faq } from '../Faq/Faq';
import { FeatureBento } from '../FeatureBento/FeatureBento';
import { Footer } from '../Footer/Footer';
import { Hero } from '../Hero/Hero';
import { Pricing } from '../Pricing/Pricing';
import { Testimonials } from '../Testimonials/Testimonials';

/**
 * These are not snapshot tests. A section's job is to render its content where
 * the reader expects it, so each test asserts the thing a reader would notice:
 * the headline, the price with its cadence, the answer hiding behind a
 * question, the newsletter field actually being an email field.
 */
describe('sections', () => {
  it('hero renders the headline, both actions and the proof line', () => {
    render(
      <Hero
        eyebrow="Now in beta"
        title="Ship the operations software"
        description="One workspace."
        primaryAction={{ label: 'Start free trial', href: '#trial' }}
        secondaryAction={{ label: 'Book a walkthrough', href: '#demo' }}
        trustedBy={['Northline Builders', 'Kaveri Homes']}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Ship the operations software' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start free trial' })).toHaveAttribute('href', '#trial');
    expect(screen.getByRole('link', { name: 'Book a walkthrough' })).toHaveAttribute('href', '#demo');
    expect(screen.getByText('Northline Builders')).toBeInTheDocument();
    expect(screen.getByText('Now in beta')).toBeInTheDocument();
  });

  it('feature bento renders every feature and keeps the wide tile on its own row', () => {
    const { container } = render(
      <FeatureBento
        title="Features"
        features={[
          { title: 'Bookings', description: 'Unit numbers, not ticket ids.', wide: true },
          { title: 'Invoices', description: 'Raised from the booking.' },
        ]}
      />,
    );

    expect(screen.getByText('Bookings')).toBeInTheDocument();
    expect(screen.getByText('Invoices')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="card"]')).toHaveLength(2);
    expect(screen.getByText('Bookings').closest('[data-slot="card"]')).toHaveClass('sm:col-span-2');
  });

  it('pricing shows each price with its cadence and marks the featured plan once', () => {
    render(
      <Pricing
        title="Pricing"
        footnote="Excludes GST."
        plans={[
          { name: 'Starter', price: '₹2,999', cadence: 'month', description: 'One office.', features: ['Bookings'] },
          {
            name: 'Growth',
            price: '₹7,999',
            cadence: 'month',
            description: 'Several sites.',
            features: ['Unlimited projects'],
            featured: true,
            cta: { label: 'Start free trial', href: '#trial' },
          },
        ]}
      />,
    );

    expect(screen.getByText('₹2,999')).toBeInTheDocument();
    expect(screen.getByText('₹7,999')).toBeInTheDocument();
    expect(screen.getAllByText('/month')).toHaveLength(2);
    expect(screen.getAllByText('Most popular')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Start free trial' })).toHaveAttribute('href', '#trial');
    expect(screen.getByText('Excludes GST.')).toBeInTheDocument();
  });

  it('testimonials render the quote next to the name that said it', () => {
    render(
      <Testimonials
        title="Customers"
        testimonials={[
          { quote: 'It is one screen now.', name: 'Ranjani Iyer', role: 'Finance lead', initials: 'RI', rating: 5 },
        ]}
      />,
    );

    const quote = screen.getByText('“It is one screen now.”');
    expect(quote).toBeInTheDocument();
    expect(screen.getByText('Ranjani Iyer')).toBeInTheDocument();
    expect(screen.getByText('Finance lead')).toBeInTheDocument();
    expect(screen.getByLabelText('5 out of 5')).toBeInTheDocument();
  });

  it('faq opens the first answer by default and swaps when another question is clicked', () => {
    render(
      <Faq
        title="Questions"
        items={[
          { question: 'Can we move our bookings?', answer: 'Yes, during onboarding.' },
          { question: 'Does it work offline?', answer: 'It syncs when the signal returns.' },
        ]}
      />,
    );

    const firstTrigger = screen.getByRole('button', { name: /Can we move our bookings/ });
    const secondTrigger = screen.getByRole('button', { name: /Does it work offline/ });

    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Yes, during onboarding.')).toBeInTheDocument();

    fireEvent.click(secondTrigger);

    expect(secondTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('It syncs when the signal returns.')).toBeInTheDocument();
  });

  it('footer renders columns, socials and an email field in the newsletter form', () => {
    render(
      <Footer
        brand="PaalStack"
        description="Operations software for builders."
        socials={[{ label: 'GitHub', href: 'https://github.com/paalamugan' }]}
        columns={[{ title: 'Product', links: [{ label: 'Pricing', href: '#pricing' }] }]}
        newsletter={{ title: 'Ship notes', description: 'One email a month.' }}
        legal="© 2026 PaalStack."
      />,
    );

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Product')).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Pricing' })).toHaveAttribute('href', '#pricing');
    expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/paalamugan',
    );
    expect(within(footer).getByLabelText('Email address')).toHaveAttribute('type', 'email');
    expect(within(footer).getByRole('button', { name: 'Subscribe' })).toBeInTheDocument();
    expect(within(footer).getByText('© 2026 PaalStack.')).toBeInTheDocument();
  });
});
