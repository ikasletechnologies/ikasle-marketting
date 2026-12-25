import React from 'react';
import { ROUTES } from '../../../routes';

export interface SectionLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  /** App section name, as used in ROUTES. */
  section: string;
  onOpen?: () => void;
}

/** Opens an app section in place, but stays a real <a href> so crawlers and new-tab clicks can follow it. */
export const SectionLink: React.FC<SectionLinkProps> = ({ section, onOpen, children, ...rest }) => (
  <a
    {...rest}
    href={ROUTES[section]}
    onClick={(event) => {
      event.stopPropagation(); // Some links sit inside clickable cards.
      if (!onOpen || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onOpen();
    }}
  >
    {children}
  </a>
);

export default SectionLink;
