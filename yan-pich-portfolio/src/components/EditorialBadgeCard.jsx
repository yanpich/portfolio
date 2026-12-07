import { memo, useEffect, useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";

const AUTO_FLIP_MS = 5000;

const LUMINOUS_RIM_STYLE = {
  borderRadius: "24px",
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.18) 36%, rgba(249,115,22,0.36) 72%, rgba(103,232,249,0.42) 100%)",
  WebkitMask:
    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
  padding: "1px",
};

function AnchorNodes({ includeTopCenter = false }) {
  return (
    <>
      <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_6px_#f97316]" />
      <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_6px_#f97316]" />
      <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_6px_#f97316]" />
      <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_6px_#f97316]" />
      {includeTopCenter && (
        <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#F97316] shadow-[0_0_6px_#f97316]" />
      )}
    </>
  );
}

function GlassEdgeOverlays({ isBright, glareX, glareY, showGlare }) {
  return (
    <>
      {/* 1px Luminous Gradient Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
        style={{
          ...LUMINOUS_RIM_STYLE,
          opacity: isBright ? 1 : 0.72,
        }}
      />

      {/* Frosted Acrylic Depth Sheen & Top-Edge Specular Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 44%, rgba(10,14,26,0.28) 100%)",
          opacity: isBright ? 0.95 : 0.85,
        }}
      />

      {/* Subtle Frosted Micro-Grain Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(#ffffff 0.75px, transparent 0.75px)",
          backgroundSize: "10px 10px",
        }}
      />

      {/* Dynamic Specular Glass Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
        style={{
          opacity: showGlare ? 1 : 0,
          background: `radial-gradient(260px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.26), rgba(249,115,22,0.12) 42%, transparent 72%)`,
        }}
      />
    </>
  );
}

/**
 * Sleek frosted-glass 3D ID badge card with backdrop-blur-md translucency,
 * luminous 1px semi-transparent/gradient border, soft diffused shadows,
 * hover lift & glass brightening, cutout portrait, and 3D cursor tilt.
 */
function EditorialBadgeCard({
  badge,
  isActive,
  isDragging,
  onSelectCard,
  panDistanceRef,
  onHoverTilt,
  onFlip,
}) {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  // Reset flip when card leaves center slot
  useEffect(() => {
    if (!isActive) {
      setFlipped(false);
      setIsHovered(false);
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    }
  }, [isActive]);

  // Smooth 5-second auto-flip on the active center card (pauses on hover/drag)
  useEffect(() => {
    if (!isActive || isHovered || isDragging) return;
    const timer = setInterval(() => {
      setFlipped((prev) => {
        const next = !prev;
        onFlip?.(next);
        return next;
      });
    }, AUTO_FLIP_MS);
    return () => clearInterval(timer);
  }, [isActive, isHovered, isDragging, flipped, onFlip]);

  const handlePointerEnter = () => {
    if (!isActive) return;
    setIsHovered(true);
    onHoverTilt?.({ hovered: true, nx: 0, ny: 0 });
  };

  const handlePointerMove = (e) => {
    if (!isActive || isDragging) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
      gx: Number(((nx + 0.5) * 100).toFixed(1)),
      gy: Number(((ny + 0.5) * 100).toFixed(1)),
    });
    onHoverTilt?.({ hovered: true, nx, ny });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    onHoverTilt?.({ hovered: false, nx: 0, ny: 0 });
  };

  const handleCardClick = () => {
    if (panDistanceRef?.current > 10) return;
    if (!isActive) {
      onSelectCard?.();
      return;
    }
    setFlipped((prev) => {
      const next = !prev;
      onFlip?.(next);
      return next;
    });
  };

  const resolvedPhotoSrc =
    badge.photo === "/images/yan-pich.jpg"
      ? "/images/yan-pich-cutout.png"
      : badge.photo;

  const initials = (badge.name || "YP")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  const isElevated = isActive && isHovered && !isDragging;

  const sharedFaceStyle = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    borderRadius: "24px",
    backgroundColor: isElevated
      ? "rgba(255, 255, 255, 0.19)"
      : "rgba(255, 255, 255, 0.13)",
    border: isElevated
      ? "1px solid rgba(255, 255, 255, 0.34)"
      : "1px solid rgba(255, 255, 255, 0.25)",
    boxShadow: isElevated
      ? "inset 0 1px 1px rgba(255,255,255,0.48), inset 0 -1px 1px rgba(255,255,255,0.14)"
      : "inset 0 1px 1px rgba(255,255,255,0.34), inset 0 -1px 1px rgba(255,255,255,0.08)",
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCardClick}
      role="button"
      tabIndex={isActive ? 0 : -1}
      aria-label={isActive ? `Tap to flip ${badge.name} badge` : `Select ${badge.headline} badge`}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && isActive) {
          e.preventDefault();
          setFlipped((prev) => {
            const next = !prev;
            onFlip?.(next);
            return next;
          });
        }
      }}
      style={{
        perspective: "1200px",
        transformStyle: "preserve-3d",
        transformOrigin: "50% 20px",
        transform: isActive
          ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : "perspective(1200px) rotateX(0deg) rotateY(0deg)",
        transition: isHovered
          ? "transform 160ms ease-out"
          : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative w-full select-none cursor-pointer will-change-transform"
    >
      {/* 3D Flipping Frosted Glass Card Container */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${flipped ? 180 : 0}deg)`,
          transition: "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease-out",
          borderRadius: "24px",
          boxShadow: isElevated
            ? "0 30px 68px -12px rgba(0, 0, 0, 0.56), 0 12px 34px -8px rgba(249, 115, 22, 0.24)"
            : "0 22px 54px -14px rgba(0, 0, 0, 0.46), 0 8px 24px -8px rgba(249, 115, 22, 0.14)",
        }}
        className="relative min-h-[468px] w-full"
      >
        {/* ==================== FRONT FACE ==================== */}
        <div
          style={sharedFaceStyle}
          className={`relative flex min-h-[468px] flex-col justify-between overflow-hidden text-white backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
            flipped ? "pointer-events-none" : ""
          }`}
        >
          <GlassEdgeOverlays
            isBright={isElevated}
            glareX={tilt.gx}
            glareY={tilt.gy}
            showGlare={isElevated}
          />

          <div className="relative z-10 flex flex-1 flex-col px-5 pt-3.5 pb-0">
            {/* Die-Cut Lanyard Punch Slot */}
            <div className="mx-auto mb-3 h-3 w-16 rounded-full border border-white/30 bg-[#05070d]/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.85)]" />

            {/* Top Header Section */}
            <div className="relative flex items-center justify-between gap-2">
              <div className="relative flex items-center">
                <span className="inline-block rounded-[6px] border border-[#fdba74]/55 bg-[#ea580c]/90 px-3 py-1 font-display text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_4px_16px_rgba(249,115,22,0.38)] backdrop-blur-md">
                  {badge.tag}
                </span>
                {/* Architectural Hairline & Node Connector */}
                <span className="hidden h-[1px] w-7 bg-[#F97316]/85 sm:block" />
                <span className="hidden h-1.5 w-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#f97316] sm:block" />
              </div>

              <div className="flex items-center gap-2 text-right">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-500/25 px-2.5 py-0.5 font-display text-[0.6rem] font-extrabold uppercase tracking-wider text-emerald-100 shadow-sm backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#4ade80]" />
                  {badge.status}
                </span>
                <div className="leading-tight">
                  <span className="block font-display text-[0.7rem] font-extrabold uppercase tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                    {badge.org}
                  </span>
                  <span className="block font-mono text-[0.55rem] font-bold uppercase tracking-wider text-[#fed7aa]">
                    {badge.orgSub}
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Typography Banner with #F97316 Wireframe & 6px Anchor Nodes */}
            <div className="relative z-10 mt-2.5 rounded-md border border-[#F97316]/70 bg-white/[0.10] px-3 py-1.5 text-center backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
              <AnchorNodes includeTopCenter />

              <p className="font-display text-[2.15rem] font-black uppercase leading-none tracking-[-0.04em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[2.35rem]">
                {badge.headline}
              </p>

              {/* Tilted Frosted Stamp Sticker */}
              <div className="pointer-events-none absolute right-3 -bottom-2.5 z-30 -rotate-[6deg]">
                <div className="rounded-[3px] border border-white/35 bg-[#0b0e18]/85 px-2 py-[1px] font-mono text-[0.56rem] font-extrabold lowercase tracking-wide text-white shadow-md backdrop-blur-md">
                  {badge.stamp}
                </div>
                <div
                  className="h-1.5 w-full"
                  style={{
                    background:
                      "repeating-linear-gradient(125deg, #F97316 0px, #F97316 3px, rgba(255,255,255,0.9) 3px, rgba(255,255,255,0.9) 6px)",
                  }}
                />
              </div>
            </div>

            {/* Portrait & Vertical Spec Column */}
            <div className="relative z-20 -mt-3 flex flex-1 items-end justify-between gap-2">
              {/* Translucent Orange-and-Dark Halftone Backdrop */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-3 top-8 w-[55%] overflow-hidden rounded-t-[8px] border border-[#F97316]/45 backdrop-blur-sm"
                style={{
                  backgroundColor: "rgba(9, 11, 18, 0.42)",
                  backgroundImage:
                    "repeating-linear-gradient(115deg, rgba(249,115,22,0.42) 0px, rgba(249,115,22,0.42) 2px, transparent 2px, transparent 6px), radial-gradient(circle at 30% 40%, rgba(249,115,22,0.3), transparent 70%)",
                }}
              />

              {/* Cutout Portrait + Tilted Frosted Nameplate */}
              <div className="relative z-20 ml-2 flex h-[252px] w-[75%] items-end justify-center">
                {!imgError && resolvedPhotoSrc ? (
                  <img
                    src={resolvedPhotoSrc}
                    alt={badge.name}
                    onError={() => setImgError(true)}
                    className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                    draggable={false}
                  />
                ) : (
                  <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-2xl border border-white/25 bg-white/15 font-display text-3xl font-extrabold text-white backdrop-blur-md">
                    {initials}
                  </div>
                )}

                {/* Tilted Frosted Nameplate with Left Orange Accent Bar */}
                <div className="absolute bottom-5 -left-1 z-30 -rotate-[2.5deg] rounded-r-md border border-white/30 bg-[#0b0e18]/78 px-4 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <span className="absolute inset-y-0 left-0 w-1.5 bg-[#F97316] shadow-[0_0_10px_#f97316]" />
                  <h2 className="pl-1.5 font-display text-[1.05rem] font-black uppercase tracking-[-0.02em] text-white">
                    {badge.name}
                  </h2>
                </div>
              </div>

              {/* Right Vertical Column with #F97316 Hairline & 6px Anchor Nodes */}
              <div className="relative z-10 mb-5 mr-1 flex h-[200px] w-11 shrink-0 items-center justify-center rounded-sm border border-[#F97316]/65 bg-white/[0.10] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <AnchorNodes />

                <p className="rotate-180 whitespace-nowrap font-display text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] [writing-mode:vertical-rl]">
                  {badge.specs}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Frosted Glass Footer Strip */}
          <div className="relative z-20 border-t border-white/25 bg-[#070911]/55 px-5 py-3.5 text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block font-display text-lg font-black uppercase leading-none tracking-tight text-white">
                  PORTFOLIO
                </span>
                <span className="mt-1 block font-mono text-[0.54rem] uppercase tracking-wider text-slate-200">
                  {badge.footerLabel}
                </span>
              </div>

              {/* Geometric Wireframe Sphere/Wave SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 34"
                className="h-7 w-16 shrink-0 text-[#F97316] drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]"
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
                    strokeOpacity="0.88"
                  />
                ))}
              </svg>

              <div className="text-right font-sans text-[0.62rem] font-semibold leading-snug text-slate-100">
                <p>{badge.taglineLine1}</p>
                <p className="text-[#fdba74]">{badge.taglineLine2}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== BACK FACE ==================== */}
        <div
          style={{
            ...sharedFaceStyle,
            transform: "rotateY(180deg)",
          }}
          className={`absolute inset-0 flex flex-col justify-between overflow-hidden text-white backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
            !flipped ? "pointer-events-none" : ""
          }`}
        >
          <GlassEdgeOverlays
            isBright={isElevated}
            glareX={100 - tilt.gx}
            glareY={tilt.gy}
            showGlare={isElevated}
          />

          <div className="relative z-10">
            <div className="px-5 pt-3.5">
              <div className="mx-auto mb-3 h-3 w-16 rounded-full border border-white/30 bg-[#05070d]/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.85)]" />
            </div>

            <div className="flex h-10 items-center justify-between border-y border-white/25 bg-[#070911]/50 px-5 text-white backdrop-blur-md">
              <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#fed7aa]">
                {badge.org} · {badge.orgSub}
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-slate-200">
                Tap to flip
              </span>
            </div>

            <div className="p-5">
              <div className="relative rounded-md border border-[#F97316]/60 bg-white/[0.10] p-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                <AnchorNodes />

                <h3 className="font-display text-sm font-black uppercase tracking-wide text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                  {badge.backTitle}
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs font-medium text-slate-100">
                  {(badge.backNotes || []).map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-[0.68rem] font-extrabold text-[#fdba74]">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {badge.educationSummary && (
                <div className="mt-4 rounded-r-md border border-white/20 border-l-4 border-l-[#F97316] bg-white/[0.10] px-3.5 py-2.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
                  <p className="font-display text-xs font-extrabold uppercase text-white">
                    {badge.educationTitle}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.68rem] text-slate-100/90">
                    {badge.educationSummary}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 border-t border-white/25 bg-[#070911]/55 px-5 py-3.5 text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
            <div className="space-y-1 font-mono text-[0.7rem]">
              <div className="flex items-center gap-2 text-[#fed7aa]">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                <span className="truncate">{badge.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-100">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                <span>{badge.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(EditorialBadgeCard);
