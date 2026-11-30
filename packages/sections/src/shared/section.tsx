import type * as React from 'react';

/**
 * `cx` rather than the library's `cn`: every file here is copied out of this
 * repository verbatim, and a section should not need an internal helper to
 * compile once it lands in a client project.
 */
export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  /** Tint the band with the muted surface so consecutive sections separate. */
  muted?: boolean;
}

export const Section = ({ id, muted = false, className, children, ...props }: SectionProps) => (
  <section
    id={id}
    className={cx('w-full border-b border-border py-20 sm:py-24', muted && 'bg-muted', className)}
    {...props}
  >
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 lg:px-8">{children}</div>
  </section>
);

export interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading = ({ eyebrow, title, description, align = 'center', className }: SectionHeadingProps) => (
  <div
    className={cx(
      'flex flex-col gap-4',
      align === 'center' ? 'items-center text-center' : 'items-start text-left',
      className,
    )}
  >
    {eyebrow ? <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{eyebrow}</p> : null}
    <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
    {description ? <p className="max-w-2xl text-base leading-7 text-muted-foreground">{description}</p> : null}
  </div>
);
