import type { ReactNode } from 'react';
import { Arrow } from './Arrow';

export function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="m-btn" href={href}>
      <span className="m-btn__label">
        <span className="m-btn__face">{children}</span>
        <span className="m-btn__face m-btn__face--next" aria-hidden="true">
          {children}
        </span>
      </span>
      <span className="m-btn__icon" aria-hidden="true">
        <Arrow />
      </span>
    </a>
  );
}
