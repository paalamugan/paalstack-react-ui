import * as React from 'react';

import { render, screen } from '@testing-library/react';

import { PopoverAnchor, PopoverContent, PopoverRoot, PopoverTrigger } from './Popover';

/**
 * jsdom has no layout engine, so Base UI cannot compute a position here and
 * asserting coordinates would be fiction. What is worth pinning is the wiring:
 * the anchor renders as a real node carrying the shadcn slot name, the popover
 * still opens when the anchor is the reference instead of the trigger, and the
 * ref reaches the element so a caller can measure it.
 */
describe('PopoverAnchor', () => {
  it('renders the shadcn anchor slot around its children', () => {
    const { container } = render(
      <PopoverRoot defaultOpen>
        <PopoverAnchor>Anchor</PopoverAnchor>
        <PopoverContent>Content</PopoverContent>
      </PopoverRoot>,
    );

    const anchor = container.querySelector('[data-slot="popover-anchor"]');

    expect(anchor).not.toBeNull();
    expect(anchor).toHaveTextContent('Anchor');
  });

  it('still opens the popover when an anchor is the reference', () => {
    render(
      <PopoverRoot defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverAnchor>Anchor</PopoverAnchor>
        <PopoverContent>Content</PopoverContent>
      </PopoverRoot>,
    );

    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards its ref so a caller can measure the anchor', () => {
    const ref = React.createRef<HTMLDivElement>();

    render(
      <PopoverRoot>
        <PopoverAnchor ref={ref}>Anchor</PopoverAnchor>
      </PopoverRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-slot', 'popover-anchor');
  });
});
