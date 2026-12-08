"use client";

import React from "react";

interface XelarmLogoSVGProps {
  size?: number;
  animate?: boolean;
  className?: string;
}

export function XelarmLogoSVG({
  size = 40,
  animate = true,
  className = "",
}: XelarmLogoSVGProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="xelarmShieldGrad" x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="xelarmShieldFill" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0.16" />
        </linearGradient>
        <filter id="xelarmLogoGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Shield backdrop */}
      <path
        d="M32 6L52 14.5V30.5C52 43.2 43.4 53.6 32 58C20.6 53.6 12 43.2 12 30.5V14.5L32 6Z"
        fill="url(#xelarmShieldFill)"
      />

      {/* Progressive vector-drawn shield contour */}
      <path
        d="M32 6L52 14.5V30.5C52 43.2 43.4 53.6 32 58C20.6 53.6 12 43.2 12 30.5V14.5L32 6Z"
        stroke="url(#xelarmShieldGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#xelarmLogoGlow)"
        className={animate ? "animate-svg-draw" : undefined}
        style={animate ? ({ "--stroke-len": 210 } as React.CSSProperties) : undefined}
      />

      {/* Inner precision dial ring */}
      <circle
        cx="32"
        cy="31"
        r="11.5"
        stroke="url(#xelarmShieldGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        className={animate ? "animate-svg-draw" : undefined}
        style={
          animate
            ? ({ "--stroke-len": 80, animationDelay: "0.25s" } as React.CSSProperties)
            : undefined
        }
      />

      {/* Xela precision hands / crescent chime */}
      <path
        d="M32 23.5V31L37.5 34.2"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "animate-svg-draw" : undefined}
        style={
          animate
            ? ({ "--stroke-len": 30, animationDelay: "0.45s" } as React.CSSProperties)
            : undefined
        }
      />

      {/* Top crown bell node */}
      <circle cx="32" cy="15.5" r="2" fill="#EC4899" />
    </svg>
  );
}
