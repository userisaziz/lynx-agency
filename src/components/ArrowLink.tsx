import type { ReactNode } from 'react';
import { Arrow } from './Arrow';

export function ArrowLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className ? `m-link ${className}` : 'm-link'} href={href}>
      {children}
      <Arrow />
    </a>
  );
}
