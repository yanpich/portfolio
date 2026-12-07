import { education, languages, workApproach } from '../data.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">about</p>
          <h2>Background</h2>
          <p>A quick look at where I studied, what I speak, and how I work with others.</p>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={0} className="about-card about-card--education">
            <div className="about-card__head">
              <div className="about-card__icon"><CapIcon /></div>
              <span className="about-card__index">01</span>
            </div>
            <h3>Education</h3>
            {education.map((e) => (
              <div className="about-card__row" key={e.school}>
                <strong>{e.school}</strong>
                <span className="about-card__meta">{e.period}</span>
                <p>{e.detail}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={100} className="about-card about-card--languages">
            <div className="about-card__head">
              <div className="about-card__icon"><GlobeSmallIcon /></div>
              <span className="about-card__index">02</span>
            </div>
            <h3>Languages</h3>
            {languages.map((l) => (
              <div className="about-card__row about-card__row--split" key={l.name}>
                <strong>{l.name}</strong>
                <span className="about-card__meta">{l.level}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={200} className="about-card about-card--work">
            <div className="about-card__head">
              <div className="about-card__icon"><SparkIcon /></div>
              <span className="about-card__index">03</span>
            </div>
            <h3>How I work</h3>
            <p className="about-card__intro">Clear communication, thoughtful execution, and steady improvement.</p>
            <ul className="about-card__list">
              {workApproach.map((item, i) => (
                <li key={item.title}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="M6 10.5V16c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5.5" />
    </svg>
  );
}

function GlobeSmallIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
  );
}
