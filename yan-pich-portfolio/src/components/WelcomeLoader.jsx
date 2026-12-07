import { useEffect, useState } from "react";

/**
 * Full-screen intro preloader curtain matching the reference site's
 * tabular-nums percentage counter, 2px orange progress bar, and 0.7s cubic-bezier slide-up exit.
 */
export default function WelcomeLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setIsDone(true);
      onComplete?.();
      return;
    }

    let rafId = 0;
    const durationMs = 520;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth cubic ease-out up to 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsLeaving(true);
          setTimeout(() => {
            setIsDone(true);
            onComplete?.();
          }, 700);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: isLeaving ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 0.7s cubic-bezier(0.83, 0, 0.17, 1)",
      }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#010104] px-6 select-none will-change-transform"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-25 blur-[96px]"
        style={{
          background: "radial-gradient(circle, rgba(194,65,12,0.45), transparent 70%)",
        }}
      />

      <div className="animate-welcome-in relative z-10 flex w-full max-w-xs flex-col items-center">
        {/* Large tabular-nums counter */}
        <div className="flex items-baseline gap-1 font-display text-6xl font-extrabold tracking-tight tabular-nums text-white sm:text-7xl">
          <span>{progress}</span>
          <span className="text-3xl text-[#f97316] sm:text-4xl">%</span>
        </div>

        {/* 2px Orange Gradient Progress Bar */}
        <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            style={{
              transform: `scaleX(${progress / 100})`,
              transformOrigin: "left center",
            }}
            className="h-full w-full bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#fdba74]"
          />
        </div>

        <p className="mt-4 text-center font-mono text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#94a3b8]">
          Loading Portfolio &amp; 3D Badge...
        </p>
      </div>
    </div>
  );
}
