import { skillGroups } from '../data.js';
import Reveal from './Reveal.jsx';

const LEVEL_SCORE = {
  Strong: 4,
  Comfortable: 3,
  Familiar: 2,
  Learning: 1,
};

function DotStrength({ level }) {
  const score = LEVEL_SCORE[level] ?? 3;
  return (
    <span className="dot-strength" aria-label={`${level} skill level`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <span key={i} className={`dot-strength__dot${i < score ? ' is-filled' : ''}`} />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">skills</p>
          <h2>What I work with</h2>
          <p>Split across the stack — the interface, the server behind it, and the data underneath.</p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal delay={i * 100} className={`skills-card skills-card--${group.id}`} key={group.id}>
              <div className="skills-card__heading">
                <span className="skills-card__icon" aria-hidden="true" />
                <span className="skills-card__index">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{group.label}</h3>
              <p>{group.description}</p>
              <ul className="skills-card__list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <span className="skills-card__level">
                      <DotStrength level={item.level} />
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
