import { useId } from "react";

const SVG_WIDTH = 360;
const ANCHOR_X = SVG_WIDTH / 2; // 180
const STRAP_START_Y = 0;
export const STRAP_LENGTH = 142;
// Vertical distance (px) from the clasp's strap-entry pivot (y=2px) to the inner hook saddle
export const CLASP_HOOK_OFFSET = 54;

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

/**
 * Overhead sleek carbon-weave lanyard cable with thin dark-orange piping,
 * dynamic cubic-Bezier flex physics, SVG textPath typography, and a
 * CNC-machined satin-silver swivel carabiner clasp.
 */
export default function LanyardStrapHook({
  ropeLabel = "FREELANCER · TP SOLUTION",
  offsetX = 0,
  offsetY = 0,
  claspAngle = 0,
  velocityX = 0,
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `strap-grad-${uid}`;
  const edgeGradId = `strap-edge-${uid}`;
  const sheenGradId = `strap-sheen-${uid}`;
  const pathId = `strap-path-${uid}`;

  const clampHId = `silver-clamp-h-${uid}`;
  const clampVId = `silver-clamp-v-${uid}`;
  const barrelHId = `silver-barrel-h-${uid}`;
  const hookGradId = `silver-hook-${uid}`;
  const rivetGradId = `silver-rivet-${uid}`;
  const shadowId = `silver-shadow-${uid}`;

  const clampedY = clamp(offsetY, -16, 28);
  const endX = ANCHOR_X + offsetX;
  const endY = STRAP_LENGTH + clampedY;

  // Dynamic cubic-Bezier curve: exits ceiling anchor vertically, bows subtly with momentum,
  // and arrives perpendicular into the rotated silver clamp jaws.
  const claspRad = (claspAngle * Math.PI) / 180;
  const bowX = clamp(velocityX * 2.35, -20, 20);
  const cx1 = ANCHOR_X + offsetX * 0.08 - bowX * 0.48;
  const cy1 = STRAP_START_Y + (endY - STRAP_START_Y) * 0.4;
  const handleLen = (endY - STRAP_START_Y) * 0.38;
  const cx2 = endX + Math.sin(claspRad) * handleLen + bowX * 0.28;
  const cy2 = endY - Math.cos(claspRad) * handleLen;

  const pathD = `M ${ANCHOR_X} ${STRAP_START_Y} C ${cx1.toFixed(2)} ${cy1.toFixed(
    2
  )}, ${cx2.toFixed(2)} ${cy2.toFixed(2)}, ${endX.toFixed(2)} ${endY.toFixed(2)}`;

  return (
    <div className="pointer-events-none relative z-30 flex w-full flex-col items-center select-none">
      {/* Top Machined Satin-Silver & Dark-Titanium Ceiling Anchor */}
      <div className="relative z-30 flex h-[18px] w-24 items-center justify-between rounded-full border border-slate-300/35 bg-gradient-to-b from-[#1e2433] via-[#111520] to-[#080a10] px-3 shadow-[0_8px_22px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.3)]">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-500 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.9),0_1px_2px_rgba(0,0,0,0.8)]" />
        <span className="h-[3px] w-11 rounded-full border border-white/10 bg-[#04060b] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95)]" />
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-500 shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.9),0_1px_2px_rgba(0,0,0,0.8)]" />
      </div>

      {/* Dynamic Flexing Carbon-Weave Lanyard Stage */}
      <div className="relative -mt-1.5 w-full" style={{ height: `${STRAP_LENGTH}px` }}>
        <svg
          width={SVG_WIDTH}
          height={210}
          viewBox={`0 0 ${SVG_WIDTH} 210`}
          className="absolute left-1/2 top-0 z-10 -translate-x-1/2 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#07080d" />
              <stop offset="28%" stopColor="#12151f" />
              <stop offset="50%" stopColor="#1a1f2e" />
              <stop offset="72%" stopColor="#12151f" />
              <stop offset="100%" stopColor="#07080d" />
            </linearGradient>

            <linearGradient id={edgeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9a3412" stopOpacity="0.98" />
              <stop offset="48%" stopColor="#c2410c" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.02)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0.09)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
            </linearGradient>

            {/* Reusable Cubic-Bezier curve for strap layers and curved label */}
            <path id={pathId} d={pathD} />
          </defs>

          {/* Soft Ambient Depth Shadow */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke="rgba(0,0,0,0.65)"
            strokeWidth="42"
            strokeLinecap="butt"
          />

          {/* Outer Dark Orange Piping */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke={`url(#${edgeGradId})`}
            strokeWidth="35"
            strokeLinecap="butt"
          />

          {/* Dark Woven Strap Body */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="29"
            strokeLinecap="butt"
          />

          {/* Subtle Satin Sheen Following Strap Curve */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke={`url(#${sheenGradId})`}
            strokeWidth="26"
            strokeLinecap="butt"
          />

          {/* Subtle Dark-Orange Inner Trim Stitch */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke="rgba(194, 65, 12, 0.34)"
            strokeWidth="22"
            strokeDasharray="2 4"
            strokeLinecap="butt"
          />

          {/* Deep Dark Inner Center Stripe */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke="#040509"
            strokeWidth="15"
            strokeLinecap="butt"
          />

          {/* Subtle Dark-Weave Center Texture */}
          <use
            href={`#${pathId}`}
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="13"
            strokeDasharray="1.5 4.5"
            strokeLinecap="butt"
          />

          {/* Curved Label Following the Flexing Strap Path */}
          <text
            fill="#f8fafc"
            fontSize="7.8"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.6"
            dominantBaseline="central"
            style={{
              textTransform: "uppercase",
              filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.9))",
            }}
          >
            <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
              {ropeLabel}
            </textPath>
          </text>
        </svg>

        {/* Precision Brushed-Silver Swivel Carabiner Clasp (1:1 locked to strap end) */}
        <div
          style={{
            top: `${STRAP_LENGTH - 2}px`,
            transform: `translate3d(calc(-50% + ${offsetX.toFixed(
              2
            )}px), ${clampedY.toFixed(2)}px, 0) rotate(${claspAngle.toFixed(2)}deg)`,
            transformOrigin: "50% 2px",
          }}
          className="absolute left-1/2 z-30 will-change-transform"
        >
          <svg
            width="56"
            height="67"
            viewBox="0 0 64 76"
            fill="none"
            aria-hidden="true"
            className="overflow-visible"
          >
            <defs>
              {/* Horizontal Brushed Satin-Silver Gradient for Strap Clamp */}
              <linearGradient id={clampHId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="14%" stopColor="#cbd5e1" />
                <stop offset="28%" stopColor="#f8fafc" />
                <stop offset="46%" stopColor="#cbd5e1" />
                <stop offset="70%" stopColor="#94a3b8" />
                <stop offset="86%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              {/* Vertical Chamfer Lighting Overlay */}
              <linearGradient id={clampVId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
                <stop offset="22%" stopColor="rgba(255,255,255,0.06)" />
                <stop offset="78%" stopColor="rgba(15,23,42,0.14)" />
                <stop offset="100%" stopColor="rgba(15,23,42,0.48)" />
              </linearGradient>

              {/* Cylindrical Stainless-Steel Swivel Barrel Gradient */}
              <linearGradient id={barrelHId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="22%" stopColor="#cbd5e1" />
                <stop offset="38%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#94a3b8" />
                <stop offset="84%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              {/* Angled Metallic Specular Gradient for Carabiner Loop */}
              <linearGradient id={hookGradId} x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="26%" stopColor="#cbd5e1" />
                <stop offset="52%" stopColor="#94a3b8" />
                <stop offset="76%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>

              {/* Precision Machined Center Rivet */}
              <radialGradient id={rivetGradId} cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#475569" />
              </radialGradient>

              <filter id={shadowId} x="-25%" y="-20%" width="150%" height="150%">
                <feDropShadow
                  dx="0"
                  dy="3.5"
                  stdDeviation="2.6"
                  floodColor="#000000"
                  floodOpacity="0.62"
                />
              </filter>
            </defs>

            <g filter={`url(#${shadowId})`}>
              {/* 1. Carabiner / Trigger Hook Ring (Lower Loop) */}
              {/* Outer dark steel outline for crisp contrast */}
              <path
                d="M 27 33.5 C 21.5 34.5, 19.5 39, 19.5 46 L 19.5 55.5 C 19.5 63.5, 25 67.5, 32 67.5 C 39 67.5, 44.5 63.5, 44.5 55.5 L 44.5 46 C 44.5 39, 42.5 34.5, 37 33.5"
                stroke="#0f172a"
                strokeWidth="6.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Main satin-silver tubular ring */}
              <path
                d="M 27 33.5 C 21.5 34.5, 19.5 39, 19.5 46 L 19.5 55.5 C 19.5 63.5, 25 67.5, 32 67.5 C 39 67.5, 44.5 63.5, 44.5 55.5 L 44.5 46 C 44.5 39, 42.5 34.5, 37 33.5"
                stroke={`url(#${hookGradId})`}
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Crisp specular highlight along outer-left curve */}
              <path
                d="M 25.5 34.6 C 21.6 36, 20.1 40, 20.1 46 L 20.1 55.5 C 20.1 61.8, 24.4 65.8, 30.8 66.6"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              {/* Subtle secondary bounce highlight on inner-right lower curve */}
              <path
                d="M 37.5 65.6 C 41.2 64.2, 43.3 60.8, 43.7 56.2"
                stroke="rgba(255,255,255,0.48)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* Spring-gate seam & precision thumb latch on right side */}
              <path
                d="M 42.2 46.5 L 46.8 48.2"
                stroke="#1e293b"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <rect
                x="44.2"
                y="41.2"
                width="2.6"
                height="5.2"
                rx="1.1"
                fill={`url(#${barrelHId})`}
                stroke="#1e293b"
                strokeWidth="0.6"
              />
              {/* Gate hinge micro-pin */}
              <circle cx="43.8" cy="39.2" r="1.15" fill="#1e293b" />
              <circle cx="43.8" cy="39.2" r="0.65" fill="#e2e8f0" />

              {/* 2. Stepped Swivel Collar & Cylindrical Neck */}
              {/* Lower swivel ring boss */}
              <rect
                x="24.5"
                y="29.8"
                width="15"
                height="5.2"
                rx="2.4"
                fill={`url(#${barrelHId})`}
                stroke="rgba(15,23,42,0.72)"
                strokeWidth="0.7"
              />
              <line
                x1="26"
                y1="30.6"
                x2="38"
                y2="30.6"
                stroke="rgba(255,255,255,0.68)"
                strokeWidth="0.65"
              />

              {/* 360-degree swivel cylinder */}
              <rect
                x="26"
                y="21.5"
                width="12"
                height="9"
                rx="1.8"
                fill={`url(#${barrelHId})`}
                stroke="rgba(15,23,42,0.75)"
                strokeWidth="0.7"
              />
              {/* Mechanical swivel bearing groove */}
              <line
                x1="26.4"
                y1="26"
                x2="37.6"
                y2="26"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <line
                x1="26.6"
                y1="26.9"
                x2="37.4"
                y2="26.9"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="0.65"
              />

              {/* Tapered shoulder housing */}
              <path
                d="M 19 16.8 L 45 16.8 L 40.5 22 L 23.5 22 Z"
                fill={`url(#${barrelHId})`}
                stroke="rgba(15,23,42,0.72)"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />

              {/* 3. Top Brushed-Silver Crimped Strap Clamp */}
              {/* Strap entry recessed shadow lip */}
              <rect
                x="11.5"
                y="1"
                width="41"
                height="3.2"
                rx="1.4"
                fill="#0f172a"
              />

              {/* Main beveled silver clamp jaws */}
              <rect
                x="10"
                y="2"
                width="44"
                height="15.2"
                rx="3.4"
                fill={`url(#${clampHId})`}
              />
              <rect
                x="10"
                y="2"
                width="44"
                height="15.2"
                rx="3.4"
                fill={`url(#${clampVId})`}
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="0.75"
              />

              {/* Top specular rim highlight */}
              <line
                x1="13"
                y1="2.8"
                x2="51"
                y2="2.8"
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="0.8"
                strokeLinecap="round"
              />

              {/* Precision machined horizontal crimp groove */}
              <line
                x1="12"
                y1="6.2"
                x2="52"
                y2="6.2"
                stroke="rgba(15,23,42,0.48)"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="7.1"
                x2="52"
                y2="7.1"
                stroke="rgba(255,255,255,0.62)"
                strokeWidth="0.7"
              />

              {/* Clean brushed-steel center flush rivet */}
              <circle
                cx="32"
                cy="11.9"
                r="2.6"
                fill="rgba(15,23,42,0.55)"
              />
              <circle
                cx="32"
                cy="11.9"
                r="2.0"
                fill={`url(#${rivetGradId})`}
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="0.45"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
