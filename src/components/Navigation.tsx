import { useEffect, useRef, useState } from 'react';
import { Arrow } from './Arrow';

const LINKS_A = [
  { href: '#templates', label: 'Templates' },
  { href: '#services', label: 'Services' },
  { href: '#industries', label: 'Industries' },
];

const LINKS_B = [
  { href: '#included', label: 'Included' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(open);
  const toggleRef = useRef<HTMLButtonElement>(null);
  openRef.current = open;

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      setSolid(y > 24);
      if (openRef.current) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 120) setHidden(false);
      else if (travel > 48) setHidden(true);
      else if (travel < -48) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);
  const className = ['nav', solid && 'is-solid', hidden && 'is-hidden', open && 'is-open'].filter(Boolean).join(' ');

  return (
    <header id="navigation" className={className} data-8b-section="navigation">
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__logo m-text-8" href="#opening" aria-label="Lynx Services, back to the top">
          Lynx Services
        </a>
        <div className="nav__menu" id="menu">
          <ul className="nav__list nav__list--a">
            {LINKS_A.map(link => (
              <li key={link.href}>
                <a className="nav__link" href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="nav__list nav__list--b">
            {LINKS_B.map(link => (
              <li key={link.href}>
                <a className="nav__link" href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="nav__link" href="#contact" onClick={close}>
                Start a project
                <Arrow />
              </a>
            </li>
          </ul>
        </div>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(value => !value)}
        >
          <span className="nav__toggle-label">{open ? 'Close' : 'Menu'}</span>
        </button>
      </nav>
    </header>
  );
}
