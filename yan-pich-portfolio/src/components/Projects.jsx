import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import {
  SPRING_NAV_PILL,
  VIEWPORT_ONCE,
  fadeInUp,
  modalBackdrop,
  modalPanel,
} from "../utils/animations";
import CardCableCarousel from "./CardCableCarousel";

const CATEGORIES = ["All", "Frontend", "Backend", "Full-Stack"];

export default function Projects() {
  const { data } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = data.projects || [];
  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
            Selected Work · Drag, Swipe or Click
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#06070d]/85 p-1.5 backdrop-blur-md">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#94a3b8] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={SPRING_NAV_PILL}
                    className="absolute inset-0 z-0 rounded-[10px] bg-[#ea580c] shadow-[0_0_24px_#ea580c73]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Infinite-Loop Glassmorphism Carousel with Dynamic SVG Cable Connectors */}
      <CardCableCarousel
        key={activeCategory}
        items={filtered}
        onOpenDetails={setSelectedProject}
      />

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-[#f973164d] bg-[#070910] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#cbd5e1] transition-colors hover:border-[#f97316] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                {selectedProject.role} · {selectedProject.duration}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                {selectedProject.details}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {(selectedProject.stack || []).map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-[#f973164d] bg-[#ea580c1a] px-3 py-1 font-mono text-xs text-[#fed7aa]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {selectedProject.codeUrl && (
                  <a
                    href={selectedProject.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f9731680]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_#ea580c66] transition-colors hover:bg-[#f97316]"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
