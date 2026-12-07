import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data.js';
import BrandMark from './BrandMark.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    function onScroll() {
      setScrolled(window.scrollY > 12);
      const pos = window.scrollY + 120;
      let current = active;
      sections.forEach((section) => {
        if (pos >= section.offsetTop && pos < section.offsetTop + section.offsetHeight) {
          current = section.id;
        }
      });
      setActive(current);
    }

    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__logo" onClick={() => setOpen(false)}>
            <BrandMark />
            {profile.name}
          </a>

          <nav className="navbar__links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href.slice(1) ? 'is-active' : ''}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="/cv/MyCV.pdf" download className="btn btn-ghost navbar__cta">
            Resume
          </a>

          <button
            className="navbar__toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav aria-label="Mobile">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="/cv/MyCV.pdf" download className="btn btn-primary" onClick={() => setOpen(false)}>
          Download resume
        </a>
      </div>
    </>
  );
}
