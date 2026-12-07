import { useCallback, useEffect, useId, useState } from "react";

/**
 * Dynamic cubic-bezier SVG cable overlay connecting the central node hub
 * to the active card socket (plus subtle fading cables to adjacent cards).
 */
export default function CableConnectorOverlay({
  containerRef,
  hubRef,
  socketRefs,
  visibleSlots,
  activeCenter,
  isAnimating,
  isDragging,
  dragOffset,
}) {
  const uid = useId().replace(/:/g, "");
  const glowFilterId = `cable-glow-${uid}`;
  const activeGradId = `cable-active-grad-${uid}`;
  const energyGradId = `cable-energy-grad-${uid}`;
  const inactiveGradId = `cable-inactive-grad-${uid}`;

  const [geometry, setGeometry] = useState({
    width: 0,
    height: 0,
    hub: null,
    cables: [],
  });

  const measureCables = useCallback(() => {
    const containerEl = containerRef.current;
    const hubEl = hubRef.current;
    if (!containerEl || !hubEl) return;

    const cRect = containerEl.getBoundingClientRect();
    const hRect = hubEl.getBoundingClientRect();

    const hubPoint = {
      x: hRect.left - cRect.left + hRect.width / 2,
      y: hRect.bottom - cRect.top,
    };

    const nextCables = [];
    for (const slot of visibleSlots) {
      const socketEl = socketRefs.current.get(slot.virtualIndex);
      if (!socketEl) continue;

      const sRect = socketEl.getBoundingClientRect();
      const targetX = sRect.left - cRect.left + sRect.width / 2;
      const targetY = sRect.top - cRect.top + sRect.height / 2;

      // Only draw cables for cards within visible viewport range
      if (targetX < -160 || targetX > cRect.width + 160) continue;

      const dy = Math.max(24, targetY - hubPoint.y);
      const ctrlOffset = Math.max(36, dy * 0.56);
      const d = `M ${hubPoint.x.toFixed(2)} ${hubPoint.y.toFixed(2)} C ${hubPoint.x.toFixed(
        2
      )} ${(hubPoint.y + ctrlOffset).toFixed(2)}, ${targetX.toFixed(2)} ${(
        targetY - ctrlOffset
      ).toFixed(2)}, ${targetX.toFixed(2)} ${targetY.toFixed(2)}`;

      const isActive = slot.virtualIndex === activeCenter;
      const distance = Math.abs(slot.offset);

      nextCables.push({
        key: slot.virtualIndex,
        d,
        x2: targetX,
        y2: targetY,
        isActive,
        distance,
      });
    }

    setGeometry({
      width: cRect.width,
      height: cRect.height,
      hub: hubPoint,
      cables: nextCables,
    });
  }, [containerRef, hubRef, socketRefs, visibleSlots, activeCenter]);

  // Recalculate on mount, resize, and slot/drag changes
  useEffect(() => {
    measureCables();
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const resizeObserver = new ResizeObserver(() => {
      measureCables();
    });
    resizeObserver.observe(containerEl);
    window.addEventListener("resize", measureCables);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureCables);
    };
  }, [measureCables, containerRef, dragOffset]);

  // Track live 60fps card glide coordinates during transitions or active drag
  useEffect(() => {
    if (!isAnimating && !isDragging) return;

    let rafId = 0;
    const tick = () => {
      measureCables();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isAnimating, isDragging, measureCables]);

  if (!geometry.width || !geometry.hub) return null;

  return (
    <svg
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      className="pointer-events-none absolute inset-0 z-10 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <filter id={glowFilterId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <linearGradient id={activeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>

        <linearGradient id={energyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="35%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>

        <linearGradient id={inactiveGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(251, 146, 60, 0.3)" />
          <stop offset="100%" stopColor="rgba(148, 163, 184, 0.16)" />
        </linearGradient>
      </defs>

      {/* Inactive Cables (rendered behind active cable) */}
      {geometry.cables
        .filter((c) => !c.isActive)
        .map((cable) => {
          const fadeOpacity = cable.distance <= 1 ? 0.42 : 0.16;
          return (
            <g key={cable.key} style={{ opacity: fadeOpacity }}>
              <path
                d={cable.d}
                fill="none"
                stroke={`url(#${inactiveGradId})`}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Inactive metallic terminal socket */}
              <circle
                cx={cable.x2}
                cy={cable.y2}
                r="4"
                fill="#0b0d15"
                stroke="rgba(148,163,184,0.45)"
                strokeWidth="1.25"
              />
            </g>
          );
        })}

      {/* Active Neon Energy Cable(s) */}
      {geometry.cables
        .filter((c) => c.isActive)
        .map((cable) => (
          <g key={`active-${cable.key}`}>
            {/* Outer Ambient Glow */}
            <path
              d={cable.d}
              fill="none"
              stroke="#f97316"
              strokeWidth="4.5"
              strokeOpacity="0.35"
              filter={`url(#${glowFilterId})`}
              strokeLinecap="round"
            />
            {/* Metallic Core Cable */}
            <path
              d={cable.d}
              fill="none"
              stroke={`url(#${activeGradId})`}
              strokeWidth="2.25"
              strokeLinecap="round"
            />
            {/* Flowing Energy Pulse */}
            <path
              d={cable.d}
              fill="none"
              stroke={`url(#${energyGradId})`}
              strokeWidth="2.75"
              strokeDasharray="16 24"
              strokeLinecap="round"
              filter={`url(#${glowFilterId})`}
              className="animate-cable-flow"
            />

            {/* Active Card Connector Port Socket */}
            <g transform={`translate(${cable.x2}, ${cable.y2})`}>
              <circle
                r="9"
                fill="rgba(249, 115, 22, 0.18)"
                className="animate-socket-pulse"
                style={{ transformOrigin: "0px 0px" }}
              />
              <circle
                r="5.5"
                fill="#0b0d15"
                stroke="#fdba74"
                strokeWidth="1.6"
                filter={`url(#${glowFilterId})`}
              />
              <circle r="2.3" fill="#ffffff" />
            </g>
          </g>
        ))}

      {/* Central Hub Output Socket */}
      <g transform={`translate(${geometry.hub.x}, ${geometry.hub.y})`}>
        <circle
          r="9.5"
          fill="rgba(249, 115, 22, 0.2)"
          className="animate-socket-pulse"
          style={{ transformOrigin: "0px 0px" }}
        />
        <circle
          r="5.5"
          fill="#0f121e"
          stroke="#f97316"
          strokeWidth="1.75"
          filter={`url(#${glowFilterId})`}
        />
        <circle r="2.3" fill="#fed7aa" />
      </g>
    </svg>
  );
}
