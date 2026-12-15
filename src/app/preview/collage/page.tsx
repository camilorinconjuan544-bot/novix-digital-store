"use client";

import Link from "next/link";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Cover } from "@/components/editorial/Cover";
import { DialLogo } from "@/components/brand/DialLogo";
import { MascotNova } from "@/components/brand/MascotNova";
import { Barcode, Postmark, Stamp, Tape, Waveform, RotatingBadge } from "@/components/nvx/Bits";
import { CursorDot } from "@/components/nvx/CursorDot";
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

function useHeroParallax(strength = 14) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 18 });
  const sy = useSpring(y, { stiffness: 90, damping: 18 });
  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { sx, sy, onMove, onLeave, reduce };
}

function Cta({
  href,
  children,
  variant = "solid",
  icon = "arrowRight",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
  icon?: IconName;
  external?: boolean;
}) {
  const styles =
    variant === "solid"
      ? "bg-[#1F3BE8] text-white hover:bg-[#1B33B8]"
      : variant === "light"
        ? "bg-[#FFB020] text-[#171310] hover:bg-[#E8B53F]"
        : "border border-[#171310]/25 text-[#171310] hover:bg-[#171310] hover:text-[#F3EAD8]";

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

function Line({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`block ${className}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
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
}: {
  item: MockProduct;
  className?: string;
  depth?: number;
  rotate?: number;
  delay?: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  ratio?: string;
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
      whileHover={reduce ? undefined : { scale: 1.05, rotate: rotate + 1, zIndex: 30 }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0], rotate: [rotate, rotate + 1, rotate] }}
        transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <div className="shadow-[0_18px_34px_rgba(23,19,16,0.22)]">
          <Cover product={item} ratio={ratio} />
        </div>
      </motion.div>
    </motion.div>
  );
}

function FloatingScrap({
  children,
  className = "",
  delay = 0,
  rotate = 0,
  depth = 6,
  sx,
  sy,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
  depth?: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(sx, (value) => value * depth);
  const y = useTransform(sy, (value) => value * depth);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x, y }}
      initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: rotate - 8 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1, rotate }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay }}
    >
      {children}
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
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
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

function MockTop({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#171310]/15 pb-4">
      <DialLogo markClassName="h-8 w-8" wordmarkClassName="text-[1.05rem]" />
      <p className="text-right font-mono text-[0.48rem] uppercase tracking-[0.16em] text-[#6E6559]">{label}</p>
    </div>
  );
}

function Chip({ children, icon }: { children: ReactNode; icon?: IconName }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-[#171310]/20 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#6E6559]">
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

function Record({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`relative rounded-full bg-[#171310] shadow-[0_24px_50px_rgba(23,19,16,0.28)] ${className}`}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
    >
      <div className="absolute inset-4 rounded-full border border-white/15" />
      <div className="absolute inset-8 rounded-full border border-white/10" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#FFB020] text-[#171310]">
          <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em]">NØVIX</span>
          <span className="ed-serif text-2xl font-black leading-none">88.1</span>
          <span className="font-mono text-[0.34rem] uppercase tracking-[0.2em]">FM</span>
        </div>
      </div>
      <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8552F]" />
    </motion.div>
  );
}

function TypingDots() {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="h-1 w-1 rounded-full bg-[#6E6559]"
          animate={reduce ? undefined : { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: index * 0.15 }}
        />
      ))}
    </span>
  );
}

function ChatCard() {
  const reduce = useReducedMotion();
  const messages = [
    { from: "out", text: "Hola, quiero Netflix." },
    { from: "in", text: "Listo. Pago por Nequi o Bancolombia. Te paso los pasos." },
    { from: "system", text: "Pago validado ✓" },
    { from: "in", text: "Activado. Sin pedirte contraseña. Cualquier cosa, aquí estoy." },
    { from: "out", text: "Gracias, quedó perfecto." },
  ];

  return (
    <div className="relative border border-[#171310]/25 bg-[#FBF4E4] shadow-[12px_12px_0_#C8552F]">
      <div className="flex items-center justify-between gap-3 bg-[#1F3BE8] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            <Icon name="whatsapp" size={16} />
            <motion.span
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#FFB020]"
              animate={reduce ? undefined : { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </span>
          <div>
            <p className="text-[0.82rem] font-semibold leading-none">NØVIX</p>
            <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/70">en línea · señal humana</p>
          </div>
        </div>
        <span className="font-mono text-[0.48rem] tracking-[0.1em] text-white/70">NVX-8F2K</span>
      </div>
      <div className="space-y-3 p-4 text-[0.8rem]">
        {messages.map((message, index) => (
          <motion.div
            key={message.text}
            className={
              message.from === "out"
                ? "ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#FFB020] p-3 text-[#171310]"
                : message.from === "system"
                  ? "mx-auto w-fit border border-[#C8552F]/40 bg-[#C8552F]/5 px-3 py-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#C8552F]"
                  : "max-w-[88%] rounded-lg rounded-tl-none border border-[#171310]/15 bg-white p-3 text-[#171310]"
            }
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.97 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + index * 0.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {message.text}
          </motion.div>
        ))}
        <div className="flex items-center gap-2 text-[0.62rem] text-[#6E6559]">
          <TypingDots />
          <span>escribiendo…</span>
        </div>
        <div className="flex items-center justify-between border-t border-[#171310]/10 pt-2 font-mono text-[0.45rem] uppercase tracking-[0.12em] text-[#6E6559]">
          <span>Hoy · 10:42</span>
          <span className="flex items-center gap-1"><Icon name="check" size={11} /> leído</span>
        </div>
      </div>
    </div>
  );
}

function KineticWord({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-flex ${className}`}>
      {text.split("").map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, type: "spring", stiffness: 90, damping: 14 }}
          animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, index % 2 ? 1 : -1, 0] }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function HeroFrame({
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
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#171310]/20 pt-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[0.6rem] tracking-[0.18em] text-[#C8552F]">{number}</span>
          <h2 className="ed-serif text-3xl font-black leading-none">{name}</h2>
        </div>
        <div className="max-w-xl text-right">
          <p className="text-[0.82rem] leading-relaxed text-[#6E6559]">{idea}</p>
          <p className="mt-1 text-[0.7rem] leading-relaxed text-[#C8552F]">Ideal si {fit}</p>
        </div>
      </div>
      <div className="mt-5 overflow-hidden border border-[#171310]/20 bg-[#FBF4E4]">{children}</div>
    </section>
  );
}

function FloatingCollage() {
  const { sx, sy, onMove, onLeave, reduce } = useHeroParallax();

  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="nvx-grain pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#171310]/10"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative lg:min-h-[660px]">
        <motion.div
          className="relative z-10 w-full rotate-[-1.5deg] border border-[#171310]/25 bg-[#FBF4E4] p-6 shadow-[10px_12px_0_rgba(23,19,16,0.15)] lg:absolute lg:left-0 lg:top-6 lg:w-[54%]"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]">On air · señal humana</span>
            <Waveform className="h-4 w-14 text-[#1F3BE8]" />
          </div>
          <h3 className="ed-serif mt-4 text-[clamp(2.7rem,4.7vw,4.8rem)] font-black leading-[0.85] tracking-[-0.055em]">
            <Line>Tu entretenimiento,</Line>
            <Line delay={0.12} className="text-[#1F3BE8]"><em>con señal humana.</em></Line>
          </h3>
          <p className="mt-5 max-w-lg text-[0.9rem] leading-relaxed text-[#6E6559]">
            Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
            los pasos por WhatsApp. Sin contraseñas y con seguimiento real.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Cta href="/#planes">Sintoniza tu plan</Cta>
            <Cta href="/#como" variant="ghost">Cómo funciona</Cta>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#171310]/15 pt-3 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-[#6E6559]">
            <span>Sin contraseñas</span><span>·</span><span>Pago validado</span><span>·</span><span>Seguimiento real</span>
          </div>
        </motion.div>

        <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={12} rotate={3} delay={0.1} className="hidden w-[38%] lg:block lg:right-0 lg:top-0" />
        <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={20} rotate={-4} delay={0.2} className="hidden w-[32%] lg:block lg:right-[22%] lg:top-[35%]" />
        <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={16} rotate={2} delay={0.3} className="hidden w-[35%] lg:block lg:bottom-0 lg:right-0" />

        <FloatingScrap sx={sx} sy={sy} depth={8} rotate={-8} delay={0.2} className="left-[46%] top-0 hidden lg:block">
          <Tape className="relative block rotate-[-8deg]" />
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={10} rotate={6} delay={0.3} className="right-4 top-4 hidden lg:block">
          <Stamp className="text-[#C8552F]">Plan del mes</Stamp>
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={14} rotate={-3} delay={0.4} className="bottom-2 left-[40%] hidden lg:block">
          <div className="border border-[#171310]/25 bg-[#FFB020] px-4 py-3 text-[0.72rem] font-semibold shadow-[4px_4px_0_#171310]">
            Desde {formatMoney(NETFLIX.price)}
            <span className="block font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#6E6559]">al mes</span>
          </div>
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={18} rotate={-4} delay={0.35} className="bottom-10 left-[6%] hidden lg:block">
          <motion.div animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <MascotNova pose="support" bare className="nvx-duotone h-44 w-auto" label="NØVA, mascota de NØVIX" />
          </motion.div>
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={10} rotate={-4} delay={0.45} className="bottom-24 left-[28%] hidden lg:block">
          <p className="nvx-hand text-[1.35rem] leading-tight text-[#C8552F]">la señal llega, tú eliges qué ver.</p>
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={6} rotate={7} delay={0.5} className="right-6 top-7 hidden lg:block">
          <Postmark className="text-[#C8552F]" />
        </FloatingScrap>
        <FloatingScrap sx={sx} sy={sy} depth={8} rotate={0} delay={0.55} className="bottom-2 left-2 hidden lg:block">
          <div className="relative overflow-hidden">
            <Barcode className="text-[#171310]/60" />
            <motion.span
              className="absolute inset-y-0 w-px bg-[#C8552F]"
              animate={reduce ? undefined : { x: ["0%", "100%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </FloatingScrap>

        <div className="mt-7 flex gap-2 lg:hidden">
          {[NETFLIX, DISNEY, SPOTIFY].map((item) => (
            <div key={item.slug} className="w-1/3 -rotate-1 even:rotate-2">
              <Cover product={item} ratio="aspect-[4/3]" />
            </div>
          ))}
        </div>
      </div>
      <Ticker
        items={["SEÑAL HUMANA", "NØVIX", "SIN CONTRASEÑAS", "PAGO VALIDADO", "SEGUIMIENTO REAL", "COLOMBIA"]}
        className="mt-8 border-t border-[#171310]/15 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]"
      />
    </div>
  );
}

function RadioCollage() {
  const { sx, sy, onMove, onLeave, reduce } = useHeroParallax();

  return (
    <div className="relative overflow-hidden bg-[#FFB020] p-5 sm:p-8 lg:p-10" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="nvx-halftone pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative border border-[#171310]/25 bg-[#F3EAD8] p-5 sm:p-7">
        <MockTop label="FM 88.1 · On air · Colombia" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#C8552F]">Sintoniza tu entretenimiento</p>
            <h3 className="ed-serif mt-3 text-[clamp(2.8rem,5vw,5rem)] font-black leading-[0.84] tracking-[-0.055em]">
              <Line>Elige tu frecuencia.</Line>
              <Line delay={0.12} className="text-[#1F3BE8]"><em>Nosotros ponemos la señal.</em></Line>
            </h3>
            <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-[#6E6559]">
              Netflix, Disney+, Spotify y más. Paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas, con una persona al otro lado.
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
          </div>
          <div className="relative min-h-[420px]">
            <motion.div
              className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2"
              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
              whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 80, damping: 16 }}
            >
              <Record className="h-56 w-56" />
            </motion.div>
            <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={14} rotate={-5} delay={0.2} className="left-0 top-4 w-[30%]" />
            <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={22} rotate={4} delay={0.3} className="right-0 top-8 w-[26%]" />
            <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={18} rotate={3} delay={0.4} className="bottom-0 left-6 w-[28%]" />
            <FloatingScrap sx={sx} sy={sy} depth={10} rotate={-7} delay={0.35} className="bottom-10 right-0">
              <div className="border border-[#171310]/25 bg-[#FBF4E4] px-3 py-2 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-[#6E6559]">
                Now playing · NØVIX FM
              </div>
            </FloatingScrap>
            <FloatingScrap sx={sx} sy={sy} depth={8} rotate={8} delay={0.5} className="right-4 top-2">
              <RotatingBadge id="collage-radio-badge" className="h-20 w-20" />
            </FloatingScrap>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4 border-t border-[#171310]/15 pt-3">
          <Waveform className="h-5 w-24 text-[#1F3BE8]" />
          <Ticker
            items={["NETFLIX · 88.1", "DISNEY+ · 92.3", "MAX · 96.7", "SPOTIFY · 104.7", "PRIME VIDEO · 106.1"]}
            className="flex-1 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#6E6559]"
          />
        </div>
      </div>
    </div>
  );
}

function ConversationCollage() {
  const { sx, sy, onMove, onLeave, reduce } = useHeroParallax();

  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="nvx-grain pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative grid gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#6E6559]">Atención humana · Colombia</span>
          </div>
          <h3 className="ed-serif mt-4 text-[clamp(2.8rem,5.2vw,5.4rem)] font-black leading-[0.84] tracking-[-0.055em]">
            <Line>Tu entretenimiento,</Line>
            <Line delay={0.12} className="text-[#1F3BE8]"><em>sin contraseñas.</em></Line>
          </h3>
          <p className="mt-5 max-w-lg text-[0.94rem] leading-relaxed text-[#6E6559]">
            Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
            los pasos por WhatsApp. Una persona valida el pago y te acompaña.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Cta href={whatsappLink("support")} icon="whatsapp" external>Hablar por WhatsApp</Cta>
            <Cta href="/#planes" variant="ghost">Ver planes</Cta>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip icon="check">Pago validado por una persona</Chip>
            <Chip icon="lock">Nunca pedimos contraseñas</Chip>
            <Chip icon="headset">Seguimiento real</Chip>
          </div>
          <div className="mt-7 flex items-center gap-4">
            <motion.div animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <MascotNova pose="support" bare className="nvx-duotone h-24 w-auto" label="NØVA, mascota de NØVIX" />
            </motion.div>
            <p className="nvx-hand max-w-[170px] text-[1.35rem] leading-tight text-[#C8552F]">yo te paso los pasos, tranquilo.</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[460px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, rotate: 2 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChatCard />
          </motion.div>
          <FloatingScrap sx={sx} sy={sy} depth={8} rotate={-6} delay={0.2} className="-top-3 left-8">
            <Tape className="relative block" />
          </FloatingScrap>
          <FloatingScrap sx={sx} sy={sy} depth={12} rotate={7} delay={0.35} className="-right-4 top-20">
            <Stamp className="bg-[#FBF4E4] text-[#C8552F]">Sin contraseñas</Stamp>
          </FloatingScrap>
        </div>
      </div>
      <Ticker
        items={["PAGO VALIDADO", "SIN CONTRASEÑAS", "SEGUIMIENTO REAL", "RESPUESTA HUMANA", "COLOMBIA"]}
        className="mt-8 border-t border-[#171310]/15 pt-3 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]"
      />
    </div>
  );
}

function KineticCollage() {
  const { sx, sy, onMove, onLeave, reduce } = useHeroParallax();

  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="nvx-dots pointer-events-none absolute inset-0 opacity-25" />
      <motion.div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full border border-[#1F3BE8]/20"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative lg:min-h-[680px]">
        <div className="relative z-10 flex items-center justify-between gap-4">
          <DialLogo markClassName="h-8 w-8" wordmarkClassName="text-[1.05rem]" />
          <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-[#6E6559]">Edición 02 · señal humana</p>
        </div>
        <div className="mt-8 overflow-hidden">
          <KineticWord text="NØVIX" className="ed-serif text-[clamp(5rem,15vw,12rem)] font-black leading-[0.72] tracking-[-0.08em]" />
        </div>
        <div className="relative mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
          <motion.div
            className="relative z-10 border border-[#171310]/25 bg-[#FBF4E4] p-6 shadow-[10px_12px_0_rgba(23,19,16,0.15)]"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#C8552F]">La señal llega. Tú eliges qué ver.</p>
            <h3 className="ed-serif mt-3 text-[clamp(2rem,3.4vw,3.2rem)] font-black leading-[0.9] tracking-[-0.04em]">
              Entretenimiento con <em className="text-[#1F3BE8]">señal humana.</em>
            </h3>
            <p className="mt-4 max-w-md text-[0.86rem] leading-relaxed text-[#6E6559]">
              Netflix, Disney+, Spotify y más. Paga por Nequi o Bancolombia y recibe los pasos por
              WhatsApp. Sin contraseñas, con seguimiento real.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Cta href="/#planes">Sintoniza tu plan</Cta>
              <Cta href="/#como" variant="ghost">Cómo funciona</Cta>
            </div>
          </motion.div>
          <div className="relative min-h-[300px]">
            <FloatingCover item={NETFLIX} sx={sx} sy={sy} depth={14} rotate={4} delay={0.2} className="right-0 top-0 w-[42%]" />
            <FloatingCover item={DISNEY} sx={sx} sy={sy} depth={22} rotate={-5} delay={0.3} className="left-0 top-12 w-[34%]" />
            <FloatingCover item={SPOTIFY} sx={sx} sy={sy} depth={18} rotate={2} delay={0.4} className="bottom-0 right-8 w-[36%]" />
            <FloatingScrap sx={sx} sy={sy} depth={10} rotate={-7} delay={0.4} className="bottom-4 left-0">
              <Stamp className="text-[#C8552F]">Hecho en Colombia</Stamp>
            </FloatingScrap>
            <FloatingScrap sx={sx} sy={sy} depth={12} rotate={8} delay={0.5} className="right-0 top-1/2">
              <RotatingBadge id="collage-kinetic-badge" className="h-20 w-20" />
            </FloatingScrap>
            <FloatingScrap sx={sx} sy={sy} depth={8} rotate={-4} delay={0.55} className="bottom-16 left-1/2">
              <p className="nvx-hand text-[1.3rem] leading-tight text-[#C8552F]">la señal llega, tú eliges qué ver.</p>
            </FloatingScrap>
          </div>
        </div>
        <div className="mt-8 flex items-center gap-4 border-t border-[#171310]/15 pt-3">
          <Waveform className="h-5 w-24 text-[#1F3BE8]" />
          <Ticker
            items={["SEÑAL HUMANA", "NØVIX", "EDICIÓN 02", "COLOMBIA", "SIN CONTRASEÑAS", "PAGO VALIDADO"]}
            className="flex-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]"
          />
        </div>
      </div>
    </div>
  );
}

export default function AnimatedCollagePage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <CursorDot />
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171310]/15 pb-5">
        <Link href="/" className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#6E6559] transition hover:text-[#171310]">
          ← Volver a la tienda
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#6E6559]">
          NØVIX · Edición 02 · Collages en movimiento
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">04 collages / con vida</p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em]">
            El collage, pero<br /><em className="text-[#1F3BE8]">en movimiento.</em>
          </h1>
        </div>
        <div className="border-l border-[#171310]/15 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#6E6559]">
            La misma lógica de papel, cinta y sello, pero con parallax, flotación, entrada escalonada,
            marquesinas, sellos que aparecen y una conversación que se escribe. Cuatro formas de que el
            collage no se sienta quieto.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              ["01", "Flotante", "#flotante"],
              ["02", "Radio", "#radio"],
              ["03", "Conversación", "#conversacion"],
              ["04", "Kinético", "#kinetico"],
            ].map(([number, name, href]) => (
              <a key={name} href={href} className="border border-[#171310]/20 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#6E6559] transition hover:bg-[#171310] hover:text-[#F3EAD8]">
                {number} · {name}
              </a>
            ))}
          </div>
          <p className="nvx-hand mt-6 text-2xl text-[#C8552F]">que se mueva, pero que se sienta impreso.</p>
        </div>
      </section>

      <div id="flotante">
        <HeroFrame
          number="01"
          name="Flotante"
          idea="Parallax con el mouse, portadas que flotan a distintas velocidades, cinta que se mueve, sello que aparece y código de barras con línea de escaneo."
          fit="quieres la misma composición del collage, pero con vida y profundidad."
        >
          <FloatingCollage />
        </HeroFrame>
      </div>

      <div id="radio">
        <HeroFrame
          number="02"
          name="Radio"
          idea="Un disco que gira, portadas orbitando, waveform animada y una marquesina de frecuencias. El collage se vuelve un receptor encendido."
          fit="quieres una versión más cinética y musical, sin perder el papel."
        >
          <RadioCollage />
        </HeroFrame>
      </div>

      <div id="conversacion">
        <HeroFrame
          number="03"
          name="Conversación"
          idea="Los mensajes de WhatsApp entran uno por uno, aparece el 'escribiendo…', el sello de pago valida y las portadas flotan alrededor."
          fit="quieres que el hero cuente la historia de atención humana mientras se mueve."
        >
          <ConversationCollage />
        </HeroFrame>
      </div>

      <div id="kinetico">
        <HeroFrame
          number="04"
          name="Kinético"
          idea="La palabra NØVIX se mueve letra por letra, las portadas tienen parallax, el sello gira y la marquesina mantiene la señal viva."
          fit="quieres un hero más tipográfico, audaz y de marca."
        >
          <KineticCollage />
        </HeroFrame>
      </div>

      <section className="mt-12 border border-[#171310]/20 bg-[#FBF4E4] p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">Mi lectura</p>
            <h2 className="ed-serif mt-3 text-4xl font-black leading-none md:text-5xl">La vida está en el movimiento.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#6E6559]">
              La 01 es la más cercana al collage actual; la 02 es la más cinética; la 03 la que más
              cuenta la historia; la 04 la más de marca. Se puede mezclar: por ejemplo, el parallax de
              la 01 con la conversación de la 03.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Flotante", "Parallax y profundidad."],
              ["02", "Radio", "Disco, waveform y marquesina."],
              ["03", "Conversación", "Mensajes y prueba social."],
              ["04", "Kinético", "Tipografía en movimiento."],
            ].map(([number, name, text]) => (
              <div key={name} className="border border-[#171310]/15 bg-[#F3EAD8] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-[#C8552F]">{number}</span>
                  <span className="ed-serif text-xl font-black">{name}</span>
                </div>
                <p className="mt-2 text-[0.76rem] leading-relaxed text-[#6E6559]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#171310]/15 pt-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-[#6E6559]">
        <span>NØVIX · Collages en movimiento · Edición 02</span>
        <span>Dime el número y lo llevo a la home.</span>
      </footer>
    </main>
  );
}
