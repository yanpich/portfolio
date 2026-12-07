import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePortfolioData } from "../context/PortfolioContext";
import EditorialBadgeCard from "./EditorialBadgeCard";
import LanyardStrapHook, { CLASP_HOOK_OFFSET } from "./LanyardStrapHook";

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

/**
 * Single interactive 3D Hanging ID Badge hooked to the TP Solution lanyard.
 * Features unified 60/120Hz-normalized pendulum physics where idle sway,
 * hover lift/tilt, card flips, scroll inertia, and drag-and-release all
 * flex the woven strap and articulated brushed-silver clasp in lockstep.
 */
export default function StaffCard() {
  const { data } = usePortfolioData();
  const { staffCard, profile, education } = data;

  const dragStartRef = useRef(null);
  const panDistanceRef = useRef(0);
  const isDraggingRef = useRef(false);
  const hoverRef = useRef({ hovered: false, nx: 0, ny: 0 });
  const targetRef = useRef({ x: 0, y: 0, scrollSway: 0, scrollX: 0 });
  const currentRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, sway: 0, vSway: 0 });
  const lastScrollYRef = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  const [hasEntered, setHasEntered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [physics, setPhysics] = useState({ x: 0, y: 0, vx: 0, sway: 0 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setHasEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const badge = useMemo(() => {
    const edu = education?.[0];
    return {
      photo: staffCard.photo,
      name: staffCard.name || profile.name,
      org: staffCard.organization || "TP Solution",
      orgSub: staffCard.staffId || "TP-2026-001",
      status: staffCard.status || "Available",
      email: profile.email,
      phone: profile.phone,
      educationTitle: edu?.degree,
      educationSummary: edu ? `${edu.institution} · ${edu.highlight}` : "",
      ropeLabel: `${staffCard.ropeRole || "FREELANCER"} · ${
        staffCard.ropeCompany || "TP Solution"
      }`,
      tag: "FULLSTACK",
      headline: "DEVELOPER",
      stamp: "original",
      specs: (staffCard.highlights || ["React.js", "Spring Boot", "MySQL"])
        .map((s) => s.toUpperCase())
        .join(" • "),
      footerLabel: staffCard.badgeLabel || "FREELANCER STAFF CARD",
      taglineLine1: "Speed. Precision.",
      taglineLine2: "Don't repeat yourself",
      backTitle: staffCard.backTitle || "Engineering Credentials",
      backNotes: staffCard.backNotes || [],
    };
  }, [staffCard, profile, education]);

  const handleHoverTilt = useCallback((info) => {
    hoverRef.current = info;
  }, []);

  const handleCardFlip = useCallback((isFlipped) => {
    const dir = isFlipped ? 1 : -1;
    currentRef.current.vx += dir * 1.15;
    currentRef.current.vSway += dir * 0.45;
  }, []);

  // Unified spring-damper physics loop: drives idle sway, hover flex, flip flutter, scroll inertia, and drag
  useEffect(() => {
    let rafId = 0;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const handleScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      if (reducedMotion) return;
      targetRef.current.scrollSway = clamp(-dy * 0.14, -4.5, 4.5);
      targetRef.current.scrollX = clamp(dy * 0.16, -12, 12);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const startTime = performance.now();
    let lastTime = startTime;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 2);
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      const c = currentRef.current;
      const t = targetRef.current;
      const dragging = isDraggingRef.current;

      // Decay scroll impulses smoothly
      const scrollDecay = Math.pow(0.88, dt);
      t.scrollSway *= scrollDecay;
      t.scrollX *= scrollDecay;

      // Organic multi-harmonic idle pendulum sway (respects reduced motion)
      const idleX = reducedMotion
        ? 0
        : Math.sin(elapsed * 1.15) * 9.5 + Math.sin(elapsed * 0.68 + 0.9) * 3.8;
      const idleY = reducedMotion
        ? 0
        : -(idleX * idleX) * 0.008 + Math.sin(elapsed * 0.95) * 1.1;

      const hover = hoverRef.current;
      const hoverX = !dragging && hover.hovered ? hover.nx * 10 : 0;
      const hoverY = !dragging && hover.hovered ? -4.5 + hover.ny * 3.5 : 0;

      const desiredX = dragging ? t.x : idleX + hoverX + t.scrollX;
      const desiredY = dragging ? t.y : idleY + hoverY;

      const stiffness = dragging ? 0.28 : 0.1;
      const damping = Math.pow(dragging ? 0.72 : 0.84, dt);

      c.vx = (c.vx + (desiredX - c.x) * stiffness * dt) * damping;
      c.vy = (c.vy + (desiredY - c.y) * stiffness * dt) * damping;
      c.vSway =
        (c.vSway + (t.scrollSway - c.sway) * 0.11 * dt) * Math.pow(0.82, dt);

      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.sway += c.vSway * dt;

      const hasMotion =
        !reducedMotion ||
        hover.hovered ||
        dragging ||
        Math.abs(c.x) > 0.02 ||
        Math.abs(c.y) > 0.02 ||
        Math.abs(c.sway) > 0.015 ||
        Math.abs(c.vx) > 0.02 ||
        Math.abs(c.vy) > 0.02 ||
        Math.abs(c.vSway) > 0.015;

      if (hasMotion) {
        setPhysics({ x: c.x, y: c.y, vx: c.vx, sway: c.sway });
      } else if (c.x !== 0 || c.y !== 0 || c.vx !== 0 || c.sway !== 0) {
        c.x = 0;
        c.y = 0;
        c.vx = 0;
        c.vy = 0;
        c.sway = 0;
        c.vSway = 0;
        setPhysics({ x: 0, y: 0, vx: 0, sway: 0 });
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.button > 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    panDistanceRef.current = 0;
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      panDistanceRef.current = Math.max(panDistanceRef.current, Math.hypot(dx, dy));
      targetRef.current.x = clamp(dx * 0.45, -46, 46);
      targetRef.current.y = clamp(dy * 0.35, -10, 26);
    };

    const onUp = () => {
      dragStartRef.current = null;
      isDraggingRef.current = false;
      setIsDragging(false);
      targetRef.current.x = 0;
      targetRef.current.y = 0;
      setTimeout(() => {
        panDistanceRef.current = 0;
      }, 90);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging]);

  // Clasp aligns naturally along the strap tangent + subtle momentum lag
  const claspAngle = clamp(
    -physics.x * 0.14 + physics.vx * 0.22 + physics.sway * 0.55,
    -10,
    10
  );
  // Card articulates smoothly on the carabiner ring with inertial follow-through
  const cardAngle = clamp(
    claspAngle + physics.vx * 0.32 + physics.sway * 0.65,
    -13,
    13
  );

  // Pin card's die-cut slot (50%, 20px) directly to the rotated carabiner hook saddle
  const clampedY = clamp(physics.y, -16, 28);
  const claspRad = (claspAngle * Math.PI) / 180;
  const hookX = physics.x - CLASP_HOOK_OFFSET * Math.sin(claspRad);
  const hookY = clampedY + CLASP_HOOK_OFFSET * (Math.cos(claspRad) - 1);

  return (
    <div
      style={{
        opacity: hasEntered ? 1 : 0,
        transform: hasEntered ? "translate3d(0, 0, 0)" : "translate3d(72px, 0, 0)",
        transition:
          "opacity 750ms cubic-bezier(0.16, 1, 0.3, 1), transform 850ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className="relative mx-auto flex w-full max-w-[390px] flex-col items-center select-none will-change-transform"
    >
      {/* Ambient Multi-Tone Glow Behind Frosted Glass Badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 h-80 w-80 rounded-full opacity-55 blur-[88px]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(249,115,22,0.55), transparent 62%), radial-gradient(circle at 72% 70%, rgba(56,189,248,0.28), transparent 60%)",
        }}
      />

      <div className="relative flex w-full flex-col items-center">
        {/* Overhead Flexing Lanyard Strap & Precision Silver Clasp */}
        <LanyardStrapHook
          ropeLabel={badge.ropeLabel}
          offsetX={physics.x}
          offsetY={clampedY}
          claspAngle={claspAngle}
          velocityX={physics.vx}
        />

        {/* Single Hanging Editorial ID Badge Locked to Carabiner Hook */}
        <div
          onPointerDown={handlePointerDown}
          style={{
            marginTop: `${CLASP_HOOK_OFFSET - 20}px`,
            touchAction: "pan-y",
            transformOrigin: "50% 20px",
            transform: `translate3d(${hookX.toFixed(2)}px, ${hookY.toFixed(
              2
            )}px, 0) rotate(${cardAngle.toFixed(2)}deg)`,
          }}
          className={`relative z-20 w-full will-change-transform ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <EditorialBadgeCard
            badge={badge}
            isActive
            isDragging={isDragging}
            panDistanceRef={panDistanceRef}
            onHoverTilt={handleHoverTilt}
            onFlip={handleCardFlip}
          />
        </div>
      </div>
    </div>
  );
}
