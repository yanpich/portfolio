import { ExternalLink, Eye, Github, Layers } from "lucide-react";

/**
 * Sleek dark-mode glassmorphic card with a top connector port socket,
 * 1px gradient rim, ambient inner glow, and hover micro-interactions.
 */
export default function GlassCarouselCard({
  project,
  isActive,
  onSelectCard,
  onOpenDetails,
  socketRef,
}) {
  return (
    <div className="relative pt-3">
      {/* Top Connector Port Socket (Physical Anchor for SVG Cable) */}
      <div
        ref={socketRef}
        aria-hidden="true"
        className={`relative z-30 mx-auto -mb-2.5 flex h-5 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-500 ${
          isActive
            ? "border-[#fb923c]/80 bg-[#1a1210] shadow-[0_0_16px_rgba(249,115,22,0.55)]"
            : "border-white/20 bg-[#0d101b]"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full transition-all duration-500 ${
            isActive
              ? "bg-[#fed7aa] shadow-[0_0_10px_#f97316]"
              : "bg-slate-500/70"
          }`}
        />
      </div>

      {/* 1px Gradient Border Wrapper */}
      <div
        onClick={() => {
          if (!isActive) onSelectCard();
        }}
        className={`group relative rounded-[22px] p-[1px] transition-all duration-500 ${
          isActive
            ? "bg-gradient-to-b from-[#fdba74]/75 via-[#f97316]/55 to-white/15 shadow-[0_24px_65px_rgba(0,0,0,0.75),0_0_38px_rgba(234,88,12,0.22)]"
            : "cursor-pointer bg-gradient-to-b from-white/20 via-white/10 to-white/[0.04] hover:from-[#f97316]/45 hover:via-white/20"
        }`}
      >
        {/* Dark-Mode Glassmorphic Card Surface */}
        <article className="relative flex h-[430px] w-full flex-col overflow-hidden rounded-[21px] bg-[#06080f]/90 p-4 backdrop-blur-xl transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
          {/* Soft Ambient Inner Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              isActive ? "opacity-100" : "opacity-35 group-hover:opacity-70"
            }`}
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(249, 115, 22, 0.16), transparent 58%), radial-gradient(circle at 85% 90%, rgba(234, 88, 12, 0.1), transparent 50%)",
            }}
          />

          {/* Top Rim Specular Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Visual Preview Header */}
          <div className="relative z-10 mb-4 h-36 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#060810]">
            <div
              className="flex h-full w-full flex-col justify-end p-4 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              style={{
                background:
                  "radial-gradient(circle at 82% 18%, rgba(249,115,22,0.32), transparent 56%), linear-gradient(135deg, #161a2b 0%, #070910 100%)",
              }}
            >
              <div className="flex items-center gap-2 font-mono text-[0.7rem] text-[#fdba74]">
                <Layers className="h-3.5 w-3.5 text-[#f97316]" />
                <span>{project.category}</span>
                <span className="text-white/30">·</span>
                <span className="text-[#94a3b8]">{project.duration}</span>
              </div>
              <p className="mt-1 truncate font-display text-lg font-bold text-white">
                {project.title}
              </p>
            </div>

            {/* Status Badge Indicator */}
            <span
              className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.64rem] font-bold uppercase tracking-wider backdrop-blur-md ${
                project.isWip
                  ? "border border-[#f97316]/70 bg-[#ea580c]/30 text-[#fed7aa]"
                  : "border border-[#4ade80]/50 bg-[#06120e]/85 text-[#4ade80]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.isWip
                    ? "animate-wip-pulse bg-[#f97316]"
                    : "bg-[#4ade80] shadow-[0_0_8px_#4ade80]"
                }`}
              />
              {project.status}
            </span>
          </div>

          {/* Body Content */}
          <div className="relative z-10 flex flex-1 flex-col px-1">
            <p className="font-mono text-[0.72rem] font-semibold text-[#fb923c]">
              {project.role}
            </p>
            <h3 className="mt-1 truncate font-display text-xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#94a3b8]">
              {project.summary}
            </p>

            {/* Tech Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(project.stack || []).slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[0.66rem] text-[#cbd5e1]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div
              className="mt-4 flex items-center gap-2"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetails(project);
                }}
                className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 text-xs font-semibold text-[#f8fafc] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/70 hover:bg-[#ea580c]/25"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Details</span>
              </button>

              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/70 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#f97316]/50 bg-[#ea580c]/20 px-3 text-xs font-semibold text-[#fed7aa] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#ea580c] hover:text-white"
                >
                  <span>Live</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
