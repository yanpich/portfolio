import { profile, stackStrip } from '../data.js';
import { motion } from 'framer-motion';

const descriptionWords = profile.summary.split(' ');

const revealUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.p
            className="eyebrow font-medium"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          >
            // full-stack web developer / open to work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          >
            Hi, I&apos;m {profile.name.split(' ')[0]} {profile.name.split(' ')[1]}
          </motion.h1>
          <motion.p
            className="hero__lede text-pretty"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.018, delayChildren: 0.32 }}
          >
            {descriptionWords.map((word, index) => (
              <motion.span key={`${word}-${index}`} variants={revealUp} className="mr-1 inline-block">
                {word}
              </motion.span>
            ))}
          </motion.p>

          <div className="hero__actions">
            <motion.a
              href="/cv/MyCV.pdf"
              download
              className="btn btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
              Download CV
            </motion.a>
            <a href="#projects" className="btn btn-ghost">
              View projects
            </a>
          </div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
        >
          <div className="hero__frame">
            <div className="hero__card-header">
              <div className="hero__card-label">
                <span className="hero__card-index">01</span>
                <span className="hero__card-kicker">Profile</span>
              </div>
              <span className="hero__card-status"><i /> Available</span>
            </div>
            <div className="hero__portrait">
              <img src="/image/image.png" alt={`${profile.name}, ${profile.role}`} />
              <span className="hero__portrait-mark">YP</span>
              <span className="hero__portrait-tag">Full-stack developer</span>
            </div>
            <div className="hero__frame-footer">
              <div>
                <span className="hero__frame-label">Hello, I&apos;m</span>
                <strong>{profile.name}</strong>
                <span>{profile.role}</span>
              </div>
              <span className="hero__frame-location">
                <span className="hero__frame-location-icon"><LocationIcon /></span>
                <span className="hero__frame-location-copy">
                  <small>Based in</small>
                  <strong>{profile.location}</strong>
                </span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="stack-strip">
        <span className="stack-strip__label">Current toolkit</span>
        <div className="stack-strip__track">
          {[0, 1].map((set) => (
            <div className="stack-strip__set" key={set} aria-hidden={set === 1}>
              {stackStrip.map((tech) => (
                <span key={`${set}-${tech}`} className="stack-strip__item">
                  <i />
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
