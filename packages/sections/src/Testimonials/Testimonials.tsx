import type * as React from 'react';

import { Card, CardContent, CardFooter } from '@/components/Card';

import { Section, SectionHeading } from '../shared/section';

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** One or two letters. Rendered in a circle when there is no avatar image. */
  initials: string;
  rating?: number;
}

export interface TestimonialsProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  testimonials: Testimonial[];
}

const StarIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4 text-warning">
    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
  </svg>
);

export const Testimonials = ({ id = 'testimonials', eyebrow, title, description, testimonials }: TestimonialsProps) => (
  <Section id={id}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} />

    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.name} className="justify-between">
          <CardContent className="flex flex-col gap-4">
            {testimonial.rating ? (
              <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5`}>
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <StarIcon key={index} />
                ))}
              </div>
            ) : null}
            <blockquote className="text-base leading-7 text-foreground">“{testimonial.quote}”</blockquote>
          </CardContent>

          <CardFooter className="gap-3">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
              aria-hidden="true"
            >
              {testimonial.initials}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">{testimonial.name}</span>
              <span className="text-xs text-muted-foreground">{testimonial.role}</span>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  </Section>
);
