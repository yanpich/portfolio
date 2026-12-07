import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const goTo = useCallback((i) => {
    setIndex(((i % projects.length) + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(timerRef.current);
  }, [index, goTo]);

  function pause() {
    clearInterval(timerRef.current);
  }

  function resume() {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => goTo(index + 1), 6000);
  }

  return (
    <section id="projects">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">projects</p>
          <h2>Project experience</h2>
          <p>Four projects spanning Java and Spring backends, a secured REST API, and full stack web applications.</p>
        </Reveal>
      </div>

      <Reveal className="carousel" onMouseEnter={pause} onMouseLeave={resume}>
        <div
          className="carousel__track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {projects.map((p, projectIndex) => (
            <div className="carousel__slide" key={p.id}>
              <div className="project-card">
                <div className="project-card__topline">
                  <span>Selected project</span>
                  <span>{String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                </div>
                <div className="project-card__header">
                  <h3>{p.name}</h3>
                  <div className="project-card__tech">
                    {p.tech.map((t) => (
                      <span key={t} className="pill">{t}</span>
                    ))}
                  </div>
                </div>
                <p className="project-card__desc">{p.description}</p>
                <ul className="project-card__features">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a href={p.link.url} target="_blank" rel="noopener noreferrer" className="project-card__link">
                  {p.link.icon === 'github' ? <GithubIcon /> : <GlobeIcon />}
                  <span>{p.link.label}</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel__controls container">
          <button aria-label="Previous project" onClick={() => goTo(index - 1)}>
            <ArrowIcon flip />
          </button>

          <div className="carousel__center">
            <span className="carousel__counter">
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <span> / {String(projects.length).padStart(2, '0')}</span>
            </span>
            <div className="carousel__dots">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  className={i === index ? 'is-active' : ''}
                  aria-label={`Show ${p.name}`}
                  onClick={() => goTo(i)}
                >
                  {i === index && <span className="carousel__dot-fill" key={index} />}
                </button>
              ))}
            </div>
          </div>

          <button aria-label="Next project" onClick={() => goTo(index + 1)}>
            <ArrowIcon />
          </button>
        </div>
      </Reveal>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.6.24 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.5 2.7 3.8 6 3.8 9.5s-1.3 6.8-3.8 9.5c-2.5-2.7-3.8-6-3.8-9.5S9.5 5.2 12 2.5Z" />
    </svg>
  );
}

function ArrowIcon({ flip }) {
  return (
    <svg
      width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      style={{ transform: flip ? 'rotate(180deg)' : 'none' }} aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
