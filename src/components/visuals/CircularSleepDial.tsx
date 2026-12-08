"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { computeSleepDuration, formatMinutesTo24h } from "@/services/syncService";

export interface CircularSleepDialProps {
  bedtimeMinutes: number;
  wakeMinutes: number;
  onChange: (nextBedtimeMinutes: number, nextWakeMinutes: number) => void;
  labels: {
    sleepGoal: string;
    hoursUnit: string;
    minutesUnit: string;
    bedtime: string;
    wake: string;
  };
}

type DragTarget = "bedtime" | "wake" | null;
type DialMode = "12h" | "24h";

const SVG_SIZE = 300;
const CENTER = SVG_SIZE / 2;
const RADIUS = 112;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const STEP_MINUTES = 5;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function snapToStep(minutes: number): number {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  return (Math.round(normalized / STEP_MINUTES) * STEP_MINUTES) % 1440;
}

export function CircularSleepDial({
  bedtimeMinutes,
  wakeMinutes,
  onChange,
  labels,
}: CircularSleepDialProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dragging, setDragging] = useState<DragTarget>(null);
  const [mode, setMode] = useState<DialMode>("12h");
  const prevAngleRef = useRef<number | null>(null);

  const cycleMinutes = mode === "12h" ? 720 : 1440;

  const minutesToAngle = useCallback(
    (mins: number) => {
      const m = ((mins % cycleMinutes) + cycleMinutes) % cycleMinutes;
      return (m / cycleMinutes) * 360;
    },
    [cycleMinutes]
  );

  const bedtimeAngle = minutesToAngle(bedtimeMinutes);
  const wakeAngle = minutesToAngle(wakeMinutes);

  // Arc span in degrees clockwise from bedtimeAngle to wakeAngle
  const rawSpanDeg = (wakeAngle - bedtimeAngle + 360) % 360;
  const arcSpanDeg = rawSpanDeg === 0 ? 360 : rawSpanDeg;
  const arcLength = (arcSpanDeg / 360) * CIRCUMFERENCE;

  const bedtimePos = polarToCartesian(CENTER, CENTER, RADIUS, bedtimeAngle);
  const wakePos = polarToCartesian(CENTER, CENTER, RADIUS, wakeAngle);

  const duration = computeSleepDuration(bedtimeMinutes, wakeMinutes);

  const computeAngleFromClientXY = useCallback((clientX: number, clientY: number): number => {
    const svg = svgRef.current;
    if (!svg) return 0;
    const rect = svg.getBoundingClientRect();
    const scaleX = SVG_SIZE / rect.width;
    const scaleY = SVG_SIZE / rect.height;
    const x = (clientX - rect.left) * scaleX - CENTER;
    const y = (clientY - rect.top) * scaleY - CENTER;
    // Math.atan2 returns angle from +X axis; +90deg shifts 0deg to 12 o'clock top
    const rad = Math.atan2(y, x);
    return ((rad * 180) / Math.PI + 90 + 360) % 360;
  }, []);

  const updateHandleFromAngle = useCallback(
    (target: "bedtime" | "wake", newAngle: number) => {
      const currentMinutes = target === "bedtime" ? bedtimeMinutes : wakeMinutes;
      let nextMinutes: number;

      if (mode === "24h") {
        nextMinutes = snapToStep((newAngle / 360) * 1440);
      } else {
        // 12h clock face: preserve AM/PM half-day unless crossing 12 o'clock
        const prevAngle = prevAngleRef.current ?? minutesToAngle(currentMinutes);
        let isPM = currentMinutes >= 720;

        if (prevAngle > 270 && newAngle < 90) {
          isPM = !isPM;
        } else if (prevAngle < 90 && newAngle > 270) {
          isPM = !isPM;
        }

        const withinHalfDay = (newAngle / 360) * 720;
        nextMinutes = snapToStep(withinHalfDay + (isPM ? 720 : 0));
      }

      prevAngleRef.current = newAngle;

      if (target === "bedtime") {
        if (nextMinutes !== bedtimeMinutes) {
          onChange(nextMinutes, wakeMinutes);
        }
      } else {
        if (nextMinutes !== wakeMinutes) {
          onChange(bedtimeMinutes, nextMinutes);
        }
      }
    },
    [bedtimeMinutes, wakeMinutes, mode, minutesToAngle, onChange]
  );

  const handlePointerDownHandle = (
    target: "bedtime" | "wake",
    e: React.PointerEvent<SVGGElement>
  ) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      svgRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if synthetic event
    }
    prevAngleRef.current = target === "bedtime" ? bedtimeAngle : wakeAngle;
    setDragging(target);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    const angle = computeAngleFromClientXY(e.clientX, e.clientY);
    updateHandleFromAngle(dragging, angle);
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (!dragging || e.touches.length === 0) return;
    const touch = e.touches[0];
    const angle = computeAngleFromClientXY(touch.clientX, touch.clientY);
    updateHandleFromAngle(dragging, angle);
  };

  const endDrag = (e?: React.PointerEvent<SVGSVGElement>) => {
    if (dragging && e) {
      try {
        if (svgRef.current?.hasPointerCapture(e.pointerId)) {
          svgRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    }
    setDragging(null);
    prevAngleRef.current = null;
  };

  useEffect(() => {
    const onWindowUp = () => {
      setDragging(null);
      prevAngleRef.current = null;
    };
    window.addEventListener("pointerup", onWindowUp);
    window.addEventListener("touchend", onWindowUp);
    return () => {
      window.removeEventListener("pointerup", onWindowUp);
      window.removeEventListener("touchend", onWindowUp);
    };
  }, []);

  const handleTrackClick = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragging) return;
    const angle = computeAngleFromClientXY(e.clientX, e.clientY);
    const distBed = Math.min(
      Math.abs(angle - bedtimeAngle),
      360 - Math.abs(angle - bedtimeAngle)
    );
    const distWake = Math.min(
      Math.abs(angle - wakeAngle),
      360 - Math.abs(angle - wakeAngle)
    );
    const nearest: "bedtime" | "wake" = distBed <= distWake ? "bedtime" : "wake";
    prevAngleRef.current = nearest === "bedtime" ? bedtimeAngle : wakeAngle;
    updateHandleFromAngle(nearest, angle);
  };

  const handleKeyAdjust = (
    target: "bedtime" | "wake",
    e: React.KeyboardEvent<SVGGElement>
  ) => {
    const delta = e.key === "ArrowRight" || e.key === "ArrowUp" ? 15 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -15 : 0;
    if (delta === 0) return;
    e.preventDefault();
    if (target === "bedtime") {
      onChange(((bedtimeMinutes + delta) % 1440 + 1440) % 1440, wakeMinutes);
    } else {
      onChange(bedtimeMinutes, ((wakeMinutes + delta) % 1440 + 1440) % 1440);
    }
  };

  const tickCount = mode === "12h" ? 48 : 48;
  const cardinalLabels =
    mode === "12h"
      ? [
          { angle: 0, text: "12" },
          { angle: 90, text: "3" },
          { angle: 180, text: "6" },
          { angle: 270, text: "9" },
        ]
      : [
          { angle: 0, text: "00" },
          { angle: 90, text: "06" },
          { angle: 180, text: "12" },
          { angle: 270, text: "18" },
        ];

  return (
    <div className="flex flex-col items-center">
      {/* 12h / 24h Dial Mode Switcher */}
      <div className="mb-2 inline-flex items-center gap-1 rounded-full border border-violet-500/25 bg-[#07060E]/70 p-1 text-[11px]">
        <button
          type="button"
          onClick={() => setMode("12h")}
          className={`rounded-full px-2.5 py-0.5 font-medium transition ${
            mode === "12h"
              ? "bg-violet-600/80 text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]"
              : "text-[#B4B0C8] hover:text-white"
          }`}
        >
          12h (12·3·6·9)
        </button>
        <button
          type="button"
          onClick={() => setMode("24h")}
          className={`rounded-full px-2.5 py-0.5 font-medium transition ${
            mode === "24h"
              ? "bg-fuchsia-600/80 text-white shadow-[0_0_12px_rgba(217,70,239,0.5)]"
              : "text-[#B4B0C8] hover:text-white"
          }`}
        >
          24h
        </button>
      </div>

      {/* Interactive SVG Circular Dial */}
      <div className="relative w-full max-w-[292px] select-none">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          className={`h-auto w-full touch-none ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
          onPointerDown={handleTrackClick}
          onPointerMove={handlePointerMove}
          onTouchMove={handleTouchMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          role="group"
          aria-label="Xelarm Interactive Sleep Dial"
        >
          <defs>
            <linearGradient id="sleepArcGradient" x1="30" y1="30" x2="270" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#D946EF" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <filter id="arcGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="handleShadow" x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#EC4899" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Outer subtle bezel */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS + 20}
            fill="rgba(7, 6, 14, 0.48)"
            stroke="rgba(139, 92, 246, 0.16)"
            strokeWidth="1"
          />

          {/* Dark circular track */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="rgba(26, 16, 60, 0.9)"
            strokeWidth="22"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="rgba(139, 92, 246, 0.14)"
            strokeWidth="22"
          />

          {/* Soft glow layer behind active arc */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="url(#sleepArcGradient)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${CIRCUMFERENCE}`}
            strokeDashoffset={0}
            opacity="0.32"
            filter="url(#arcGlowFilter)"
            transform={`rotate(${bedtimeAngle - 90} ${CENTER} ${CENTER})`}
          />

          {/* Active sleep arc using stroke-dasharray / stroke-dashoffset */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="url(#sleepArcGradient)"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${CIRCUMFERENCE}`}
            strokeDashoffset={0}
            transform={`rotate(${bedtimeAngle - 90} ${CENTER} ${CENTER})`}
          />

          {/* Inner tick marks and subdivisions */}
          {Array.from({ length: tickCount }).map((_, idx) => {
            const angle = (idx / tickCount) * 360;
            const isMajor = idx % 4 === 0;
            const p1 = polarToCartesian(CENTER, CENTER, RADIUS - 19, angle);
            const p2 = polarToCartesian(
              CENTER,
              CENTER,
              isMajor ? RADIUS - 27 : RADIUS - 23,
              angle
            );
            return (
              <line
                key={idx}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={isMajor ? "rgba(255, 255, 255, 0.42)" : "rgba(180, 176, 200, 0.22)"}
                strokeWidth={isMajor ? "1.8" : "1"}
                strokeLinecap="round"
              />
            );
          })}

          {/* Cardinal hour labels (12, 3, 6, 9 or 00, 06, 12, 18) */}
          {cardinalLabels.map((lbl) => {
            const pos = polarToCartesian(CENTER, CENTER, RADIUS - 38, lbl.angle);
            return (
              <text
                key={lbl.text}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#B4B0C8"
                fontSize="12"
                fontWeight="600"
                className="tabular-clock pointer-events-none"
              >
                {lbl.text}
              </text>
            );
          })}

          {/* Center readout inside dial */}
          <text
            x={CENTER}
            y={CENTER - 18}
            textAnchor="middle"
            fill="#B4B0C8"
            fontSize="10.5"
            fontWeight="500"
            letterSpacing="0.08em"
            className="pointer-events-none uppercase"
          >
            {labels.sleepGoal}
          </text>
          <text
            x={CENTER}
            y={CENTER + 8}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="700"
            className="tabular-clock pointer-events-none"
          >
            {String(duration.hours).padStart(2, "0")} {labels.hoursUnit}{" "}
            {String(duration.minutes).padStart(2, "0")} {labels.minutesUnit}
          </text>
          <text
            x={CENTER}
            y={CENTER + 31}
            textAnchor="middle"
            fill="#D946EF"
            fontSize="11"
            fontWeight="600"
            className="tabular-clock pointer-events-none"
          >
            {formatMinutesTo24h(bedtimeMinutes)} → {formatMinutesTo24h(wakeMinutes)}
          </text>

          {/* Draggable Handle 1: Bedtime (Moon icon) */}
          <g
            transform={`translate(${bedtimePos.x}, ${bedtimePos.y})`}
            onPointerDown={(e) => handlePointerDownHandle("bedtime", e)}
            onKeyDown={(e) => handleKeyAdjust("bedtime", e)}
            role="slider"
            tabIndex={0}
            aria-label={labels.bedtime}
            aria-valuemin={0}
            aria-valuemax={1435}
            aria-valuenow={bedtimeMinutes}
            className="cursor-grab focus:outline-none active:cursor-grabbing"
            filter="url(#handleShadow)"
          >
            <circle r="22" fill="transparent" />
            <circle
              r="14"
              fill="#120E24"
              stroke="#8B5CF6"
              strokeWidth="2.4"
            />
            {/* Crescent moon vector icon */}
            <path
              d="M2.2 -5.5C-1.2 -5.2 -3.8 -2.4 -3.8 1C-3.8 4.6 -0.9 7.5 2.7 7.5C4.4 7.5 5.9 6.8 7 5.7C6.2 6 5.3 6.2 4.4 6.2C0.6 6.2 -2.4 3.1 -2.4 -0.7C-2.4 -2.6 -1.6 -4.3 -0.4 -5.5C0.4 -5.6 1.3 -5.6 2.2 -5.5Z"
              fill="#C4B5FD"
              transform="translate(-1.2, -1) scale(0.95)"
            />
          </g>

          {/* Draggable Handle 2: Wake Up (Bell icon) */}
          <g
            transform={`translate(${wakePos.x}, ${wakePos.y})`}
            onPointerDown={(e) => handlePointerDownHandle("wake", e)}
            onKeyDown={(e) => handleKeyAdjust("wake", e)}
            role="slider"
            tabIndex={0}
            aria-label={labels.wake}
            aria-valuemin={0}
            aria-valuemax={1435}
            aria-valuenow={wakeMinutes}
            className="cursor-grab focus:outline-none active:cursor-grabbing"
            filter="url(#handleShadow)"
          >
            <circle r="22" fill="transparent" />
            <circle
              r="14"
              fill="#120E24"
              stroke="#EC4899"
              strokeWidth="2.4"
            />
            {/* Bell vector icon */}
            <path
              d="M0 -5.6C-2.3 -5.6 -4.1 -3.8 -4.1 -1.5V1.6L-5.4 3.2V4H5.4V3.2L4.1 1.6V-1.5C4.1 -3.8 2.3 -5.6 0 -5.6ZM-1.5 5.2C-1.2 5.9 -0.6 6.4 0 6.4C0.6 6.4 1.2 5.9 1.5 5.2H-1.5Z"
              fill="#F9A8D4"
            />
          </g>
        </svg>
      </div>

      {/* Live readout cards below dial */}
      <div className="mt-3 grid w-full grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/65 px-3 py-2">
          <div className="flex items-center gap-1.5 text-[11px] text-[#B4B0C8]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#8B5CF6]" />
            {labels.bedtime}
          </div>
          <div className="tabular-clock mt-0.5 text-lg font-bold text-white">
            {formatMinutesTo24h(bedtimeMinutes)}
          </div>
        </div>
        <div className="rounded-xl border border-pink-500/25 bg-[#07060E]/65 px-3 py-2">
          <div className="flex items-center gap-1.5 text-[11px] text-[#B4B0C8]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#EC4899]" />
            {labels.wake}
          </div>
          <div className="tabular-clock mt-0.5 text-lg font-bold text-white">
            {formatMinutesTo24h(wakeMinutes)}
          </div>
        </div>
      </div>
    </div>
  );
}
