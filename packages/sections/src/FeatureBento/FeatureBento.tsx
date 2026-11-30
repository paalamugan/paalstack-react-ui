import type * as React from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';

import { Section, SectionHeading } from '../shared/section';

export interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
  /** Give the tile two columns on large screens. Use on one or two features. */
  wide?: boolean;
}

export interface FeatureBentoProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  features: Feature[];
}

export const FeatureBento = ({ id = 'features', eyebrow, title, description, features }: FeatureBentoProps) => (
  <Section id={id}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} />

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <Card key={feature.title} className={feature.wide ? 'sm:col-span-2' : undefined}>
          <CardHeader>
            {feature.icon ? (
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {feature.icon}
              </div>
            ) : null}
            <CardTitle>{feature.title}</CardTitle>
            <CardDescription>{feature.description}</CardDescription>
          </CardHeader>
          {feature.wide ? (
            <CardContent>
              <div className="h-24 rounded-lg bg-muted" aria-hidden="true" />
            </CardContent>
          ) : null}
        </Card>
      ))}
    </div>
  </Section>
);
