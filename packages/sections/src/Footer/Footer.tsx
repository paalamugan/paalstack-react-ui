import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  id?: string;
  brand: string;
  description?: string;
  columns: FooterColumn[];
  /** Newsletter capture. Omit it and the right-hand block disappears. */
  newsletter?: { title: string; description?: string; placeholder?: string; cta?: string };
  legal?: string;
  socials?: FooterLink[];
}

export const Footer = ({ id = 'footer', brand, description, columns, newsletter, legal, socials }: FooterProps) => (
  <footer id={id} className="w-full bg-background py-16">
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
        <div className="flex flex-col gap-3">
          <span className="text-lg font-semibold tracking-tight text-foreground">{brand}</span>
          {description ? <p className="max-w-sm text-sm leading-6 text-muted-foreground">{description}</p> : null}
          {socials?.length ? (
            <ul className="mt-2 flex gap-4">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <span className="text-xs font-semibold tracking-wide text-foreground uppercase">{column.title}</span>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {newsletter ? (
        <div className="flex flex-col gap-3 rounded-xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-foreground">{newsletter.title}</span>
            {newsletter.description ? (
              <span className="text-sm text-muted-foreground">{newsletter.description}</span>
            ) : null}
          </div>
          <form className="flex w-full gap-2 sm:w-auto">
            <Input
              type="email"
              name="email"
              required
              placeholder={newsletter.placeholder ?? 'you@company.com'}
              aria-label="Email address"
              className="sm:w-64"
            />
            <Button type="submit">{newsletter.cta ?? 'Subscribe'}</Button>
          </form>
        </div>
      ) : null}

      <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <span>{legal ?? `© ${new Date().getFullYear()} ${brand}. All rights reserved.`}</span>
        <span>Built with @paalstack/react-ui</span>
      </div>
    </div>
  </footer>
);
