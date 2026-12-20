"use client";

import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const PINK = "#F472B6";
const VIOLET = "#7C3AED";
const CYAN = "#06B6D4";
const INK = "#0A0A0A";
const PAPER = "#E6E8EE";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export function NovixSting() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame: frame - 6, fps, config: { damping: 200, stiffness: 90, mass: 0.9 } });
  const titleY = interpolate(intro, [0, 1], [90, 0]);
  const titleScale = interpolate(intro, [0, 1], [0.9, 1]);
  const line = spring({ frame: frame - 46, fps, config: { damping: 200, stiffness: 120 } });
  const tagline = spring({ frame: frame - 98, fps, config: { damping: 200, stiffness: 100 } });
  const small = spring({ frame: frame - 118, fps, config: { damping: 200, stiffness: 100 } });
  const breathe = Math.sin(frame / 16) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: INK, color: PAPER, overflow: "hidden", fontFamily: "Manrope, Arial, sans-serif" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 15%, rgba(124,58,237,.24), transparent 34%), radial-gradient(circle at 82% 78%, rgba(6,182,212,.18), transparent 32%), radial-gradient(circle at 58% 48%, rgba(244,114,182,.14), transparent 38%)",
          transform: `translate(${Math.sin(frame / 42) * 14}px, ${Math.cos(frame / 50) * 10}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          backgroundImage:
            "linear-gradient(rgba(230,232,238,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(230,232,238,.12) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage: "radial-gradient(circle at center, black 10%, transparent 72%)",
          transform: `translateY(${interpolate(frame, [0, 180], [0, -18])}px)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          border: "1px solid rgba(230,232,238,.18)",
          transform: `translate(-50%, -50%) scale(${0.74 + intro * 0.26})`,
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          border: "1px dashed rgba(244,114,182,.28)",
          transform: `translate(-50%, -50%) rotate(${frame * 0.25}deg)`,
        }}
      />
      {[0, 1, 2].map((i) => {
        const p = interpolate(frame, [34 + i * 13, 102 + i * 13], [0, 1], clamp);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 360,
              height: 360,
              borderRadius: "50%",
              border: `1px solid ${i === 0 ? PINK : i === 1 ? VIOLET : CYAN}`,
              transform: `translate(-50%, -50%) scale(${0.5 + p * 1.8})`,
              opacity: (1 - p) * 0.42,
            }}
          />
        );
      })}

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 28%, rgba(230,232,238,.24), rgba(10,10,10,.08) 42%, rgba(10,10,10,0) 70%)",
          filter: "blur(10px)",
          transform: `translate(-50%, -50%) scale(${0.9 + Math.sin(frame / 28) * 0.02})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${PINK}, transparent)`,
          opacity: line * 0.55,
          transform: `scaleX(${line})`,
        }}
      />

      <div style={{ position: "absolute", left: 86, top: 74, display: "flex", alignItems: "center", gap: 14, opacity: small }}>
        <span style={{ width: 10, height: 10, borderRadius: 99, background: PINK, boxShadow: `0 0 22px ${PINK}` }} />
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 14, letterSpacing: 5, textTransform: "uppercase", color: "rgba(230,232,238,.55)" }}>
          12 · Cromo / señal
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 86,
          right: 86,
          top: "50%",
          transform: `translateY(calc(-50% + ${titleY + breathe}px)) scale(${titleScale})`,
          transformOrigin: "left center",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
          <span
            style={{
              fontFamily: "Anton, Arial Narrow, sans-serif",
              fontSize: 232,
              lineHeight: 0.78,
              letterSpacing: -8,
              textTransform: "uppercase",
              color: PAPER,
              textShadow: "0 24px 60px rgba(0,0,0,.45)",
            }}
          >
            NØVIX
          </span>
          <span style={{ marginLeft: 18, marginBottom: 20, width: 16, height: 16, borderRadius: 99, background: PINK, boxShadow: `0 0 30px ${PINK}` }} />
        </div>
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ height: 1, width: 120 * line, background: PINK }} />
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 15, letterSpacing: 10, textTransform: "uppercase", color: "rgba(230,232,238,.62)" }}>
            Digital Store
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 86,
          right: 86,
          bottom: 138,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div style={{ opacity: tagline, transform: `translateY(${(1 - tagline) * 24}px)` }}>
          <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, letterSpacing: 4, textTransform: "uppercase", color: PINK, marginBottom: 10 }}>
            La señal llega
          </div>
          <div style={{ fontFamily: "Anton, Arial Narrow, sans-serif", fontSize: 44, lineHeight: 0.9, letterSpacing: -1, textTransform: "uppercase", color: PAPER }}>
            Tú eliges qué ver.
          </div>
        </div>
        <div style={{ opacity: small, textAlign: "right", fontFamily: "JetBrains Mono, monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(230,232,238,.4)", lineHeight: 1.8 }}>
          <div>Activación humana</div>
          <div>Sin contraseñas</div>
          <div style={{ color: PINK }}>NØVIX / 2026</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,.55) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.12,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
}
