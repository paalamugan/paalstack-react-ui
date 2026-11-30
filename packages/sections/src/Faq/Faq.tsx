import type * as React from 'react';

import { Accordion } from '@/components/Accordion';
import { Button } from '@/components/Button';

import { Section, SectionHeading } from '../shared/section';

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

export interface FaqProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  items: FaqItem[];
  /** Optional closing prompt under the answers. */
  contact?: { label: string; href: string; prompt?: string };
}

export const Faq = ({ id = 'faq', eyebrow, title, description, items, contact }: FaqProps) => (
  <Section id={id}>
    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div className="flex flex-col gap-4">
        <SectionHeading align="left" eyebrow={eyebrow} title={title} description={description} />
        {contact ? (
          <p className="text-sm text-muted-foreground">
            {contact.prompt ?? 'Still have a question?'}{' '}
            <Button asChild variant="link" className="h-auto p-0 text-sm">
              <a href={contact.href}>{contact.label}</a>
            </Button>
          </p>
        ) : null}
      </div>

      <Accordion
        type="single"
        defaultValue={items.length ? [`faq-${items[0]?.question}`] : undefined}
        items={items.map((item) => ({
          value: `faq-${item.question}`,
          title: <span className="text-base font-medium text-foreground">{item.question}</span>,
          content: <p className="pb-4 text-sm leading-7 text-muted-foreground">{item.answer}</p>,
        }))}
      />
    </div>
  </Section>
);
