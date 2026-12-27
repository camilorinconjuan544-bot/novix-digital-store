"use client";

import { useId } from "react";
import { clsx } from "clsx";

type GraffitiLogoVariant = "full" | "compact" | "stacked" | "mark";
type Tone = "dark" | "light";

function Crown({ className = "" }: { className?: string }) {
  return (
    <g className={className} transform="translate(205 8) scale(0.92)">
      <path
        d="M3 44 0 8 22 22 39 0 56 22 78 8 75 44Z"
        fill="#7c3aed"
        stroke="#070709"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M6 44h66" stroke="#070709" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 39h61" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M39 10v22" stroke="#2e1065" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

function Spark({ className = "" }: { className?: string }) {
  return (
    <path
      className={className}
      d="M0-15 3.4-3.4 15 0 3.4 3.4 0 15-3.4 3.4-15 0-3.4-3.4Z"
      fill="#e8e6ea"
    />
  );
}

export function GraffitiLogo({
  variant = "full",
  className,
  tone = "dark",
}: {
  variant?: GraffitiLogoVariant;
  className?: string;
  tone?: Tone;
}) {
  const uid = useId().replace(/:/g, "");
  const silverId = `novix-silver-${uid}`;
  const roughId = `novix-rough-${uid}`;

  if (variant === "mark") {
    return (
      <svg viewBox="0 0 92 66" className={clsx("block", className)} role="img" aria-label="NØVIX">
        <path
          d="M4 52 0 10 27 28 46 2 65 28 92 10 88 52Z"
          fill="#7c3aed"
          stroke="#070709"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M8 52h80" stroke="#070709" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  const compact = variant === "compact";
  const stacked = variant === "stacked";
  const full = variant === "full" || stacked;
  const viewBox = compact ? "0 0 460 130" : stacked ? "0 0 520 330" : "0 0 620 260";
  const textY = compact ? 100 : 148;
  const fontSize = compact ? 96 : 134;
  const textLength = compact ? 400 : 545;
  const textX = compact ? 24 : 34;

  return (
    <svg
      viewBox={viewBox}
      className={clsx("block overflow-visible", className)}
      role="img"
      aria-label="NØVIX — Tu entretenimiento. Sin límites."
    >
      <defs>
        <linearGradient id={silverId} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset="0.42" stopColor="#e8e6ea" />
          <stop offset="0.72" stopColor="#b9b7c2" />
          <stop offset="1" stopColor="#f4f4f5" />
        </linearGradient>
        <filter id={roughId} x="-15%" y="-25%" width="130%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.08" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g transform={stacked ? "translate(30 10) scale(0.92)" : undefined} filter={compact ? undefined : `url(#${roughId})`}>
        <g transform="skewX(-6)">
          <text
            x={textX}
            y={textY}
            textLength={textLength}
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Anton, Impact, sans-serif"
            fontSize={fontSize}
            fill={compact ? "#e8e6ea" : `url(#${silverId})`}
            stroke={tone === "light" ? "#070709" : "#111116"}
            strokeWidth="3"
            paintOrder="stroke"
            letterSpacing="-2"
          >
            NØVIX
          </text>
          <Crown />
        </g>
        <path
          d={compact ? "M28 116 C120 104 306 108 432 100" : "M38 202 C170 184 405 190 584 174"}
          fill="none"
          stroke="#7c3aed"
          strokeWidth={compact ? 5 : 7}
          strokeLinecap="round"
          opacity="0.95"
        />
        <path
          d={compact ? "M44 123 C150 113 315 116 419 108" : "M56 211 C190 196 380 201 566 188"}
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <g transform={compact ? "translate(420 25)" : "translate(570 30)"}>
          <Spark />
        </g>
      </g>

      {full && (
        <text
          x={compact ? 28 : 38}
          y={compact ? 128 : stacked ? 278 : 240}
          fontFamily="Manrope, sans-serif"
          fontSize={compact ? 13 : 18}
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="3.4"
          fill="#e8e6ea"
          opacity="0.9"
        >
          TU ENTRETENIMIENTO. SIN LÍMITES.
        </text>
      )}
    </svg>
  );
}
