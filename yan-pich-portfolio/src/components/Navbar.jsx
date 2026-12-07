import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import { EXPO_OUT, SPRING_NAV_PILL } from "../utils/animations";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { data } = usePortfolioData();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.15, 0.4, 0.65],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* SVG Chromatic Displacement Filter for Liquid Glass Navbar */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute opacity-0"
      >
        <defs>
          <filter
            id="liquid-glass-filter"
            colorInterpolationFilters="sRGB"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.04"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#fdba74] shadow-[0_0_12px_rgba(249,115,22,0.65)]"
      />
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EXPO_OUT }}
        className="fixed inset-x-0 top-2.5 z-50 flex justify-center px-4 sm:px-5"
      >
      <nav
        aria-label="Primary Navigation"
        style={{
          backdropFilter: "url(#liquid-glass-filter) blur(14px) saturate(1.35) brightness(1.04)",
          WebkitBackdropFilter: "url(#liquid-glass-filter) blur(14px) saturate(1.35) brightness(1.04)",
        }}
        className="relative flex w-full max-w-[740px] items-center justify-between overflow-hidden rounded-full bg-[#07080ea6] px-3 py-1.5 shadow-[inset_0_1px_rgba(255,255,255,0.22),inset_0_-1px_rgba(255,255,255,0.06),inset_0_0_14px_3px_rgba(249,115,22,0.07),0_12px_40px_rgba(0,0,0,0.75)] md:w-auto md:justify-center md:gap-1 md:px-2"
      >
        {/* Liquid glass sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, transparent 42% 64%, rgba(255, 255, 255, 0.05) 100%)",
          }}
        />
        {/* Liquid glass gradient rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full p-[1.5px]"
          style={{
            background:
              "linear-gradient(150deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.05) 45%, rgba(234, 88, 12, 0.24) 68%, rgba(249, 115, 22, 0.42))",
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {/* Mobile Brand */}
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 font-display text-sm font-bold tracking-tight text-white md:hidden"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#f97316] shadow-[0_0_10px_#f97316]" />
          <span>{data.profile.name}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`relative rounded-full px-5 py-2.5 text-[0.95rem] font-bold transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#cbd5e1] hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={SPRING_NAV_PILL}
                    className="pointer-events-none absolute inset-0 z-0 rounded-full border border-[#fb923c80] bg-gradient-to-br from-[#ea580c] to-[#f97316] shadow-[inset_0_1px_rgba(255,255,255,0.28),0_0_22px_rgba(234,88,12,0.45)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ffffff24] bg-[#ffffff14] text-[#f8fafc] transition-all duration-200 hover:scale-105 hover:border-[#f9731680] hover:bg-[#ea580c29] hover:text-[#fb923c] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EXPO_OUT }}
            className="absolute inset-x-4 top-16 rounded-2xl border border-white/15 bg-[#06070df0] p-2 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#ea580c] to-[#f97316] text-white shadow-[0_0_18px_rgba(234,88,12,0.4)]"
                        : "text-[#cbd5e1] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
