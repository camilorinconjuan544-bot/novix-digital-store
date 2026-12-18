"use client";

import Link from "next/link";
import { useState } from "react";
import { ShinobiFoxIcon, ShinobiFoxMark } from "@/components/brand/ShinobiFox";

const TV_CHANNELS = [
  {
    name: "NETFLIX",
    short: "N",
    price: "$219",
    color: "#E50914",
    genre: "SERIES · PELÍCULAS · DOCUMENTALES",
    note: "1 mes · activación hoy",
  },
  {
    name: "PRIME VIDEO",
    short: "P",
    price: "$99",
    color: "#00A8E1",
    genre: "SERIES · CINE · DEPORTES",
    note: "1 mes · activación hoy",
  },
  {
    name: "DISNEY+",
    short: "D+",
    price: "$119",
    color: "#113CCF",
    genre: "DISNEY · PIXAR · MARVEL · STAR WARS",
    note: "1 mes · activación hoy",
  },
  {
    name: "SPOTIFY",
    short: "S",
    price: "$89",
    color: "#1DB954",
    genre: "MÚSICA · PODCASTS · AUDIOBOOKS",
    note: "1 mes · activación hoy",
  },
];

const CUBE_FACES = [
  { name: "NETFLIX", short: "N", price: "$219", color: "#E50914", note: "1 mes · hoy" },
  { name: "PRIME VIDEO", short: "P", price: "$99", color: "#00A8E1", note: "1 mes · hoy" },
  { name: "DISNEY+", short: "D+", price: "$119", color: "#113CCF", note: "1 mes · hoy" },
  { name: "SPOTIFY", short: "S", price: "$89", color: "#1DB954", note: "1 mes · hoy" },
];

const FACE_TRANSFORMS = [
  "rotateY(0deg) translateZ(110px)",
  "rotateY(90deg) translateZ(110px)",
  "rotateY(180deg) translateZ(110px)",
  "rotateY(-90deg) translateZ(110px)",
];

const OS_APPS = {
  netflix: {
    title: "Netflix.app",
    color: "#E50914",
    short: "N",
    price: "$219",
    note: "Plan mensual · activación hoy",
  },
  spotify: {
    title: "Spotify.app",
    color: "#1DB954",
    short: "S",
    price: "$89",
    note: "Música sin anuncios · 1 mes",
  },
  support: {
    title: "Soporte.exe",
    color: "#7C3AED",
    short: "?",
    price: "Humano",
    note: "Respondemos en horario hábil",
  },
  catalog: {
    title: "Catálogo.nx",
    color: "#06B6D4",
    short: "≡",
    price: "6 planes",
    note: "Streaming, música y anime",
  },
} as const;

type OsApp = keyof typeof OS_APPS;

const FIGHTERS = [
  {
    name: "NETFLIX",
    short: "N",
    color: "#E50914",
    price: "$219",
    move: "MARATÓN NO JUTSU",
    stats: { precio: 55, entrega: 96, garantia: 92, popularidad: 99 },
  },
  {
    name: "PRIME VIDEO",
    short: "P",
    color: "#00A8E1",
    price: "$99",
    move: "ENVÍO EXPRESS",
    stats: { precio: 96, entrega: 94, garantia: 88, popularidad: 84 },
  },
  {
    name: "DISNEY+",
    short: "D+",
    color: "#113CCF",
    price: "$119",
    move: "MAGIA INFINITA",
    stats: { precio: 82, entrega: 90, garantia: 90, popularidad: 88 },
  },
  {
    name: "SPOTIFY",
    short: "S",
    color: "#1DB954",
    price: "$89",
    move: "GOLPE DE BAJO",
    stats: { precio: 99, entrega: 99, garantia: 86, popularidad: 91 },
  },
];

function Tag({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`border px-2 py-1 font-mono text-[0.42rem] uppercase tracking-[0.12em] ${
        active ? "border-electric bg-electric text-white" : "border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}

function ConceptShell({
  id,
  n,
  title,
  subtitle,
  children,
  footer,
}: {
  id: string;
  n: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-line">
      <div className="container-nx py-10 lg:py-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.18em] text-electric">
              Concepto {n}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,5vw,4.6rem)] uppercase leading-[0.84]">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-[0.82rem] leading-relaxed text-muted">{subtitle}</p>
        </div>
        <div className="mt-7">{children}</div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          {footer}
        </div>
      </div>
    </section>
  );
}

function TvConcept() {
  const [channel, setChannel] = useState(0);
  const current = TV_CHANNELS[channel];

  return (
    <div className="relative overflow-hidden bg-[#050507] p-3 text-white sm:p-5">
      <div className="tv-scanlines relative border border-white/10 bg-[#09090d] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-3">
            <span className="flex h-6 items-center gap-2 bg-[#E50914] px-2 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              On air
            </span>
            <span className="font-display text-lg uppercase tracking-wide text-white/90">NØVIX TV</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white/40">
            <span>SEÑAL 100%</span>
            <span>22:04</span>
            <span className="text-[#F472B6]">CANAL 0{channel + 1}</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
          <div
            className="relative min-h-[320px] overflow-hidden border border-white/10"
            style={{ background: `linear-gradient(135deg, ${current.color} 0%, #08080b 72%)` }}
          >
            <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 30% 20%, #ffffff33, transparent 55%)" }} />
            <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/70">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F472B6]" />
              REC · EN VIVO
            </div>
            <div className="absolute right-4 top-4">
              <ShinobiFoxMark className="h-14 w-14 drop-shadow-[0_0_18px_rgba(124,58,237,0.55)]" uid="tv-fox" />
            </div>
            <div className="flex h-full min-h-[320px] items-center justify-center">
              <span className="font-display text-[7rem] uppercase leading-none text-white/95 drop-shadow-[0_8px_30px_rgba(0,0,0,0.45)] sm:text-[10rem]">
                {current.short}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/50">
                AHORA · {current.genre}
              </p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-3xl uppercase leading-none">{current.name}</p>
                  <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-white/60">
                    {current.note}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl leading-none">{current.price}</span>
                  <span className="bg-white px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-black">
                    Sintonizar →
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-white/45">Dial de canales</p>
              <span className="font-mono text-[0.38rem] uppercase tracking-[0.12em] text-[#F472B6]">Gira</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {TV_CHANNELS.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setChannel(index)}
                  className={`group border p-3 text-left transition ${
                    index === channel
                      ? "border-[#F472B6] bg-white/[0.08]"
                      : "border-white/10 bg-transparent hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/35">
                      0{index + 1}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: item.color, boxShadow: `0 0 12px ${item.color}` }}
                    />
                  </div>
                  <p className="mt-3 font-display text-2xl uppercase leading-none">{item.short}</p>
                  <p className="mt-1 font-mono text-[0.34rem] uppercase tracking-[0.1em] text-white/45">
                    {item.name}
                  </p>
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/35">
              <span>◀ CANAL</span>
              <span className="text-white/70">0{channel + 1} / 04</span>
              <span>CANAL ▶</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono text-[0.38rem] uppercase tracking-[0.14em] text-white/35">
          <span className="flex items-center gap-2">
            <ShinobiFoxIcon className="h-5 w-5" /> NØVIX BROADCAST SYSTEM
          </span>
          <span>STREAMING · MÚSICA · ANIME</span>
          <span className="text-[#F472B6]">NO SIGNAL? CALL US</span>
        </div>
      </div>
    </div>
  );
}

function CubeConcept() {
  const [active, setActive] = useState(0);
  const rotation = -28 - active * 90;
  const face = CUBE_FACES[active];

  return (
    <div className="chrome-grid relative overflow-hidden border border-line bg-[#dfe3ec] p-4 sm:p-6">
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-electric/20 blur-[90px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-neon/20 blur-[90px]" />
      <div className="relative grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex min-h-[360px] items-center justify-center">
          <div className="absolute bottom-8 h-12 w-56 rounded-full bg-bone/25 blur-2xl" />
          <div className="cube-scene">
            <div
              className="cube relative h-[220px] w-[220px]"
              style={{ transform: `rotateX(-14deg) rotateY(${rotation}deg)` }}
            >
              {CUBE_FACES.map((item, index) => (
                <div
                  key={item.name}
                  className="cube-face flex flex-col items-center justify-center border border-white/25 p-4 text-white shadow-2xl"
                  style={{
                    background: `linear-gradient(145deg, ${item.color} 0%, #0a0a0a 85%)`,
                    transform: FACE_TRANSFORMS[index],
                  }}
                >
                  <span className="font-display text-6xl uppercase leading-none">{item.short}</span>
                  <span className="mt-3 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-white/70">
                    {item.name}
                  </span>
                  <span className="mt-1 font-display text-xl leading-none">{item.price}</span>
                </div>
              ))}
              <div
                className="cube-face border border-white/30"
                style={{
                  background: "linear-gradient(135deg, #f8fafc, #94a3b8 45%, #e2e8f0 70%, #64748b)",
                  transform: "rotateX(90deg) translateZ(110px)",
                }}
              />
              <div
                className="cube-face border border-white/10 bg-[#0a0a0a]"
                style={{ transform: "rotateX(-90deg) translateZ(110px)" }}
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Tag active>CSS 3D</Tag>
            <Tag>Sin Three.js</Tag>
          </div>
          <p className="mt-5 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-electric">
            Cara {active + 1} / 04
          </p>
          <h3 className="mt-2 font-display text-[clamp(2.8rem,5vw,5.4rem)] uppercase leading-[0.82]">
            {face.name}
          </h3>
          <div className="mt-4 flex items-end gap-4">
            <span className="font-display text-4xl leading-none">{face.price}</span>
            <span className="pb-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-muted">
              {face.note}
            </span>
          </div>
          <p className="mt-4 max-w-md text-[0.82rem] leading-relaxed text-muted">
            Arrastra o gira el cubo para cambiar de servicio. La cara frontal manda: arte, precio y
            botón. El fondo y la luz acompañan la cara activa.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CUBE_FACES.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                className={`border px-3 py-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] transition ${
                  index === active
                    ? "border-electric bg-electric text-white"
                    : "border-line bg-surface text-muted hover:border-electric"
                }`}
              >
                {item.short} · {item.name}
              </button>
            ))}
            <button
              onClick={() => setActive((value) => (value + 1) % 4)}
              className="border border-bone/30 px-3 py-2 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-bone transition hover:border-electric hover:text-electric"
            >
              Girar 90° ↻
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function OsConcept() {
  const [app, setApp] = useState<OsApp>("netflix");
  const current = OS_APPS[app];

  const apps: { id: OsApp; label: string; icon: string }[] = [
    { id: "netflix", label: "Netflix.app", icon: "N" },
    { id: "spotify", label: "Spotify.app", icon: "S" },
    { id: "catalog", label: "Catálogo.nx", icon: "≡" },
    { id: "support", label: "Soporte.exe", icon: "?" },
  ];

  return (
    <div className="relative overflow-hidden border border-line bg-[#cfd5e2] p-3 sm:p-5">
      <div className="chrome-grid relative min-h-[560px] overflow-hidden border border-bone/20 bg-[#e7eaf1]">
        <div className="flex items-center justify-between border-b border-bone/15 bg-white/60 px-4 py-2 backdrop-blur">
          <div className="flex items-center gap-3">
            <ShinobiFoxIcon className="h-5 w-5" />
            <span className="font-display text-sm uppercase tracking-wide">NØVIX OS</span>
            <span className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-muted">v2.0</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted">
            <span>SIGNAL 100%</span>
            <span>22:04</span>
          </div>
        </div>

        <div className="grid min-h-[500px] gap-4 p-4 sm:grid-cols-[150px_1fr]">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Escritorio</p>
            {apps.map((item) => (
              <button
                key={item.id}
                onClick={() => setApp(item.id)}
                className={`flex items-center gap-3 border p-2 text-left transition ${
                  app === item.id
                    ? "border-electric bg-white/70 shadow-lg"
                    : "border-transparent hover:border-bone/20 hover:bg-white/40"
                }`}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center border border-black/10 text-sm font-black text-white"
                  style={{ background: OS_APPS[item.id].color }}
                >
                  {item.icon}
                </span>
                <span className="font-mono text-[0.42rem] uppercase tracking-[0.08em]">{item.label}</span>
              </button>
            ))}
            <div className="mt-auto border border-bone/15 bg-white/40 p-3">
              <p className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-muted">Asistente</p>
              <div className="mt-2 flex items-center gap-2">
                <ShinobiFoxMark className="h-8 w-8" uid="os-fox" />
                <p className="text-[0.62rem] leading-snug text-muted">“Abre una app y te guío.”</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="mx-auto max-w-[560px] overflow-hidden border border-bone/30 bg-white/80 shadow-[0_24px_80px_rgba(10,10,10,0.18)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-bone/15 bg-white/70 px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-bone/60">
                    {current.title}
                  </span>
                </div>
                <span className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-muted">─ □ ×</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-electric">
                      {current.title}
                    </p>
                    <p className="mt-2 font-display text-4xl uppercase leading-none">{current.price}</p>
                    <p className="mt-2 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-muted">
                      {current.note}
                    </p>
                  </div>
                  <div
                    className="flex h-24 w-24 shrink-0 items-center justify-center border border-bone/20 text-4xl font-black text-white"
                    style={{ background: `linear-gradient(135deg, ${current.color}, #0a0a0a)` }}
                  >
                    {current.short}
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="border border-bone/15 bg-white/60 p-3">
                    <p className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-muted">Entrega</p>
                    <p className="mt-1 font-display text-lg uppercase leading-none">Hoy</p>
                  </div>
                  <div className="border border-bone/15 bg-white/60 p-3">
                    <p className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-muted">Pago</p>
                    <p className="mt-1 font-display text-lg uppercase leading-none">Nequi</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="bg-electric px-4 py-2.5 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white">
                    Abrir ficha →
                  </span>
                  <span className="border border-bone/20 px-4 py-2.5 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-bone/70">
                    Añadir al carrito
                  </span>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-4 flex max-w-[560px] items-center justify-between border border-bone/20 bg-white/40 px-4 py-2 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-muted backdrop-blur">
              <span>NØVIX OS · TODO EN UN LUGAR</span>
              <span className="text-electric">SIN CONTRASEÑAS</span>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-3">
          <div className="flex items-center gap-2 border border-bone/20 bg-white/65 px-3 py-2 shadow-xl backdrop-blur">
            {apps.map((item) => (
              <button
                key={item.id}
                onClick={() => setApp(item.id)}
                aria-label={item.label}
                className={`flex h-10 w-10 items-center justify-center border text-sm font-black text-white transition hover:-translate-y-1 ${
                  app === item.id ? "border-electric" : "border-black/10"
                }`}
                style={{ background: OS_APPS[item.id].color }}
              >
                {item.icon}
              </button>
            ))}
            <span className="ml-2 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-muted">Dock</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[0.36rem] uppercase tracking-[0.12em] text-white/50">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-1 h-1.5 w-full bg-white/10">
        <div className="h-full" style={{ width: `${value}%`, background: "#F472B6" }} />
      </div>
    </div>
  );
}

function ArcadeConcept() {
  const [selected, setSelected] = useState(0);
  const fighter = FIGHTERS[selected];

  return (
    <div className="arcade-grid relative overflow-hidden border border-line bg-[#07070b] p-3 text-white sm:p-5">
      <div className="tv-scanlines relative border border-white/10 bg-[#09090e] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.18em] text-[#F472B6]">NØVIX ARCADE</p>
            <p className="mt-1 font-display text-2xl uppercase leading-none">Select your fighter</p>
          </div>
          <div className="flex items-center gap-4 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/40">
            <span>PLAYER 1</span>
            <span className="text-[#06B6D4]">CREDIT 01</span>
            <span className="blink text-[#F472B6]">INSERT COIN</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div
            className="relative min-h-[340px] overflow-hidden border border-white/15"
            style={{ background: `linear-gradient(145deg, ${fighter.color} 0%, #08080c 78%)` }}
          >
            <span className="absolute left-4 top-4 border border-white/20 px-2 py-1 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/70">
              P1
            </span>
            <ShinobiFoxMark className="absolute right-4 top-4 h-16 w-16" uid="arcade-fox" />
            <div className="flex h-full min-h-[340px] items-center justify-center">
              <span className="font-display text-[9rem] uppercase leading-none text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                {fighter.short}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-black/80 p-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-3xl uppercase leading-none">{fighter.name}</p>
                  <p className="mt-1 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[#F472B6]">
                    {fighter.move}
                  </p>
                </div>
                <span className="font-display text-3xl leading-none">{fighter.price}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <StatBar label="Precio" value={fighter.stats.precio} />
                <StatBar label="Entrega" value={fighter.stats.entrega} />
                <StatBar label="Garantía" value={fighter.stats.garantia} />
                <StatBar label="Popularidad" value={fighter.stats.popularidad} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {FIGHTERS.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setSelected(index)}
                className={`group relative overflow-hidden border p-3 text-left transition ${
                  index === selected
                    ? "border-[#F472B6] bg-white/[0.08]"
                    : "border-white/10 hover:border-white/35"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.34rem] uppercase tracking-[0.14em] text-white/35">
                    0{index + 1}
                  </span>
                  {index === selected && <span className="text-[0.5rem] text-[#F472B6]">◆</span>}
                </div>
                <div
                  className="mt-3 flex h-20 items-center justify-center text-4xl font-black text-white"
                  style={{ background: `linear-gradient(135deg, ${item.color}, #0a0a0a)` }}
                >
                  {item.short}
                </div>
                <p className="mt-2 font-display text-lg uppercase leading-none">{item.name}</p>
                <p className="font-mono text-[0.36rem] uppercase tracking-[0.1em] text-white/40">{item.price}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <span className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-white/35">
            ◀ ▶ ELEGIR · ENTER CONFIRMAR
          </span>
          <span className="blink bg-[#F472B6] px-4 py-2 font-display text-sm uppercase tracking-[0.14em] text-black">
            Press start
          </span>
        </div>
      </div>
    </div>
  );
}

export function HomeLocurasPreview() {
  return (
    <main className="min-h-screen bg-void text-bone">
      <style>{`
        .tv-scanlines::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px);
          mix-blend-mode: overlay;
        }
        .cube-scene { perspective: 1100px; }
        .cube { transform-style: preserve-3d; transition: transform 0.75s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .cube-face { position: absolute; inset: 0; backface-visibility: hidden; }
        .arcade-grid {
          background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        .blink { animation: nvx-blink 1.1s steps(2, start) infinite; }
        @keyframes nvx-blink { 50% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) {
          .cube { transition: none; }
          .blink { animation: none; }
        }
      `}</style>

      <div className="border-b border-line bg-surface">
        <div className="container-nx flex h-11 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted transition hover:text-electric"
          >
            ← Volver a la tienda
          </Link>
          <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-muted">
            NØVIX / Home lab · 4 conceptos
          </span>
        </div>
      </div>

      <header className="container-nx py-14 lg:py-20">
        <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-electric">Preview de conceptos</p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.8rem,7vw,6.2rem)] uppercase leading-[0.82]">
          4 locuras para la home.
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
          Cuatro mecánicas distintas, no cuatro cambios de color. Cada una se puede aplicar sola.
          NØVIX TV ya está potenciado en la home; los otros tres siguen en preview.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <a href="#tv" className="border border-electric bg-electric px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white">01 · NØVIX TV</a>
          <a href="#cube" className="border border-line px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-muted transition hover:border-electric hover:text-electric">02 · CROMO CUBE</a>
          <a href="#os" className="border border-line px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-muted transition hover:border-electric hover:text-electric">03 · NØVIX OS</a>
          <a href="#arcade" className="border border-line px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-muted transition hover:border-electric hover:text-electric">04 · SIGNAL FIGHTERS</a>
        </div>
      </header>

      <ConceptShell
        id="tv"
        n="01"
        title="NØVIX TV"
        subtitle="La home deja de ser una página y se convierte en un canal en vivo. El usuario no scrollea: cambia de señal."
        footer={
          <>
            <Tag active>Ya en la home</Tag>
            <Link href="/" className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric underline-offset-4 hover:underline">
              Ver NØVIX TV avanzado →
            </Link>
            <Link href="/preview/admin-tv" className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-[#F472B6] underline-offset-4 hover:underline">
              Probar administrador →
            </Link>
          </>
        }
      >
        <TvConcept />
      </ConceptShell>

      <ConceptShell
        id="cube"
        n="02"
        title="CROMO CUBE"
        subtitle="Un cubo de cromo con una plataforma en cada cara. Girarlo es navegar el catálogo; la cara frontal es la ficha."
        footer={
          <>
            <Tag active>La más visual</Tag>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
              CSS 3D · sin librerías extra
            </span>
          </>
        }
      >
        <CubeConcept />
      </ConceptShell>

      <ConceptShell
        id="os"
        n="03"
        title="NØVIX OS"
        subtitle="La tienda como un escritorio retro-futurista: apps, ventanas, dock y el Shinobi Fox como asistente."
        footer={
          <>
            <Tag active>La más ambiciosa</Tag>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
              Navegación espacial · cada plan es una app
            </span>
          </>
        }
      >
        <OsConcept />
      </ConceptShell>

      <ConceptShell
        id="arcade"
        n="04"
        title="SIGNAL FIGHTERS"
        subtitle="Pantalla de selección de personaje: cada plataforma pelea con precio, entrega, garantía y popularidad."
        footer={
          <>
            <Tag active>La más divertida</Tag>
            <span className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
              Arcade · stats · press start
            </span>
          </>
        }
      >
        <ArcadeConcept />
      </ConceptShell>

      <section className="border-t border-line bg-surface">
        <div className="container-nx py-14 text-center">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Elige una</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-none">
            Dime el número y la construyo.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.8rem] leading-relaxed text-muted">
            Puedes elegir una o mezclar dos. La tienda real sigue igual hasta que me digas cuál va.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex bg-electric px-5 py-3 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-white"
          >
            Ver la home real →
          </Link>
        </div>
      </section>
    </main>
  );
}
