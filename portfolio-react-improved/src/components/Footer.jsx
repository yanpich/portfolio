import { navLinks, profile, socialLinks, stackStrip } from '../data.js';
import { SocialIcon } from './Contact.jsx';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand">
          <a href="#home" className="navbar__logo">
            <BrandMark />
            {profile.name}
          </a>
          <p>{profile.role} building end-to-end web applications across React, Java, Spring Boot and PHP.</p>
          <div className="footer__socials">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <SocialIcon kind={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick links</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Tech stack</h4>
          <div className="footer__stack">
            {stackStrip.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.role}</span>
        <div className="footer__bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
