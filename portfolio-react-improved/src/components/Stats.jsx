import { stats } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Stats() {
  return (
    <div className="stats-strip">
      <div className="container stats-strip__grid">
        {stats.map((s, i) => (
          <Reveal as="div" delay={i * 80} key={s.label} className="stats-strip__item">
            <span className="stats-strip__value">{s.value}</span>
            <span className="stats-strip__label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
