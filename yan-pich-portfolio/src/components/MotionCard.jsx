import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { EXPO_OUT, SPRING_TILT } from "../utils/animations";

/**
 * Shared 60fps Dark Obsidian + Royal Orange Glassmorphism card matching nelkuadjo.vercel.app:
 * - Forwards Framer Motion `variants` & `custom` for block-specific choreographies
 *   (education fold-down, work HUD slide, stat clip-path wipe, tech diagonal flip-wave)
 * - Falls back to hardware-accelerated scroll-linked entrance when no `variants` are passed
 * - Smooth damped 3D perspective tilt + cursor-tracking conic BorderGlow + specular glare
 */
export default function MotionCard({
  children,
  className = "",
  innerClassName = "",
  variants,
  custom,
  maxTilt = 6,
  liftPx = -5,
  liquidMetal = false,
  sheenSweep = false,
  leftAccentBar = false,
  scrollLinked = true,
}) {
  const outerRef = useRef(null);
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [hovered, setHovered] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(45);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  // Scroll-linked entrance progress (used when caller doesn't pass explicit Framer Motion variants)
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start 98%", "start 66%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.5,
  });

  const scrollOpacity = useTransform(smoothProgress, [0, 0.72, 1], [0, 0.9, 1]);
  const scrollY = useTransform(smoothProgress, [0, 1], [34, 0]);
  const scrollScale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const scrollRotateX = useTransform(smoothProgress, [0, 1], [11, 0]);

  // 3D cursor tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const hoverRotateX = useSpring(
    useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]),
    SPRING_TILT
  );
  const hoverRotateY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]),
    SPRING_TILT
  );

  const hasVariants = Boolean(variants) && !prefersReducedMotion;
  const useScrollEffects = !variants && scrollLinked && !prefersReducedMotion;

  const combinedRotateX = useTransform(
    [scrollRotateX, hoverRotateX],
    ([s, h]) => (useScrollEffects ? s + h : h)
  );

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    mx.set(nx);
    my.set(ny);
    setGlarePos({ x: (nx + 0.5) * 100, y: (ny + 0.5) * 100 });
    setCursorAngle((Math.atan2(ny, nx) * 180) / Math.PI + 90);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={outerRef}
      variants={hasVariants ? variants : undefined}
      custom={hasVariants ? custom : undefined}
      style={{ perspective: 1100, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      <motion.div
        style={
          useScrollEffects
            ? {
                opacity: scrollOpacity,
                y: scrollY,
                scale: scrollScale,
                transformStyle: "preserve-3d",
              }
            : { transformStyle: "preserve-3d" }
        }
        className="h-full will-change-transform"
      >
        <motion.div
          ref={cardRef}
          onPointerEnter={() => setHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          whileHover={
            prefersReducedMotion
              ? undefined
              : { y: liftPx, transition: { duration: 0.25, ease: EXPO_OUT } }
          }
          style={{
            transformStyle: "preserve-3d",
            rotateX: combinedRotateX,
            rotateY: prefersReducedMotion ? 0 : hoverRotateY,
          }}
          className={`group relative h-full rounded-[18px] will-change-transform ${
            liquidMetal ? "liquid-metal-ring p-[1.5px]" : ""
          }`}
        >
          {/* Base 1px Luminous Border (Dark Obsidian + Royal Orange) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 0.95 : 0.72,
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(251,146,60,0.28) 22%, rgba(255,255,255,0.06) 52%, rgba(234,88,12,0.34) 86%, rgba(249,115,22,0.45) 100%)",
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              padding: "1px",
            }}
          />

          {/* Interactive Hover Conic Edge-Light Intensifier (nelkuadjo.vercel.app BorderGlow) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `conic-gradient(from ${cursorAngle}deg at 50% 50%, rgba(253,186,116,0.92), rgba(249,115,22,0.88) 18%, transparent 36%, transparent 72%, rgba(234,88,12,0.75) 90%, rgba(255,255,255,0.85))`,
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              padding: "1px",
            }}
          />

          {/* Deep Obsidian Frosted Glass Surface */}
          <div
            style={{
              background:
                "radial-gradient(at 100% 100%, rgba(234, 88, 12, 0.11), transparent 55%), linear-gradient(145deg, rgba(16, 18, 28, 0.68) 0%, rgba(7, 9, 15, 0.88) 60%, rgba(3, 4, 8, 0.94) 100%)",
            }}
            className={`relative h-full w-full overflow-hidden rounded-[inherit] backdrop-blur-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_40px_rgba(0,0,0,0.62)] transition-shadow duration-300 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_24px_56px_rgba(0,0,0,0.78),0_0_28px_rgba(234,88,12,0.18)] ${innerClassName}`}
          >
            {/* Optional vertical Royal Orange accent bar */}
            {leftAccentBar && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-0 top-3.5 z-20 w-[3px] rounded-full bg-gradient-to-b from-[#fdba74] via-[#f97316] to-[#ea580c] shadow-[0_0_12px_rgba(249,115,22,0.55)]"
              />
            )}

            {/* Specular pointer glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
              style={{
                opacity: hovered ? 1 : 0,
                background: `radial-gradient(280px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.12), rgba(249,115,22,0.11) 36%, rgba(234,88,12,0.06) 56%, transparent 74%)`,
              }}
            />

            {/* Optional diagonal sheen sweep */}
            {sheenSweep && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-[20%] left-0 z-10 w-[55%] -translate-x-[135%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-[#fdba74]/[0.14] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[230%]"
              />
            )}

            <div className="relative z-20 h-full">{children}</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
