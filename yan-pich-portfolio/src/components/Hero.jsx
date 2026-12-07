import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, MapPin, Phone } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";
import { buttonMotionProps, textReveal } from "../utils/animations";
import StaffCard from "./StaffCard";

export default function Hero() {
  const { data } = usePortfolioData();
  const { profile, staffCard } = data;
  const roles = profile.typewriterRoles?.length ? profile.typewriterRoles : [profile.role];

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const safeIdx = roleIndex % roles.length;
    const current = roles[safeIdx] || "";

    const timer = setTimeout(
      () => {
        if (!isDeleting && typedText.length < current.length) {
          setTypedText(current.slice(0, typedText.length + 1));
        } else if (!isDeleting && typedText.length === current.length) {
          setIsDeleting(true);
        } else if (isDeleting && typedText.length > 0) {
          setTypedText(current.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      isDeleting ? 36 : typedText.length === current.length ? 1650 : 65
    );

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center pt-24 pb-16 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        {/* Left Text Column */}
        <div className="z-10 flex flex-col items-start">
          <motion.div
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.04}
            className="mb-4 flex flex-wrap items-center gap-2.5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f973164d] bg-[#ea580c1a] px-3.5 py-1.5 font-mono text-xs font-medium text-[#fed7aa]">
              <MapPin className="h-3.5 w-3.5 text-[#f97316]" />
              <span>{profile.location}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4ade8040] bg-[#4ade8012] px-3 py-1.5 font-mono text-xs font-medium text-[#86efac]">
              <span className="animate-wip-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
              <span>{staffCard?.status || "Available"} for projects</span>
            </div>
          </motion.div>

          <motion.h1
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="font-display text-[clamp(2.75rem,6vw,4.7rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
          >
            <span className="bg-gradient-to-br from-[#ea580c] via-[#f97316] to-[#fdba74] bg-clip-text text-transparent">
              {profile.name}
            </span>
            <br />
            <span className="text-white">{profile.role}</span>
          </motion.h1>

          {/* Cycling Typewriter */}
          <motion.div
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="mt-5 flex min-h-[2rem] items-center gap-1 font-sans text-[clamp(1.08rem,2.4vw,1.35rem)] font-medium tracking-[0.02em] text-[#fed7aa]"
          >
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink inline-block h-5 w-[2px] bg-[#f97316]"
            />
          </motion.div>

          <motion.p
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.26}
            className="mt-5 max-w-[560px] text-[clamp(0.96rem,1.8vw,1.06rem)] font-light leading-[1.75] text-[#94a3b8]"
          >
            {profile.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.34}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              {...buttonMotionProps}
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#ea580c] px-[26px] py-[13px] text-[0.92rem] font-semibold text-white shadow-[0_0_26px_#ea580c66] transition-colors duration-200 hover:bg-[#f97316] hover:shadow-[0_0_36px_#f9731699]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              href="#contact"
              {...buttonMotionProps}
              className="inline-flex items-center gap-2 rounded-[14px] border border-[#ffffff21] bg-[#ffffff0a] px-6 py-[13px] text-[0.92rem] font-semibold text-[#f8fafc] backdrop-blur-md transition-colors duration-200 hover:border-[#f9731680] hover:bg-[#ea580c24]"
            >
              <span>Contact Me</span>
            </motion.a>
          </motion.div>

          {/* FIND ME Quick Links */}
          <motion.div
            variants={textReveal}
            initial="hidden"
            animate="visible"
            custom={0.42}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#94a3b8]">
              Find Me
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#ffffff1a] bg-[#ffffff0a] text-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#ea580c] hover:text-white hover:shadow-[0_0_18px_#ea580c73]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#ffffff1a] bg-[#ffffff0a] text-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#ea580c] hover:text-white hover:shadow-[0_0_18px_#ea580c73]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.phoneHref}
              aria-label="Phone"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#ffffff1a] bg-[#ffffff0a] text-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#ea580c] hover:text-white hover:shadow-[0_0_18px_#ea580c73]"
            >
              <Phone className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Interactive Single Hanging ID Badge */}
        <StaffCard />
      </div>
    </section>
  );
}
