import type * as React from 'react';

import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/Card';

import { Section, SectionHeading } from '../shared/section';

export interface PricingPlan {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta?: { label: string; href: string };
  /** Highlight this plan: primary ring, a badge and a solid button. */
  featured?: boolean;
}

export interface PricingProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  plans: PricingPlan[];
  footnote?: string;
}

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary">
    <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Pricing = ({ id = 'pricing', eyebrow, title, description, plans, footnote }: PricingProps) => (
  <Section id={id} muted>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} />

    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) => (
        <Card key={plan.name} className={plan.featured ? 'ring-2 ring-primary' : undefined}>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{plan.name}</CardTitle>
              {plan.featured ? <Badge variant="primary">Most popular</Badge> : null}
            </div>
            <CardDescription>{plan.description}</CardDescription>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight text-foreground">{plan.price}</span>
              {plan.cadence ? <span className="text-sm text-muted-foreground">/{plan.cadence}</span> : null}
            </p>
          </CardHeader>

          <CardContent>
            <ul className="flex flex-col gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5 text-sm text-muted-foreground">
                  <CheckIcon />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          {plan.cta ? (
            <CardFooter>
              <Button asChild className="w-full" variant={plan.featured ? 'default' : 'outline'}>
                <a href={plan.cta.href}>{plan.cta.label}</a>
              </Button>
            </CardFooter>
          ) : null}
        </Card>
      ))}
    </div>

    {footnote ? <p className="text-center text-sm text-muted-foreground">{footnote}</p> : null}
  </Section>
);
