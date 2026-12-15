"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function Barcode({ className = "" }: { className?: string }) {
  const bars = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2];
  return (
    <div className={`flex h-8 items-end gap-[2px] ${className}`} aria-hidden="true">
      {bars.map((width, index) => (
        <span key={index} className="h-full bg-current" style={{ width }} />
      ))}
    </div>
  );
}

export function RotatingBadge({
  id,
  className = "",
  tone = "blue",
}: {
  id: string;
  className?: string;
  tone?: "blue" | "ink";
}) {
  const palette = tone === "ink" ? "bg-[#0B0B0B] text-[#EFEDE8]" : "bg-[#1F3BE8] text-[#EFEDE8]";
  return (
    <div
      className={`relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full ${palette} shadow-[0_14px_30px_rgba(23,19,16,0.18)] ${className}`}
    >
      <svg viewBox="0 0 100 100" className="nvx-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" fill="none" />
        </defs>
        <text className="fill-current text-[7.5px] uppercase tracking-[0.16em]">
          <textPath href={`#${id}`}>SEÑAL HUMANA · NØVIX · EDICIÓN 02 · </textPath>
        </text>
      </svg>
      <span className="font-display text-[1.7rem] leading-none">Ø</span>
    </div>
  );
}

export function Waveform({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-6 items-end gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="nvx-wave w-[3px] rounded-full bg-current"
          style={{ height: `${25 + ((index * 29) % 70)}%`, animationDelay: `${index * 0.07}s` }}
        />
      ))}
    </div>
  );
}

export function Dial({
  index,
  total,
  frequency,
  name,
  className = "",
}: {
  index: number;
  total: number;
  frequency: string;
  name: string;
  className?: string;
}) {
  const angle = -120 + (index / Math.max(total - 1, 1)) * 240;
  return (
    <div className={`relative mx-auto aspect-square w-full max-w-[210px] ${className}`}>
      <div className="absolute inset-0 rounded-full border border-[#171310]/20 bg-[#F3EAD8]" />
      <div className="absolute inset-4 rounded-full border border-dashed border-[#171310]/15" />
      <span className="absolute left-1/2 top-3 -translate-x-1/2 font-mono text-[0.45rem] uppercase tracking-[0.14em] text-[#8A7F6E]">
        FM
      </span>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[0.45rem] uppercase tracking-[0.14em] text-[#8A7F6E]">
        AM
      </span>
      <motion.div
        className="absolute bottom-1/2 left-1/2 h-[36%] w-[2px] origin-bottom bg-[#C8552F]"
        animate={{ rotate: angle }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      />
      <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#171310]" />
      <div className="absolute inset-x-0 bottom-8 text-center">
        <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-[#8A7F6E]">Sintonizando</p>
        <p className="ed-mono text-[0.95rem] font-bold text-[#171310]">{frequency} FM</p>
        <p className="mx-auto mt-1 max-w-[110px] truncate text-[0.55rem] uppercase tracking-[0.1em] text-[#6E6559]">
          {name}
        </p>
      </div>
    </div>
  );
}

export function Stamp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block border-2 border-current px-2 py-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] ${className}`}
    >
      {children}
    </span>
  );
}

export function Tape({ className = "" }: { className?: string }) {
  return <span className={`nvx-tape pointer-events-none absolute h-4 w-16 ${className}`} aria-hidden="true" />;
}

export function Postmark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-16 w-16 flex-col items-center justify-center rounded-full border border-current text-center text-[0.42rem] uppercase leading-tight tracking-[0.12em] ${className}`}
      aria-hidden="true"
    >
      <span>NØVIX</span>
      <span>CORREO</span>
      <span>2024</span>
    </div>
  );
}
