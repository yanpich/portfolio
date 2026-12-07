import { useRef, useState } from "react";

const DEFAULT_BADGE = {
  tag: "FULLSTACK",
  orgPill: "HECM",
  orgSubPill: "Ecole Leader",
  orgTitle: "HECM BÉNIN",
  orgSubtitle: "INFO. INDUSTRIELLE",
  headline: "DEVELOPER",
  stamp: "original",
  name: "Nelson Kuadjo",
  specs: "WEB • IA • EMBARQUÉ",
  footerTitle: "PORTFOLIO",
  taglineLine1: "Speed. Precision.",
  taglineLine2: "Don't repeat yourself",
  photoSrc: "/images/yan-pich-cutout.png",
  lanyardLabel: "Nelson Kuadjo",
};

function AnchorDots({ includeTopCenter = false }) {
  return (
    <>
      <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.85)]" />
      <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.85)]" />
      <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.85)]" />
      <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.85)]" />
      {includeTopCenter && (
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.85)]" />
      )}
    </>
  );
}

function LanyardHook({ label }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 -mb-7 flex flex-col items-center select-none"
    >
      {/* Woven Strap with Orange Edge Piping */}
      <div className="relative flex h-24 w-11 items-center justify-center overflow-hidden border-x-2 border-[#f97316]/80 bg-gradient-to-r from-[#171923] via-[#272b3a] to-[#171923] shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
        <span className="whitespace-nowrap font-display text-[0.7rem] font-bold tracking-wide text-white/95 [writing-mode:vertical-rl]">
          {label}
        </span>
      </div>

      {/* Brushed Metal Clasp */}
      <div className="relative z-10 -mt-1 h-7 w-14 rounded-md border border-white/60 bg-gradient-to-b from-[#f1f5f9] via-[#cbd5e1] to-[#64748b] shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.9)]" />

      {/* Metallic Split Ring Hook */}
      <div className="-mt-2.5 h-10 w-6 rounded-full border-[3.5px] border-[#e2e8f0] shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.8)]" />
    </div>
  );
}

/**
 * Standalone Glassmorphism Developer ID Badge Card.
 * Recreates the lanyard ID card layout with frosted acrylic translucency,
 * luminous 1px borders, soft diffused shadows, high-contrast typography,
 * and smooth hover lift + glass brightening.
 */
export default function GlassmorphismBadgeCard({
  tag = DEFAULT_BADGE.tag,
  orgPill = DEFAULT_BADGE.orgPill,
  orgSubPill = DEFAULT_BADGE.orgSubPill,
  orgTitle = DEFAULT_BADGE.orgTitle,
  orgSubtitle = DEFAULT_BADGE.orgSubtitle,
  headline = DEFAULT_BADGE.headline,
  stamp = DEFAULT_BADGE.stamp,
  name = DEFAULT_BADGE.name,
  specs = DEFAULT_BADGE.specs,
  footerTitle = DEFAULT_BADGE.footerTitle,
  taglineLine1 = DEFAULT_BADGE.taglineLine1,
  taglineLine2 = DEFAULT_BADGE.taglineLine2,
  photoSrc = DEFAULT_BADGE.photoSrc,
  lanyardLabel = DEFAULT_BADGE.lanyardLabel,
  showLanyard = true,
  className = "",
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 30 });

  const initials = (name || "NK")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  };

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[380px] flex-col items-center ${className}`}
    >
      {showLanyard && <LanyardHook label={lanyardLabel} />}

      {/* Glassmorphic Card Surface */}
      <article
        ref={cardRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setIsHovered(false)}
        aria-label={`${name} — ${headline} ID card`}
        style={{
          backgroundColor: isHovered
            ? "rgba(255, 255, 255, 0.2)"
            : "rgba(255, 255, 255, 0.14)",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          boxShadow: isHovered
            ? "0 30px 68px -14px rgba(0, 0, 0, 0.6), 0 0 36px rgba(249, 115, 22, 0.18), inset 0 1px 1px rgba(255, 255, 255, 0.45)"
            : "0 22px 54px -16px rgba(0, 0, 0, 0.52), 0 0 24px rgba(255, 255, 255, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.32)",
        }}
        className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[26px] text-white backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5"
      >
        {/* Subtle Luminous Gradient Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-[26px]"
          style={{
            padding: "1px",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.12) 48%, rgba(249,115,22,0.35) 100%)",
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Cursor-Tracking Glass Reflection Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(260px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.22), rgba(249, 115, 22, 0.08) 45%, transparent 72%)`,
          }}
        />

        {/* Main Card Body */}
        <div className="relative z-10 flex flex-col px-5 pt-4">
          {/* Die-Cut Lanyard Punch Slot */}
          <div className="mx-auto mb-3.5 h-3.5 w-16 rounded-full border border-white/30 bg-black/55 shadow-[inset_0_2px_5px_rgba(0,0,0,0.85)]" />

          {/* Top Metadata Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center">
              <span className="inline-flex items-center rounded-[5px] border border-[#fb923c]/50 bg-[#f97316]/90 px-3 py-1 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)]">
                {tag}
              </span>
              <span className="hidden h-[1px] w-7 bg-[#f97316]/80 sm:block" />
              <span className="hidden h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_6px_#f97316] sm:block" />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/80 px-2 py-[1px] font-display text-[0.62rem] font-extrabold uppercase tracking-tight text-white shadow-sm">
                  {orgPill}
                </span>
                {orgSubPill && (
                  <span className="-mt-0.5 rounded-[2px] bg-[#dc2626]/90 px-1.5 py-[1px] text-[0.46rem] font-bold uppercase tracking-wide text-white">
                    {orgSubPill}
                  </span>
                )}
              </div>

              <div className="leading-tight">
                <p className="font-display text-[0.68rem] font-extrabold uppercase tracking-tight text-white drop-shadow-sm">
                  {orgTitle}
                </p>
                <p className="font-mono text-[0.52rem] font-semibold uppercase tracking-wider text-white/80">
                  {orgSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Architectural Headline Frame */}
          <div className="relative z-10 mt-2.5 rounded-[4px] border border-[#f97316]/75 bg-white/10 px-3 py-1.5 text-center backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <AnchorDots includeTopCenter />

            <h2 className="font-display text-[2.25rem] font-black uppercase leading-none tracking-[-0.03em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-[2.45rem]">
              {headline}
            </h2>

            {/* Tilted Original Stamp Sticker */}
            <div className="pointer-events-none absolute left-[34%] -bottom-2.5 z-30 -rotate-[8deg] overflow-hidden rounded-[3px] border border-white/35 bg-[#111827]/85 shadow-md backdrop-blur-md">
              <span className="block px-2 py-[1px] font-mono text-[0.58rem] font-bold lowercase tracking-wide text-white">
                {stamp}
              </span>
              <div
                className="h-1.5 w-full"
                style={{
                  background:
                    "repeating-linear-gradient(125deg, #f97316 0px, #f97316 3px, rgba(255,255,255,0.9) 3px, rgba(255,255,255,0.9) 6px)",
                }}
              />
            </div>
          </div>

          {/* Portrait + Vertical Tech Specs Section */}
          <div className="relative z-20 -mt-2 flex items-end justify-between gap-2 pt-4">
            {/* Translucent Orange-Tinted Patterned Backdrop Behind Portrait */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-3 top-10 w-[52%] rounded-t-[6px] border border-[#f97316]/45 backdrop-blur-sm"
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                backgroundImage:
                  "repeating-linear-gradient(115deg, rgba(249,115,22,0.38) 0px, rgba(249,115,22,0.38) 2px, transparent 2px, transparent 6px), radial-gradient(circle at 35% 35%, rgba(249,115,22,0.28), transparent 70%)",
              }}
            />

            {/* Portrait Container */}
            <div className="relative z-20 ml-1 flex h-[248px] w-[76%] items-end justify-center">
              {!imgError && photoSrc ? (
                <img
                  src={photoSrc}
                  alt={name}
                  onError={() => setImgError(true)}
                  draggable={false}
                  className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="mb-10 flex h-32 w-32 items-center justify-center rounded-2xl border border-white/30 bg-white/15 font-display text-3xl font-black text-white shadow-inner backdrop-blur-md">
                  {initials}
                </div>
              )}

              {/* Tilted Frosted Nameplate */}
              <div className="absolute bottom-6 left-0 z-30 -rotate-[2.5deg] rounded-r-md border border-white/35 bg-slate-950/75 px-4 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span className="absolute inset-y-0 left-0 w-1.5 bg-[#f97316] shadow-[0_0_10px_#f97316]" />
                <p className="pl-1.5 font-display text-[1rem] font-black uppercase tracking-[-0.01em] text-white">
                  {name}
                </p>
              </div>
            </div>

            {/* Right Vertical Specs Box */}
            <div className="relative z-10 mb-5 mr-1 flex h-[204px] w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#f97316]/75 bg-white/10 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <AnchorDots />
              <p className="rotate-180 whitespace-nowrap font-display text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-white/95 [writing-mode:vertical-rl]">
                {specs}
              </p>
            </div>
          </div>
        </div>

        {/* Frosted Dark Footer Strip */}
        <footer className="relative z-20 border-t-2 border-[#f97316]/90 bg-slate-950/65 px-5 py-3.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[1.15rem] font-black uppercase tracking-tight text-white">
              {footerTitle}
            </span>

            {/* Nested Wireframe Ellipses */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 34"
              className="h-7 w-16 shrink-0 text-[#f97316] drop-shadow-[0_0_8px_rgba(249,115,22,0.45)]"
              fill="none"
            >
              {[16, 23, 30, 37, 44, 51, 58, 65].map((cx) => (
                <ellipse
                  key={cx}
                  cx={cx}
                  cy="17"
                  rx="11"
                  ry="14"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.85"
                />
              ))}
            </svg>

            <div className="text-right font-sans text-[0.62rem] font-medium leading-snug text-slate-200">
              <p>{taglineLine1}</p>
              <p className="text-[#fdba74]">{taglineLine2}</p>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
}
