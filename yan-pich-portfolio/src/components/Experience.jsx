import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Languages } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import {
  VIEWPORT_ONCE,
  eduCardReveal,
  fadeInUp,
  statCardReveal,
  staggerContainer,
  workCardSlide,
} from "../utils/animations";
import MotionCard from "./MotionCard";

function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const str = String(value ?? "");
    const match = str.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match || !inView) {
      setDisplay(str);
      return;
    }

    const targetNum = parseFloat(match[1]);
    const suffix = match[2] || "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(str);
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const startTime = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      // power2.out easing matching reference site setupStatsCounter
      const eased = 1 - Math.pow(1 - t, 2);
      const current = targetNum * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      setDisplay(`${formatted}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(str);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, inView]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export default function Experience() {
  const { data } = usePortfolioData();
  const { education, profile, workExperience, stats } = data;

  return (
    <section id="experience" className="relative py-20">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mb-10"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
          Background &amp; Track Record
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience &amp; Education
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Education Column */}
        <div>
          <div className="mb-5 flex items-center gap-2.5 text-[#f8fafc]">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold">Education &amp; Languages</h3>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-4"
            style={{ perspective: 1100 }}
          >
            {education.map((edu, index) => (
              <MotionCard
                key={edu.id ?? `${edu.degree}-${index}`}
                variants={eduCardReveal}
                custom={index}
                maxTilt={4.5}
                liftPx={-4}
                leftAccentBar
              >
                <div className="p-5 pl-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#fb923c]">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-[#f973164d] bg-[#ea580c1a] px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#fed7aa]">
                      {edu.highlight}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#f8fafc]">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-[#cbd5e1]">{edu.institution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">{edu.details}</p>
                </div>
              </MotionCard>
            ))}

            {/* Languages Card */}
            <MotionCard
              variants={eduCardReveal}
              custom={education.length}
              maxTilt={4.5}
              liftPx={-4}
              leftAccentBar
            >
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 pl-6">
                <div className="flex items-center gap-2.5">
                  <Languages className="h-4 w-4 text-[#f97316]" />
                  <span className="font-display text-base font-bold text-[#f8fafc]">Languages</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(profile.languages || []).map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-[#e2e8f0]"
                    >
                      {lang.name} · <span className="text-[#fb923c]">{lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            </MotionCard>
          </motion.div>
        </div>

        {/* Work Experience Column */}
        <div>
          <div className="mb-5 flex items-center gap-2.5 text-[#f8fafc]">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1f] text-[#fb923c]">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold">Work Experience</h3>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-4"
            style={{ perspective: 1100 }}
          >
            {workExperience.map((job, index) => (
              <MotionCard
                key={job.id ?? `${job.role}-${index}`}
                variants={workCardSlide}
                custom={index}
                maxTilt={4.5}
                liftPx={-4}
                sheenSweep
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                      {job.company}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[0.7rem] text-[#cbd5e1]">
                      {job.duration}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#f8fafc]">{job.role}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">{job.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(job.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[0.7rem] text-[#cbd5e1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionCard>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 4-Card Stats Strip with clip-path reveal, count-up & liquid-metal borders */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <MotionCard
            key={stat.id ?? `${stat.label}-${index}`}
            variants={statCardReveal}
            custom={index}
            maxTilt={6.5}
            liftPx={-5}
            liquidMetal={index >= 2}
          >
            <div
              className="relative flex min-h-[136px] flex-col justify-between overflow-hidden p-5 sm:p-6"
              style={{
                background:
                  "radial-gradient(at 100% 100%, rgba(234, 88, 12, 0.14), transparent 60%)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-1 select-none font-display text-6xl font-black tracking-tighter text-white/[0.035] transition-transform duration-500 group-hover:scale-105 group-hover:text-[#f97316]/[0.07]"
              >
                {stat.value}
              </span>
              <span className="relative z-10 font-display text-3xl font-extrabold tracking-tight text-[#f97316] sm:text-4xl">
                <AnimatedStatValue value={stat.value} />
              </span>
              <span className="relative z-10 mt-2 text-xs font-medium uppercase tracking-wider text-[#94a3b8]">
                {stat.label}
              </span>
            </div>
          </MotionCard>
        ))}
      </motion.div>
    </section>
  );
}
