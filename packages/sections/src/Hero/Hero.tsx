import type * as React from 'react';

import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';

import { Section } from '../shared/section';

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroProps {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /** Customer names shown under the buttons. Plain text on purpose: a wall of
   * grey logos reads as filler, six names read as proof. */
  trustedBy?: string[];
}

export const Hero = ({
  id = 'hero',
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  trustedBy,
}: HeroProps) => (
  <Section id={id} className="pt-24 sm:pt-32">
    <div className="flex flex-col items-center gap-6 text-center">
      {eyebrow ? (
        <Badge variant="secondary" className="gap-1.5">
          <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
          {eyebrow}
        </Badge>
      ) : null}

      <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h1>

      {description ? (
        <p className="max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg">{description}</p>
      ) : null}

      {primaryAction || secondaryAction ? (
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          {primaryAction ? (
            <Button asChild size="lg">
              <a href={primaryAction.href}>{primaryAction.label}</a>
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button asChild size="lg" variant="outline">
              <a href={secondaryAction.href}>{secondaryAction.label}</a>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>

    {trustedBy?.length ? (
      <div className="flex flex-col items-center gap-4 border-t border-border pt-8">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Trusted by teams at</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trustedBy.map((name) => (
            <li key={name} className="text-sm font-medium text-muted-foreground">
              {name}
            </li>
          ))}
        </ul>
      </div>
    ) : null}
  </Section>
);
