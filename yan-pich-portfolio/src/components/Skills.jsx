import { useState } from "react";
import { motion } from "framer-motion";
import {
  Atom,
  Braces,
  Code2,
  Coffee,
  Database,
  FileCode,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Leaf,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import {
  SPRING_NAV_PILL,
  VIEWPORT_ONCE,
  fadeInUp,
  staggerContainer,
  techWaveItem,
} from "../utils/animations";
import MotionCard from "./MotionCard";

const GROUP_ICONS = {
  Frontend: Code2,
  Backend: Server,
  "Database & Tools": Database,
};

const SKILL_ICONS = {
  "React.js": Atom,
  "JavaScript (ES6+)": Braces,
  "Tailwind CSS": Palette,
  "Ant Design": LayoutGrid,
  HTML5: FileCode,
  CSS3: Sparkles,
  Java: Coffee,
  "Spring Boot": Leaf,
  "Spring Security (JWT)": ShieldCheck,
  "JPA / Hibernate": Layers,
  "REST API": Globe,
  PHP: Terminal,
  MySQL: Database,
  Git: GitBranch,
  GitHub: Github,
  Postman: Send,
};

export default function Skills() {
  const { data } = usePortfolioData();
  const [activeGroup, setActiveGroup] = useState("All");
  const techStackGroups = data.techStackGroups || [];

  const visibleItems =
    activeGroup === "All"
      ? techStackGroups.flatMap((group) =>
          (group.items || []).map((item) => ({ ...item, category: group.category }))
        )
      : techStackGroups
          .filter((g) => g.category === activeGroup)
          .flatMap((group) =>
            (group.items || []).map((item) => ({ ...item, category: group.category }))
          );

  return (
    <section id="skills" className="relative py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
            Core Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tech Stack &amp; Tools
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#06070d]/85 p-1.5 backdrop-blur-md">
          {["All", ...techStackGroups.map((g) => g.category)].map((tab) => {
            const isActive = activeGroup === tab;
            const count =
              tab === "All"
                ? techStackGroups.reduce((acc, g) => acc + (g.items?.length || 0), 0)
                : techStackGroups.find((g) => g.category === tab)?.items?.length || 0;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveGroup(tab)}
                className={`relative rounded-[10px] px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#94a3b8] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={SPRING_NAV_PILL}
                    className="absolute inset-0 z-0 rounded-[10px] bg-[#ea580c] shadow-[0_0_24px_#ea580c73]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[0.7rem] ${
                      isActive ? "text-[#fed7aa]" : "text-[#64748b]"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6-Column Diagonal-Wave Grid */}
      <motion.div
        key={activeGroup}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        style={{ perspective: 1100 }}
      >
        {visibleItems.map((skill, index) => {
          const Icon = SKILL_ICONS[skill.name] || GROUP_ICONS[skill.category] || Wrench;
          return (
            <MotionCard
              key={`${skill.category}-${skill.name}`}
              variants={techWaveItem}
              custom={index}
              maxTilt={8.5}
              liftPx={-6}
            >
              <div className="flex min-h-[154px] flex-col items-center justify-center p-4 text-center">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f973164d] bg-[#ea580c1a] text-[#fb923c] transition-transform duration-200 group-hover:scale-110 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#f8fafc]">{skill.name}</h3>
                <span className="mt-1 font-mono text-[0.68rem] text-[#94a3b8]">{skill.tag}</span>
              </div>
            </MotionCard>
          );
        })}
      </motion.div>
    </section>
  );
}
