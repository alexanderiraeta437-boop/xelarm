"use client";

import React from "react";

interface CrescentMoonSVGProps {
  className?: string;
  active?: boolean;
}

export function CrescentMoonSVG({ className = "", active = true }: CrescentMoonSVGProps) {
  return (
    <svg
      viewBox="0 0 260 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Xelarm Crescent Moon Vector"
    >
      <defs>
        {/* Strict palette gradient: electric violet (#8B5CF6) to vibrant magenta (#EC4899) */}
        <linearGradient id="xelaMoonGradient" x1="56" y1="36" x2="196" y2="204" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="52%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>

        <linearGradient id="xelaMoonInnerGlow" x1="64" y1="44" x2="178" y2="192" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#D946EF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0.7" />
        </linearGradient>

        <radialGradient id="xelaMoonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity={active ? "0.34" : "0.14"} />
          <stop offset="55%" stopColor="#D946EF" stopOpacity={active ? "0.14" : "0.05"} />
          <stop offset="100%" stopColor="#07060E" stopOpacity="0" />
        </radialGradient>

        {/* Outer glow using feGaussianBlur */}
        <filter id="moonOuterGlow" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="8" result="blurGlow" />
          <feColorMatrix
            in="blurGlow"
            type="matrix"
            values="1 0 0 0 0.1  0 1 0 0 0  0 0 1 0 0.25  0 0 0 0.85 0"
            result="tintedGlow"
          />
          <feMerge>
            <feMergeNode in="tintedGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="starSparkleGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Atmospheric halo */}
      <circle cx="130" cy="120" r="102" fill="url(#xelaMoonHalo)" />

      {/* Subtle orbital trajectory rings */}
      <circle
        cx="130"
        cy="120"
        r="92"
        stroke="rgba(139, 92, 246, 0.22)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="130"
        cy="120"
        r="72"
        stroke="rgba(236, 72, 153, 0.16)"
        strokeWidth="1"
      />

      {/* Crescent moon fill with outer glow */}
      <g filter="url(#moonOuterGlow)" opacity={active ? 1 : 0.6}>
        <path
          d="M148 44C106.5 46.8 74 81.2 74 123.2C74 167 109.5 202.5 153.3 202.5C174.6 202.5 194 194.1 208.3 180.4C198.4 184 187.7 185.9 176.5 185.9C129.8 185.9 92 148.1 92 101.4C92 77.7 101.7 56.3 117.4 41C127.1 39.2 137.4 40.3 148 44Z"
          fill="url(#xelaMoonGradient)"
        />
        {/* Progressive vector outline draw */}
        <path
          d="M148 44C106.5 46.8 74 81.2 74 123.2C74 167 109.5 202.5 153.3 202.5C174.6 202.5 194 194.1 208.3 180.4C198.4 184 187.7 185.9 176.5 185.9C129.8 185.9 92 148.1 92 101.4C92 77.7 101.7 56.3 117.4 41C127.1 39.2 137.4 40.3 148 44Z"
          stroke="url(#xelaMoonInnerGlow)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-svg-draw"
          style={{ "--stroke-len": 640 } as React.CSSProperties}
        />
      </g>

      {/* Subtle crescent surface highlights */}
      <path
        d="M105 74C96 89 94 111 102 132"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* 4-point orbital sparkles / stars */}
      <g filter="url(#starSparkleGlow)">
        {/* Top right star */}
        <path
          d="M188 42 Q188 56 202 56 Q188 56 188 70 Q188 56 174 56 Q188 56 188 42 Z"
          fill="#FFFFFF"
          className="animate-orbital-star"
          style={{ animationDelay: "0s" }}
        />
        {/* Mid right magenta star */}
        <path
          d="M216 96 Q216 105 225 105 Q216 105 216 114 Q216 105 207 105 Q216 105 216 96 Z"
          fill="#EC4899"
          className="animate-orbital-star"
          style={{ animationDelay: "1.1s" }}
        />
        {/* Left orbital violet star */}
        <path
          d="M46 84 Q46 94 56 94 Q46 94 46 104 Q46 94 36 94 Q46 94 46 84 Z"
          fill="#8B5CF6"
          className="animate-orbital-star"
          style={{ animationDelay: "2.1s" }}
        />
        {/* Bottom left small star */}
        <path
          d="M64 166 Q64 173 71 173 Q64 173 64 180 Q64 173 57 173 Q64 173 64 166 Z"
          fill="#DDD6FE"
          className="animate-orbital-star"
          style={{ animationDelay: "0.7s" }}
        />
        {/* Micro orbital dots */}
        <circle cx="164" cy="96" r="2.2" fill="#F5D0FE" opacity="0.85" />
        <circle cx="182" cy="134" r="1.8" fill="#8B5CF6" opacity="0.8" />
        <circle cx="54" cy="132" r="1.6" fill="#EC4899" opacity="0.75" />
      </g>
    </svg>
  );
}
