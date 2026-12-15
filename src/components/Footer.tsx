import type { CSSProperties } from 'react';
import { EMAIL, PHONE } from '../data/contact';

const COLUMNS = [
  {
    title: 'Library',
    links: [
      { href: '#templates', label: 'All 25 designs' },
      { href: '#industries', label: 'Trades we cover' },
      { href: '#included', label: 'What is included' },
    ],
  },
  {
    title: 'Services',
    links: [
      { href: '#services', label: 'Template build' },
      { href: '#services', label: 'Custom design' },
      { href: '#services', label: 'Launch and handover' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { href: `tel:${PHONE}`, label: PHONE },
      { href: `mailto:${EMAIL}`, label: 'Email us' },
      { href: '#faq', label: 'Questions' },
    ],
  },
];

export function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__panel u-panel">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="m-text-7 footer__small">
              Lynx Services builds and launches websites from a library of 25 ready-made designs. Call {PHONE} or write to {EMAIL}.
            </p>
          </div>
          {COLUMNS.map(column => (
            <div key={column.title} className="footer__col">
              <p className="m-text-5">{column.title}</p>
              <ul>
                {column.links.map(link => (
                  <li key={link.label}>
                    <a className="m-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="m-text-8 footer__mark" style={{ '--len': 13 } as CSSProperties} data-8b-motion="lines" data-8b-split="lines">
          Lynx Services
        </p>
        <div className="footer__legal">
          <p className="m-text-5">
            © 2026 Lynx Services · Templates by{' '}
            <a href="https://8b.com/" style={{ color: 'inherit' }} data-8b-credit>
              8B
            </a>
            , MIT licensed
          </p>
          <a className="m-link" href="#templates">
            Browse the library
          </a>
        </div>
      </div>
    </footer>
  );
}
