import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Cpu } from "lucide-react";
import CableConnectorOverlay from "./CableConnectorOverlay";
import GlassCarouselCard from "./GlassCarouselCard";

const GLIDE_TRANSITION =
  "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms cubic-bezier(0.22, 1, 0.36, 1)";
const SLOT_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

function mod(n, m) {
  return ((n % m) + m) % m;
}

/**
 * Infinite-loop, drag/swipe/wheel/button carousel with dynamic cubic-bezier SVG cables.
 * Built with pure React Hooks, Tailwind CSS, Lucide Icons, and SVG/CSS animations.
 */
export default function CardCableCarousel({ items = [], onOpenDetails }) {
  const containerRef = useRef(null);
  const trackViewportRef = useRef(null);
  const hubRef = useRef(null);
  const socketRefs = useRef(new Map());
  const wheelLockRef = useRef(0);
  const animTimerRef = useRef(null);
  const dragStartRef = useRef(null);

  const [virtualCenter, setVirtualCenter] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [layoutMetrics, setLayoutMetrics] = useState({
    cardWidth: 340,
    slotStep: 368,
  });

  const total = items.length;
  const activeRealIndex = total > 0 ? mod(virtualCenter, total) : 0;

  // Reset to first slide when filtered item list changes
  useEffect(() => {
    setVirtualCenter(0);
    setDragOffset(0);
  }, [total]);

  // Responsive card width & spacing
  useEffect(() => {
    const el = trackViewportRef.current;
    if (!el) return;

    const updateMetrics = () => {
      const width = el.clientWidth;
      if (width < 640) {
        const cardWidth = Math.min(330, Math.max(264, width - 36));
        setLayoutMetrics({ cardWidth, slotStep: cardWidth + 22 });
      } else if (width < 1024) {
        const cardWidth = 330;
        setLayoutMetrics({ cardWidth, slotStep: 356 });
      } else {
        const cardWidth = 356;
        setLayoutMetrics({ cardWidth, slotStep: 386 });
      }
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const triggerAnimationWindow = useCallback(() => {
    setIsAnimating(true);
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 660);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  const stepBy = useCallback(
    (delta) => {
      if (total <= 1 || delta === 0) return;
      triggerAnimationWindow();
      setVirtualCenter((prev) => prev + delta);
    },
    [total, triggerAnimationWindow]
  );

  // Build visible virtual slots around current virtualCenter
  const visibleSlots = useMemo(() => {
    if (total === 0) return [];
    if (total === 1) {
      return [{ virtualIndex: 0, offset: 0, item: items[0], realIndex: 0 }];
    }
    return SLOT_OFFSETS.map((offset) => {
      const vIdx = virtualCenter + offset;
      const rIdx = mod(vIdx, total);
      return {
        virtualIndex: vIdx,
        offset,
        item: items[rIdx],
        realIndex: rIdx,
      };
    });
  }, [items, total, virtualCenter]);

  // Pointer Drag / Touch Swipe Handlers
  const handlePointerDown = (e) => {
    if (total <= 1 || e.button > 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
    setDragOffset(0);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMove = (e) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      setDragOffset(dx);
    };

    const handleWindowUp = (e) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      dragStartRef.current = null;
      setIsDragging(false);
      setDragOffset(0);

      const threshold = Math.min(72, layoutMetrics.slotStep * 0.2);
      if (dx < -threshold) {
        stepBy(1);
      } else if (dx > threshold) {
        stepBy(-1);
      } else if (Math.abs(dx) > 4) {
        triggerAnimationWindow();
      }
    };

    window.addEventListener("pointermove", handleWindowMove);
    window.addEventListener("pointerup", handleWindowUp);
    window.addEventListener("pointercancel", handleWindowUp);
    return () => {
      window.removeEventListener("pointermove", handleWindowMove);
      window.removeEventListener("pointerup", handleWindowUp);
      window.removeEventListener("pointercancel", handleWindowUp);
    };
  }, [isDragging, layoutMetrics.slotStep, stepBy, triggerAnimationWindow]);

  // Non-passive wheel / trackpad horizontal swipe support
  useEffect(() => {
    const viewportEl = trackViewportRef.current;
    if (!viewportEl || total <= 1) return;

    const handleWheel = (e) => {
      const horizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const shiftVertical = e.shiftKey && Math.abs(e.deltaY) > 8;
      if (!horizontalIntent && !shiftVertical) return;

      const delta = horizontalIntent ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 12) return;

      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 360) return;
      wheelLockRef.current = now;
      stepBy(delta > 0 ? 1 : -1);
    };

    viewportEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewportEl.removeEventListener("wheel", handleWheel);
  }, [total, stepBy]);

  const registerSocketRef = useCallback((vIdx) => {
    return (el) => {
      if (el) {
        socketRefs.current.set(vIdx, el);
      } else {
        socketRefs.current.delete(vIdx);
      }
    };
  }, []);

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0b0e17]/70 p-10 text-center font-mono text-sm text-[#94a3b8]">
        No projects found in this category.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center pt-2"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Projects infinite loop carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") stepBy(1);
        if (e.key === "ArrowLeft") stepBy(-1);
      }}
    >
      {/* Central Node Hub (Origin of SVG Energy Cables) */}
      <div className="relative z-20 mb-14 flex flex-col items-center">
        <div
          ref={hubRef}
          className="inline-flex items-center gap-3 rounded-full border border-[#f97316]/55 bg-[#0e111b]/90 px-5 py-2.5 backdrop-blur-xl shadow-[0_0_28px_rgba(234,88,12,0.28),inset_0_1px_0_rgba(255,255,255,0.14)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#fb923c]/50 bg-[#ea580c]/20 text-[#fb923c]">
            <Cpu className="h-3.5 w-3.5" />
          </span>
          <div className="text-left">
            <span className="block font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#fb923c]">
              Active Node Link
            </span>
            <span className="block font-display text-xs font-bold text-white">
              {items[activeRealIndex]?.title}
            </span>
          </div>
          <span className="ml-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[0.68rem] font-bold text-[#fed7aa]">
            {String(activeRealIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Dynamic SVG Cable Connector Layer */}
      <CableConnectorOverlay
        containerRef={containerRef}
        hubRef={hubRef}
        socketRefs={socketRefs}
        visibleSlots={visibleSlots}
        activeCenter={virtualCenter}
        isAnimating={isAnimating}
        isDragging={isDragging}
        dragOffset={dragOffset}
      />

      {/* Infinite Carousel Track Viewport */}
      <div
        ref={trackViewportRef}
        onPointerDown={handlePointerDown}
        style={{ touchAction: "pan-y" }}
        className={`relative z-20 h-[485px] w-full overflow-hidden select-none ${
          total > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
        }`}
      >
        {visibleSlots.map((slot) => {
          const effectiveOffset = slot.offset + dragOffset / layoutMetrics.slotStep;
          const absDist = Math.abs(effectiveOffset);

          // Smooth depth interpolation: center = 1.05 scale / 1 opacity, adjacent = 0.92 / 0.65
          let scale = 1.05;
          let opacity = 1;
          if (absDist >= 3) {
            scale = 0.74;
            opacity = 0;
          } else if (absDist >= 2) {
            const t = absDist - 2;
            scale = 0.82 - t * 0.08;
            opacity = 0.25 * (1 - t);
          } else if (absDist >= 1) {
            const t = absDist - 1;
            scale = 0.92 - t * 0.1;
            opacity = 0.65 - t * 0.4;
          } else {
            scale = 1.05 - absDist * 0.13;
            opacity = 1 - absDist * 0.35;
          }

          const translateX = effectiveOffset * layoutMetrics.slotStep;
          const isActive = slot.offset === 0;
          const zIndex = Math.round(30 - absDist * 8);

          return (
            <div
              key={slot.virtualIndex}
              style={{
                width: `${layoutMetrics.cardWidth}px`,
                left: "50%",
                top: "14px",
                zIndex,
                opacity,
                pointerEvents: absDist >= 2.2 ? "none" : "auto",
                transform: `translate3d(calc(-50% + ${translateX.toFixed(
                  2
                )}px), 0, 0) scale(${scale.toFixed(4)})`,
                transition: isDragging ? "none" : GLIDE_TRANSITION,
              }}
              className="absolute will-change-transform"
            >
              <GlassCarouselCard
                project={slot.item}
                isActive={isActive}
                onSelectCard={() => stepBy(slot.offset)}
                onOpenDetails={onOpenDetails}
                socketRef={registerSocketRef(slot.virtualIndex)}
              />
            </div>
          );
        })}
      </div>

      {/* Navigation Controls & Pagination Dots */}
      {total > 1 && (
        <div className="relative z-30 mt-5 flex items-center gap-4">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0e111b]/90 text-[#cbd5e1] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#f97316] hover:bg-[#ea580c]/20 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((item, idx) => {
              const isCurrent = idx === activeRealIndex;
              // Compute shortest circular step distance from current center
              const rawDelta = idx - activeRealIndex;
              let shortestDelta = rawDelta;
              if (rawDelta > total / 2) shortestDelta -= total;
              if (rawDelta < -total / 2) shortestDelta += total;

              return (
                <button
                  key={item.id ?? idx}
                  type="button"
                  onClick={() => stepBy(shortestDelta)}
                  aria-label={`Go to ${item.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-gradient-to-r from-[#ea580c] to-[#fdba74] shadow-[0_0_12px_rgba(249,115,22,0.65)]"
                      : "w-2 bg-white/20 hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0e111b]/90 text-[#cbd5e1] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#f97316] hover:bg-[#ea580c]/20 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
