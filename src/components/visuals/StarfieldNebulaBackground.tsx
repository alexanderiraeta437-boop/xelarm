"use client";

import React, { useEffect, useState } from "react";

interface StarNode {
  id: number;
  cx: number;
  cy: number;
  r: number;
  depth: number;
  delay: number;
  fourPoint?: boolean;
}

const STARS: StarNode[] = [
  { id: 1, cx: 8, cy: 14, r: 1.5, depth: 0.4, delay: 0.2 },
  { id: 2, cx: 18, cy: 28, r: 2.4, depth: 0.9, delay: 1.1, fourPoint: true },
  { id: 3, cx: 29, cy: 11, r: 1.2, depth: 0.3, delay: 2.0 },
  { id: 4, cx: 42, cy: 19, r: 1.8, depth: 0.6, delay: 0.6 },
  { id: 5, cx: 58, cy: 9, r: 2.5, depth: 1.0, delay: 1.7, fourPoint: true },
  { id: 6, cx: 71, cy: 23, r: 1.4, depth: 0.5, delay: 2.8 },
  { id: 7, cx: 84, cy: 13, r: 2.2, depth: 0.85, delay: 0.9, fourPoint: true },
  { id: 8, cx: 92, cy: 31, r: 1.3, depth: 0.35, delay: 2.3 },
  { id: 9, cx: 12, cy: 52, r: 1.6, depth: 0.55, delay: 1.5 },
  { id: 10, cx: 26, cy: 67, r: 2.1, depth: 0.75, delay: 3.1, fourPoint: true },
  { id: 11, cx: 48, cy: 58, r: 1.2, depth: 0.25, delay: 0.4 },
  { id: 12, cx: 66, cy: 49, r: 1.7, depth: 0.65, delay: 1.9 },
  { id: 13, cx: 79, cy: 63, r: 2.4, depth: 0.95, delay: 2.6, fourPoint: true },
  { id: 14, cx: 90, cy: 76, r: 1.4, depth: 0.45, delay: 1.2 },
  { id: 15, cx: 15, cy: 86, r: 1.9, depth: 0.7, delay: 0.8 },
  { id: 16, cx: 54, cy: 84, r: 2.2, depth: 0.8, delay: 2.1, fourPoint: true },
];

export function StarfieldNebulaBackground() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const handlePointerMove = (e: PointerEvent) => {
      if (mq.matches) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setOffset({ x: nx * 16, y: ny * 12 });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#07060E]"
      aria-hidden="true"
    >
      {/* Subtle deep purple radial nebulas (#1A103C) */}
      <div
        className="absolute -top-48 left-1/2 h-[640px] w-[960px] -translate-x-1/2 rounded-full opacity-90 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(26, 16, 60, 0.95) 0%, rgba(124, 58, 237, 0.16) 42%, rgba(7, 6, 14, 0) 75%)",
          transform: reducedMotion
            ? "translate(-50%, 0)"
            : `translate(calc(-50% + ${offset.x * 0.45}px), ${offset.y * 0.45}px)`,
        }}
      />
      <div
        className="absolute top-[38%] -left-40 h-[520px] w-[520px] rounded-full opacity-75 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(26, 16, 60, 0.85) 0%, rgba(139, 92, 246, 0.12) 48%, rgba(7, 6, 14, 0) 74%)",
          transform: reducedMotion
            ? "none"
            : `translate(${offset.x * -0.3}px, ${offset.y * 0.35}px)`,
        }}
      />
      <div
        className="absolute -bottom-36 -right-32 h-[560px] w-[560px] rounded-full opacity-70 blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(26, 16, 60, 0.9) 0%, rgba(217, 70, 239, 0.12) 45%, rgba(7, 6, 14, 0) 74%)",
          transform: reducedMotion
            ? "none"
            : `translate(${offset.x * 0.35}px, ${offset.y * -0.3}px)`,
        }}
      />

      {/* Parallax SVG starfield */}
      <svg
        className="h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        {STARS.map((star) => {
          const tx = reducedMotion ? 0 : offset.x * star.depth * 0.9;
          const ty = reducedMotion ? 0 : offset.y * star.depth * 0.9;
          const x = star.cx * 10 + tx;
          const y = star.cy * 10 + ty;
          if (star.fourPoint) {
            const s = star.r * 3.2;
            return (
              <path
                key={star.id}
                d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
                fill="#DDD6FE"
                opacity="0.72"
                className="animate-orbital-star"
                style={{ animationDelay: `${star.delay}s` }}
              />
            );
          }
          return (
            <circle
              key={star.id}
              cx={x}
              cy={y}
              r={star.r}
              fill="#B4B0C8"
              opacity={0.35 + star.depth * 0.45}
            />
          );
        })}
      </svg>
    </div>
  );
}
