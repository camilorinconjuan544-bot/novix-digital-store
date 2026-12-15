"use client";

import Link from "next/link";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Cover } from "@/components/editorial/Cover";
import { DialLogo } from "@/components/brand/DialLogo";
import { MascotNova } from "@/components/brand/MascotNova";
import { Barcode, Postmark, Stamp, Waveform, RotatingBadge } from "@/components/nvx/Bits";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MOCK_PRODUCTS, type MockProduct } from "@/components/preview-a/data";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";

function product(slug: string): MockProduct {
  return MOCK_PRODUCTS.find((item) => item.slug === slug) ?? MOCK_PRODUCTS[0];
}

const NETFLIX = product("netflix");
const DISNEY = product("disney-plus");
const SPOTIFY = product("spotify-premium");

function usePremium(strength = 14) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  const lx = useMotionValue(50);
  const ly = useMotionValue(50);
  const lightX = useSpring(lx, { stiffness: 50, damping: 20 });
  const lightY = useSpring(ly, { stiffness: 50, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${lightX}% ${lightY}%, rgba(242,193,78,0.16), transparent 62%)`;

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    px.set((nx - 0.5) * strength);
    py.set((ny - 0.5) * strength);
    lx.set(nx * 100);
    ly.set(ny * 100);
  };

  const onLeave = () => {
    px.set(0);
    py.set(0);
    lx.set(50);
    ly.set(50);
  };

  return { sx, sy, spotlight, onMove, onLeave, reduce };
}

function Spotlight({ background }: { background: MotionValue<string> }) {
  return <motion.div className="pointer-events-none absolute inset-0" style={{ background }} aria-hidden="true" />;
}

function GoldText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#E8C27A] via-[#F6E3B4] to-[#C08A2E] bg-clip-text text-transparent">
      {children}
    </span>
  );
}

function GoldRule({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-gradient-to-r from-transparent via-[#D9A441]/70 to-transparent ${className}`} />;
}

function Cta({
  href,
  children,
  variant = "gold",
  icon = "arrowRight",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "cobalt" | "paper" | "ghost";
  icon?: IconName;
  external?: boolean;
}) {
  const styles = {
    gold: "bg-[#FFB020] text-[#171310] hover:bg-[#E8C27A]",
    cobalt: "bg-[#1F3BE8] text-white hover:bg-[#1B33B8]",
    paper: "border border-[#171310]/20 bg-[#F3EAD8] text-[#171310] hover:bg-white",
    ghost: "border border-[#F3EAD8]/25 text-[#F3EAD8] hover:bg-[#F3EAD8] hover:text-[#171310]",
  }[variant];

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex h-11 items-center justify-center gap-2 px-4 text-[0.78rem] font-semibold transition ${styles}`}
    >
      {children}
      <Icon name={icon} size={14} />
    </a>
  );
}

function Chip({
  children,
  icon,
  tone = "dark",
}: {
  children: ReactNode;
  icon?: IconName;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] ${
        tone === "dark" ? "border-[#F3EAD8]/15 text-[#F3EAD8]/55" : "border-[#171310]/15 text-[#6E6559]"
      }`}
    >
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

function MockTop({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
      <DialLogo markClassName="h-8 w-8" wordmarkClassName="text-[1.05rem] text-[#F3EAD8]" />
      <p className="text-right font-mono text-[0.48rem] uppercase tracking-[0.16em] text-[#F3EAD8]/40">{label}</p>
    </div>
  );
}

function ScanBarcode({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Barcode className={tone === "dark" ? "text-[#171310]/60" : "text-[#F3EAD8]/60"} />
      <motion.span
        className="absolute inset-y-0 w-px bg-[#D9A441]"
        animate={reduce ? undefined : { x: ["0%", "100%"] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function NovaMedallion({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-36 w-36 items-center justify-center rounded-full border border-[#D9A441]/60 bg-[#F3EAD8] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${className}`}
    >
      <MascotNova pose="support" bare className="nvx-duotone h-28 w-auto" label="NØVA, mascota de NØVIX" />
      <span className="absolute -bottom-2 rounded-full bg-[#D9A441] px-3 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-[#171310]">
        NØVA
      </span>
    </div>
  );
}

function FoilSweep({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ background: "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.2) 45%, transparent 60%)" }}
      animate={reduce ? undefined : { x: ["-120%", "120%"] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
      aria-hidden="true"
    />
  );
}

function Orbs() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#1F3BE8]/30 blur-3xl"
        animate={reduce ? undefined : { y: [0, -20, 0], x: [0, 12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#C8552F]/20 blur-3xl"
        animate={reduce ? undefined : { y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Beam() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="pointer-events-none absolute -top-1/2 left-1/3 h-[200%] w-40 rotate-[18deg] bg-gradient-to-b from-[#FFB020]/25 via-[#FFB020]/5 to-transparent blur-2xl"
      animate={reduce ? undefined : { x: ["-20%", "30%", "-20%"], opacity: [0.35, 0.75, 0.35] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    />
  );
}

function FloatingCover({
  item,
  className = "",
  depth = 10,
  rotate = 0,
  delay = 0,
  sx,
  sy,
  ratio = "aspect-[4/3]",
  glow = false,
}: {
  item: MockProduct;
  className?: string;
  depth?: number;
  rotate?: number;
  delay?: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  ratio?: string;
  glow?: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(sx, (value) => value * depth);
  const y = useTransform(sy, (value) => value * depth);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x, y }}
      initial={reduce ? false : { opacity: 0, y: 30, rotate: rotate - 4, scale: 0.94 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { scale: 1.04, rotate: rotate + 1, zIndex: 30 }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [rotate, rotate + 1, rotate] }}
        transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <div
          className={
            glow
              ? "shadow-[0_30px_80px_rgba(36,64,216,0.35)] ring-1 ring-[#D9A441]/30"
              : "shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
          }
        >
          <Cover product={item} ratio={ratio} />
        </div>
      </motion.div>
    </motion.div>
  );
}

function Float({
  children,
  className = "",
  delay = 0,
  rotate = 0,
  amplitude = 6,
  sx,
  sy,
  depth = 6,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
  amplitude?: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  depth?: number;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(sx, (value) => value * depth);
  const y = useTransform(sy, (value) => value * depth);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x, y }}
      initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: rotate - 6 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1, rotate }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 100, damping: 18, delay }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -amplitude, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Ticker({ items, className = "" }: { items: string[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        {[0, 1].map((group) => (
          <div key={group} className="flex gap-8">
            {items.map((item) => (
              <span key={`${group}-${item}`}>{item}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function PremiumFrame({
  number,
  name,
  idea,
  fit,
  children,
}: {
  number: string;
  name: string;
  idea: string;
  fit: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#D9A441]/25 pt-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[0.6rem] tracking-[0.18em] text-[#D9A441]">{number}</span>
          <h2 className="ed-serif text-3xl font-black leading-none text-[#F3EAD8]">{name}</h2>
        </div>
        <div className="max-w-xl text-right">
          <p className="text-[0.82rem] leading-relaxed text-[#F3EAD8]/55">{idea}</p>
          <p className="mt-1 text-[0.7rem] leading-relaxed text-[#D9A441]">Ideal si {fit}</p>
        </div>
      </div>
      <div className="mt-5 overflow-hidden border border-white/10 bg-[#0B0A09]">{children}</div>
    </section>
  );
}

function NocturnoHero() {
  const { sx, sy, spotlight, onMove, onLeave } = usePremium();

  return (
    <div className="relative overflow-hidden bg-[#0B0A09] p-5 sm:p-8 lg:p-10" onPointerMove={onMove} onPointerLeave={onLeave}>
      <Spotlight background={spotlight} />
      <div className="nvx-grain pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative">
        <MockTop label="Edición nocturna · Colombia" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB020]" />
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#D9A441]">On air · señal humana</span>
              <Waveform className="h-4 w-16 text-[#FFB020]" />
            </div>
            <h3 className="ed-serif mt-4 text-[clamp(2.9rem,5.2vw,5.4rem)] font-black leading-[0.84] tracking-[-0.055em] text-[#F3EAD8]">
              Tu entretenimiento,
              <br />
              <GoldText><em>con señal humana.</em></GoldText>
            </h3>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-[#F3EAD8]/60">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
              los pasos por WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Cta href="/#planes">Sintoniza tu plan</Cta>
              <Cta href="/#como" variant="ghost">Cómo funciona</Cta>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip icon="lock">Sin contraseñas</Chip>
              <Chip icon="check">Pago validado</Chip>
              <Chip icon="headset">Seguimiento real</Chip>
            </div>
            <GoldRule className="mt-8" />
          </div>
          <div className="relative hidden min-h-[470px] lg:block">
            <motion.div
              className="absolute bottom-6 left-0 w-[56%] -rotate-2 border border-[#D9A441]/40 bg-[#F3EAD8] p-4 text-[#171310] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ rotate: 0, y: -4 }}
            >
              <FoilSweep className="opacity-60" />
              <div className="relative">
                <div className="flex items-center justify-between gap-2 border-b border-[#171310]/15 pb-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#6E6559]">
                  <span>NØVIX / Expediente 02</span>
                  <span>Señal humana</span>
                </div>
                <p className="ed-serif mt-4 text-[2rem] font-black leading-[0.9]">Cada pantalla<br />tiene una persona.</p>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <ScanBarcode className="w-28" tone="dark" />
                  <span className="font-mono text-[0.45rem] tracking-[0.12em]">NVX-8F2K</span>
                </div>
              </div>
            </motion.div>
            <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={14} rotate={4} delay={0.15} glow className="right-0 top-0 w-[46%]" />
            <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={22} rotate={-5} delay={0.25} className="left-0 top-10 w-[34%]" />
            <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={18} rotate={2} delay={0.35} glow className="bottom-0 right-0 w-[38%]" />
            <Float sx={sx} sy={sy} depth={10} rotate={6} delay={0.3} className="right-3 top-1/2">
              <Stamp className="text-[#D9A441]">Pago validado</Stamp>
            </Float>
            <Float sx={sx} sy={sy} depth={8} rotate={-6} delay={0.5} className="left-0 top-0">
              <div className="border border-[#D9A441]/40 bg-[#12100E] px-3 py-2 font-mono text-[0.45rem] uppercase tracking-[0.14em] text-[#D9A441]">
                Plan del mes
              </div>
            </Float>
          </div>
          <div className="mt-8 flex gap-2 lg:hidden">
            {[NETFLIX, DISNEY, SPOTIFY].map((item) => (
              <div key={item.slug} className="w-1/3 -rotate-1 even:rotate-2">
                <Cover product={item} ratio="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
        <Ticker
          items={["SEÑAL HUMANA", "NØVIX", "EDICIÓN NOCTURNA", "SIN CONTRASEÑAS", "PAGO VALIDADO", "COLOMBIA"]}
          className="mt-8 border-t border-white/10 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]"
        />
      </div>
    </div>
  );
}

function CobaltoHero() {
  const { sx, sy, spotlight, onMove, onLeave } = usePremium();

  return (
    <div
      className="relative overflow-hidden bg-[#08123A] p-5 sm:p-8 lg:p-10"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(36,64,216,0.55),transparent_55%)]" />
      <Orbs />
      <Spotlight background={spotlight} />
      <div className="relative">
        <MockTop label="Edición cobalto · Colombia" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            className="relative overflow-hidden border border-[#D9A441]/40 bg-[#F3EAD8] p-6 text-[#171310] shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:-rotate-1"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ rotate: 0, y: -4 }}
          >
            <FoilSweep className="opacity-70" />
            <div className="relative">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#C8552F]">Edición cobalto</p>
              <h3 className="ed-serif mt-3 text-[clamp(2.5rem,4.3vw,4.5rem)] font-black leading-[0.86] tracking-[-0.055em]">
                Tu entretenimiento,
                <br />
                <em className="text-[#1F3BE8]">con señal humana.</em>
              </h3>
              <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-[#6E6559]">
                Netflix, Disney+, Spotify y más. Paga por Nequi o Bancolombia y recibe los pasos por
                WhatsApp. Sin contraseñas y con seguimiento real.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Cta href="/#planes" variant="cobalt">Sintoniza tu plan</Cta>
                <Cta href="/#como" variant="paper">Cómo funciona</Cta>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Chip icon="lock" tone="light">Sin contraseñas</Chip>
                <Chip icon="check" tone="light">Pago validado</Chip>
              </div>
            </div>
          </motion.div>
          <div className="relative hidden min-h-[470px] lg:block">
            <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={14} rotate={-4} delay={0.15} glow className="left-0 top-0 w-[48%]" />
            <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={22} rotate={5} delay={0.25} glow className="right-0 top-10 w-[40%]" />
            <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={18} rotate={2} delay={0.35} className="bottom-0 left-[18%] w-[42%]" />
            <Float sx={sx} sy={sy} depth={10} rotate={-5} delay={0.3} className="right-2 top-1/2">
              <div className="border border-[#D9A441]/60 bg-[#FFB020] px-4 py-3 text-center font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#171310] shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                Plan del mes
                <span className="mt-1 block text-[0.42rem] text-[#6E6559]">desde {formatMoney(NETFLIX.price)}</span>
              </div>
            </Float>
            <Float sx={sx} sy={sy} depth={12} rotate={6} delay={0.45} className="bottom-2 right-2">
              <RotatingBadge id="premium-cobalto-badge" className="h-24 w-24" />
            </Float>
            <Float sx={sx} sy={sy} depth={8} rotate={-3} delay={0.5} className="left-2 bottom-4">
              <ScanBarcode className="w-28" />
            </Float>
          </div>
          <div className="mt-8 flex gap-2 lg:hidden">
            {[NETFLIX, DISNEY, SPOTIFY].map((item) => (
              <div key={item.slug} className="w-1/3 -rotate-1 even:rotate-2">
                <Cover product={item} ratio="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
        <Ticker
          items={["COBALTO", "SEÑAL HUMANA", "NØVIX", "SIN CONTRASEÑAS", "PAGO VALIDADO", "COLOMBIA"]}
          className="mt-8 border-t border-white/15 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]"
        />
      </div>
    </div>
  );
}

function AtelierHero() {
  const { sx, sy, spotlight, onMove, onLeave } = usePremium();

  return (
    <div
      className="relative overflow-hidden bg-[#1A120D] p-5 sm:p-8 lg:p-10"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(200,85,47,0.22),transparent_55%)]" />
      <div className="nvx-grain pointer-events-none absolute inset-0 opacity-40" />
      <Spotlight background={spotlight} />
      <div className="relative">
        <MockTop label="Atelier · Edición 02" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#D9A441]">Hecho a mano · Colombia</p>
            <h3 className="ed-serif mt-4 text-[clamp(2.9rem,5.2vw,5.4rem)] font-black leading-[0.84] tracking-[-0.055em] text-[#F3EAD8]">
              Tu entretenimiento,
              <br />
              <em className="text-[#E8C27A]">como una edición limitada.</em>
            </h3>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-[#F3EAD8]/60">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
              los pasos por WhatsApp. Sin contraseñas, con una persona al otro lado.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Cta href="/#planes">Sintoniza tu plan</Cta>
              <Cta href="/#como" variant="ghost">Cómo funciona</Cta>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip icon="lock">Sin contraseñas</Chip>
              <Chip icon="check">Pago validado</Chip>
              <Chip icon="headset">Seguimiento real</Chip>
            </div>
            <div className="mt-7 inline-block rotate-[-5deg]">
              <Stamp className="text-[#D9A441]">Selección 02</Stamp>
            </div>
          </div>
          <div className="relative hidden min-h-[470px] lg:block">
            <Float sx={sx} sy={sy} depth={12} rotate={-4} delay={0.15} className="left-0 top-0 w-[42%]">
              <div className="border border-[#D9A441]/50 bg-[#F3EAD8] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
                <Cover product={NETFLIX} ratio="aspect-[4/3]" />
                <p className="mt-2 px-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#171310]">Netflix · 30 días</p>
              </div>
            </Float>
            <Float sx={sx} sy={sy} depth={20} rotate={5} delay={0.25} className="right-0 top-12 w-[36%]">
              <div className="border border-[#D9A441]/50 bg-[#F3EAD8] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
                <Cover product={DISNEY} ratio="aspect-[4/3]" />
                <p className="mt-2 px-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#171310]">Disney+ · 30 días</p>
              </div>
            </Float>
            <Float sx={sx} sy={sy} depth={16} rotate={-2} delay={0.35} className="bottom-0 left-[26%] w-[38%]">
              <div className="border border-[#D9A441]/50 bg-[#F3EAD8] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
                <Cover product={SPOTIFY} ratio="aspect-[4/3]" />
                <p className="mt-2 px-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#171310]">Spotify · 30 días</p>
              </div>
            </Float>
            <Float sx={sx} sy={sy} depth={10} rotate={-6} delay={0.4} className="bottom-6 right-0">
              <NovaMedallion className="h-28 w-28" />
            </Float>
            <Float sx={sx} sy={sy} depth={8} rotate={7} delay={0.5} className="right-6 top-0">
              <Postmark className="text-[#D9A441]" />
            </Float>
            <Float sx={sx} sy={sy} depth={6} rotate={-3} delay={0.55} className="bottom-2 left-0">
              <ScanBarcode className="w-24" />
            </Float>
          </div>
          <div className="mt-8 flex gap-2 lg:hidden">
            {[NETFLIX, DISNEY, SPOTIFY].map((item) => (
              <div key={item.slug} className="w-1/3 -rotate-1 even:rotate-2">
                <Cover product={item} ratio="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
        <Ticker
          items={["ATELIER", "SEÑAL HUMANA", "NØVIX", "EDICIÓN 02", "SIN CONTRASEÑAS", "COLOMBIA"]}
          className="mt-8 border-t border-white/10 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]"
        />
      </div>
    </div>
  );
}

function CinemaHero() {
  const { sx, sy, spotlight, onMove, onLeave } = usePremium();

  return (
    <div
      className="relative overflow-hidden bg-[#070707] p-5 sm:p-8 lg:p-10"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <Beam />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(36,64,216,0.25),transparent_55%)]" />
      <Spotlight background={spotlight} />
      <div className="relative">
        <MockTop label="En cartelera · Colombia" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Icon name="play" size={14} className="text-[#FFB020]" />
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-[#D9A441]">Now showing</span>
            </div>
            <h3 className="ed-serif mt-4 text-[clamp(3rem,5.6vw,6rem)] font-black leading-[0.8] tracking-[-0.06em] text-[#F3EAD8]">
              Tu entretenimiento,
              <br />
              <GoldText><em>en pantalla grande.</em></GoldText>
            </h3>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-[#F3EAD8]/60">
              Netflix, Disney+, Spotify y más. Paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Cta href="/#planes">Ver cartelera</Cta>
              <Cta href={whatsappLink("support")} variant="ghost" icon="whatsapp" external>Hablar por WhatsApp</Cta>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip icon="lock">Sin contraseñas</Chip>
              <Chip icon="check">Pago validado</Chip>
              <Chip icon="headset">Seguimiento real</Chip>
            </div>
            <GoldRule className="mt-8" />
          </div>
          <div className="relative hidden min-h-[500px] lg:block">
            <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={14} rotate={-3} delay={0.15} glow className="left-0 top-0 w-[56%]" />
            <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={24} rotate={5} delay={0.25} glow className="right-0 top-16 w-[40%]" />
            <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={18} rotate={2} delay={0.35} glow className="bottom-0 left-[22%] w-[44%]" />
            <Float sx={sx} sy={sy} depth={10} rotate={-7} delay={0.3} className="right-2 top-0">
              <div className="border border-[#D9A441]/50 bg-[#FFB020] px-3 py-2 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-[#171310]">
                En cartelera
              </div>
            </Float>
            <Float sx={sx} sy={sy} depth={12} rotate={6} delay={0.45} className="bottom-4 right-2">
              <Stamp className="text-[#D9A441]">Pago validado</Stamp>
            </Float>
            <Float sx={sx} sy={sy} depth={8} rotate={-4} delay={0.5} className="left-0 bottom-6">
              <ScanBarcode className="w-28" />
            </Float>
          </div>
          <div className="mt-8 flex gap-2 lg:hidden">
            {[NETFLIX, DISNEY, SPOTIFY].map((item) => (
              <div key={item.slug} className="w-1/3 -rotate-1 even:rotate-2">
                <Cover product={item} ratio="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
        <Ticker
          items={["EN CARTELERA", "NØVIX", "SEÑAL HUMANA", "SIN CONTRASEÑAS", "PAGO VALIDADO", "COLOMBIA"]}
          className="mt-8 border-t border-white/10 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#D9A441]"
        />
      </div>
    </div>
  );
}

export default function PremiumCollagePage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9A441]/25 pb-5">
        <Link href="/" className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#F3EAD8]/55 transition hover:text-[#F3EAD8]">
          ← Volver a la tienda
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#D9A441]">
          NØVIX · Edición 02 · Collage premium
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#D9A441]">04 rutas / más materia</p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em] text-[#F3EAD8]">
            Collage,<br /><GoldText><em>edición premium.</em></GoldText>
          </h1>
        </div>
        <div className="border-l border-[#D9A441]/30 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#F3EAD8]/60">
            Menos blanco, más tinta, más materia. Cuatro rutas con fondo profundo, foil, sombras,
            spotlight, parallax y movimiento. La misma marca, pero con más peso y más vida.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              ["01", "Nocturno", "#nocturno"],
              ["02", "Cobalto", "#cobalto"],
              ["03", "Atelier", "#atelier"],
              ["04", "Cinema", "#cinema"],
            ].map(([number, name, href]) => (
              <a key={name} href={href} className="border border-[#D9A441]/30 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#F3EAD8]/60 transition hover:bg-[#FFB020] hover:text-[#171310]">
                {number} · {name}
              </a>
            ))}
          </div>
          <p className="nvx-hand mt-6 text-2xl text-[#E8C27A]">que se sienta impreso, pero vivo.</p>
        </div>
      </section>

      <div id="nocturno">
        <PremiumFrame
          number="01"
          name="Nocturno"
          idea="Fondo tinta, spotlight que sigue el mouse, foil dorado, portadas con glow y un expediente de papel. La versión más editorial y nocturna."
          fit="quieres que la marca se sienta más cara y más contrastada."
        >
          <NocturnoHero />
        </PremiumFrame>
      </div>

      <div id="cobalto">
        <PremiumFrame
          number="02"
          name="Cobalto"
          idea="Cobalto profundo, orbes, barrido de luz y una tarjeta de papel flotante. Más corporativo, más saturado, sin perder lo impreso."
          fit="quieres una marca más tecnológica y premium sin irte al neón."
        >
          <CobaltoHero />
        </PremiumFrame>
      </div>

      <div id="atelier">
        <PremiumFrame
          number="03"
          name="Atelier"
          idea="Umber cálido, portadas enmarcadas como prints, foil, sellos y NØVA. La ruta más táctil y de taller."
          fit="quieres que la marca se sienta hecha a mano y de edición limitada."
        >
          <AtelierHero />
        </PremiumFrame>
      </div>

      <div id="cinema">
        <PremiumFrame
          number="04"
          name="Cinema"
          idea="Casi negro, haces de luz, portadas como pantallas y tipografía grande. La ruta más dramática y de estreno."
          fit="quieres un hero cinematográfico y de impacto."
        >
          <CinemaHero />
        </PremiumFrame>
      </div>

      <section className="mt-12 border border-[#D9A441]/25 bg-[#12100E] p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#D9A441]">Mi lectura</p>
            <h2 className="ed-serif mt-3 text-4xl font-black leading-none text-[#F3EAD8] md:text-5xl">Más peso, más vida.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#F3EAD8]/55">
              La 01 es la más editorial; la 02 la más corporativa; la 03 la más humana; la 04 la más
              dramática. Todas usan la misma base de papel, tinta, cobalto, terracota y mantequilla,
              pero con fondo profundo y foil para que no se sientan blancas.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Nocturno", "Tinta, foil y spotlight."],
              ["02", "Cobalto", "Color profundo y luz."],
              ["03", "Atelier", "Papel, sellos y NØVA."],
              ["04", "Cinema", "Pantalla grande y haz de luz."],
            ].map(([number, name, text]) => (
              <div key={name} className="border border-[#D9A441]/20 bg-[#0B0A09] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-[#D9A441]">{number}</span>
                  <span className="ed-serif text-xl font-black text-[#F3EAD8]">{name}</span>
                </div>
                <p className="mt-2 text-[0.76rem] leading-relaxed text-[#F3EAD8]/50">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9A441]/25 pt-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#F3EAD8]/45">
        <span>NØVIX · Collage premium · Edición 02</span>
        <span>Dime el número y lo llevo a la home.</span>
      </footer>
    </main>
  );
}
