"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Cover } from "@/components/editorial/Cover";
import { Isotope } from "@/components/brand/Logo";
import { MascotNova } from "@/components/brand/MascotNova";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MOCK_PRODUCTS, type MockProduct } from "@/components/preview-a/data";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";

const PLATFORMS = ["NETFLIX", "DISNEY+", "HBO MAX", "PRIME VIDEO", "SPOTIFY", "CRUNCHYROLL"];

const STEPS: { n: string; title: string; text: string; icon: IconName }[] = [
  {
    n: "01",
    title: "Elige tu plan",
    text: "Mira la ficha, la duración y las condiciones antes de pagar.",
    icon: "search",
  },
  {
    n: "02",
    title: "Paga por Nequi o Bancolombia",
    text: "Una persona valida el pago y te confirma el monto.",
    icon: "bank",
  },
  {
    n: "03",
    title: "Recibe los pasos por WhatsApp",
    text: "Te acompañamos hasta que el servicio quede activo.",
    icon: "whatsapp",
  },
];

const ORDER_STEPS: { title: string; text: string; done: boolean; current?: boolean }[] = [
  { title: "Pedido recibido", text: "Tu folio queda disponible.", done: true },
  { title: "Pago validado", text: "Una persona revisó el comprobante.", done: true },
  { title: "Activación en proceso", text: "Te enviamos los pasos por WhatsApp.", done: false, current: true },
  { title: "Seguimiento", text: "Consultas el estado cuando quieras.", done: false },
];

const FAQS = [
  {
    q: "¿Piden mi contraseña?",
    a: "No. La activación se hace contigo y nunca pedimos acceso a tu cuenta. Si alguien te la pide a nombre de NØVIX, no es nuestro equipo.",
  },
  {
    q: "¿Cuánto tarda la activación?",
    a: "Depende del plan y de la plataforma. Te confirmamos el tiempo antes de pagar y te avisamos por WhatsApp cuando esté listo.",
  },
  {
    q: "¿Puedo pagar por Nequi?",
    a: "Sí. También por transferencia Bancolombia, Daviplata o coordinando el medio por WhatsApp.",
  },
  {
    q: "¿Qué pasa si el servicio no queda activo?",
    a: "Revisamos el caso. Si no podemos activarlo, devolvemos el monto por el mismo medio de pago.",
  },
];

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Pago validado por una persona", text: "Revisamos el comprobante antes de activar." },
  { icon: "eye", title: "Tu pedido tiene folio", text: "Consultas el estado real cuando quieras." },
  { icon: "lock", title: "Nunca pedimos contraseñas", text: "La activación se hace contigo." },
  { icon: "whatsapp", title: "Soporte por WhatsApp", text: "Respondemos en horario hábil." },
];

function Sticker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block bg-[#B7FF00] px-3 py-2 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-[#171412] ${className}`}
    >
      {children}
    </span>
  );
}

function SignalRings() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="nvx-spin-slow absolute h-[92%] w-[92%] rounded-full border border-dashed border-[#1D3FE8]/25" />
      <div className="absolute h-[72%] w-[72%] rounded-full border border-[#1D3FE8]/20" />
      <div className="absolute h-[52%] w-[52%] rounded-full border border-[#B7FF00]/45" />
      <span className="absolute right-[7%] top-[16%] h-3 w-3 rounded-full bg-[#B7FF00]" />
      <span className="absolute bottom-[16%] left-[8%] h-2 w-2 rounded-full bg-[#1D3FE8]" />
    </div>
  );
}

export function NvxExperience() {
  const [selected, setSelected] = useState<MockProduct>(MOCK_PRODUCTS[0]);
  const netflix = MOCK_PRODUCTS[0];
  const disney = MOCK_PRODUCTS[1];
  const hbo = MOCK_PRODUCTS[2];
  const spotify = MOCK_PRODUCTS[4];

  return (
    <main>
      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden border-b border-[#171412]/15">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-14 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <div className="flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.2em] text-[#6F675C]">
              <span className="h-2 w-2 rounded-full bg-[#B7FF00]" />
              NØVIX · Señal humana · Colombia
            </div>
            <h1 className="ed-serif mt-5 max-w-2xl text-[clamp(3rem,6.2vw,5.6rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#171412]">
              Tu entretenimiento, <em className="text-[#1D3FE8]">con señal humana.</em>
            </h1>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-[#6F675C]">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
              los pasos por WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#planes"
                className="group inline-flex h-12 items-center gap-3 bg-[#1D3FE8] px-6 text-[0.88rem] font-semibold text-white transition hover:bg-[#1532C8]"
              >
                Ver planes
                <Icon name="arrowRight" size={16} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href="#como"
                className="text-[0.88rem] font-semibold text-[#171412] underline decoration-[#171412]/30 underline-offset-4"
              >
                Cómo funciona
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-[0.72rem] text-[#8A8175]">
              <span className="flex items-center gap-1.5">
                <Icon name="check" size={13} className="text-[#1D3FE8]" /> Pago validado por una persona
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="lock" size={13} className="text-[#1D3FE8]" /> Nunca pedimos contraseñas
              </span>
            </div>
          </div>

          <div>
            <div className="relative hidden min-h-[560px] lg:block">
              <SignalRings />
              <motion.div
                className="absolute left-0 top-4 z-20 w-[62%] -rotate-3"
                whileHover={{ y: -10, rotate: -1 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <Cover product={netflix} ratio="aspect-[4/3]" className="shadow-[0_28px_70px_rgba(23,20,18,0.22)]" />
                <div className="mt-2 inline-flex items-center gap-2 bg-[#F4EFE6] px-2 py-1 text-[0.58rem] uppercase tracking-[0.14em] text-[#6F675C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D3FE8]" /> Portadas de referencia
                </div>
              </motion.div>
              <motion.div
                className="absolute right-0 top-0 z-10 w-[40%] rotate-[5deg]"
                whileHover={{ y: -8, rotate: 2 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <Cover product={disney} ratio="aspect-[4/3]" className="shadow-[0_18px_40px_rgba(23,20,18,0.18)]" />
              </motion.div>
              <motion.div
                className="absolute bottom-6 right-2 z-30 w-[44%] -rotate-2"
                whileHover={{ y: -8, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <Cover product={spotify} ratio="aspect-[4/3]" className="shadow-[0_22px_50px_rgba(23,20,18,0.2)]" />
              </motion.div>
              <motion.div
                className="absolute bottom-16 left-0 z-10 w-[32%] rotate-[7deg]"
                whileHover={{ y: -8, rotate: 3 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
              >
                <Cover product={hbo} ratio="aspect-[4/3]" className="shadow-[0_16px_36px_rgba(23,20,18,0.16)]" />
              </motion.div>
              <div className="nvx-float absolute right-0 top-[42%] z-40 max-w-[170px] rotate-[8deg] bg-[#B7FF00] px-3 py-2 text-center text-[0.56rem] font-bold uppercase leading-tight tracking-[0.12em] text-[#171412] shadow-lg">
                Pago validado
                <br />
                por una persona
              </div>
              <div className="absolute -bottom-2 left-4 z-40 flex items-end gap-2">
                <MascotNova pose="support" bare className="h-24 w-auto drop-shadow-xl" label="NØVA, mascota de NØVIX" />
                <div className="mb-3 max-w-[150px] border border-[#171412]/15 bg-[#FBF8F1] px-3 py-2 text-[0.66rem] leading-snug text-[#171412] shadow-sm">
                  ¿Te ayudo a elegir?
                </div>
              </div>
            </div>

            <div className="relative mt-2 lg:hidden">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Cover product={netflix} ratio="aspect-[4/3]" className="shadow-lg" />
                  <div className="mt-2 flex items-baseline justify-between">
                    <p className="ed-serif text-[1rem] font-semibold text-[#171412]">{netflix.name}</p>
                    <p className="text-[0.68rem] text-[#8A8175]">{formatMoney(netflix.price)}</p>
                  </div>
                </div>
                {[disney, spotify].map((product) => (
                  <div key={product.slug}>
                    <Cover product={product} ratio="aspect-[4/3]" className="shadow-md" />
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <p className="ed-serif text-[0.82rem] font-semibold text-[#171412]">{product.name}</p>
                      <p className="text-[0.6rem] text-[#8A8175]">{formatMoney(product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="rotate-[-2deg] bg-[#B7FF00] px-3 py-2 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-[#171412]">
                  Pago validado por una persona
                </div>
                <MascotNova pose="support" bare className="h-16 w-auto" label="NØVA" />
              </div>
            </div>
          </div>
        </div>
        <Marquee items={PLATFORMS} />
      </section>

      {/* TRUST */}
      <section className="border-b border-[#171412]/15">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((item) => (
            <div key={item.title} className="flex gap-3">
              <Icon name={item.icon} size={17} className="mt-0.5 shrink-0 text-[#1D3FE8]" />
              <div>
                <p className="text-[0.8rem] font-semibold text-[#171412]">{item.title}</p>
                <p className="mt-0.5 text-[0.72rem] leading-relaxed text-[#6F675C]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="mx-auto max-w-[1200px] px-5 py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#8A8175]">02 · Planes</p>
              <h2 className="ed-serif mt-2 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#171412]">
                Elige tu señal.
              </h2>
            </div>
            <p className="max-w-xs text-[0.82rem] leading-relaxed text-[#6F675C]">
              Precios en COP. Confirmamos el monto antes de pagar y te decimos qué incluye.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PRODUCTS.map((product, index) => {
            const featured = index === 0;
            const active = selected.slug === product.slug;
            return (
              <motion.a
                key={product.slug}
                href="#ficha"
                onClick={() => setSelected(product)}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`group ${featured ? "sm:col-span-2" : ""}`}
              >
                <div
                  className={`relative overflow-hidden border bg-[#FBF8F1] transition ${
                    active ? "border-[#1D3FE8] shadow-[0_0_0_2px_#1D3FE8]" : "border-[#171412]/15"
                  }`}
                >
                  <Cover product={product} ratio={featured ? "aspect-[16/9]" : "aspect-[4/3]"} />
                  <span className="absolute left-3 top-3 bg-[#F4EFE6]/90 px-2 py-1 text-[0.55rem] uppercase tracking-[0.14em] text-[#171412]">
                    {product.category}
                  </span>
                  {featured && (
                    <span className="absolute right-3 top-3 rotate-3 bg-[#B7FF00] px-2 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-[#171412]">
                      Destacado
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="ed-serif text-[1.35rem] font-semibold text-[#171412]">{product.name}</h3>
                    <p className="mt-0.5 text-[0.78rem] leading-relaxed text-[#6F675C]">{product.tagline}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="ed-serif text-[1.2rem] font-semibold text-[#171412]">{formatMoney(product.price)}</p>
                    <p className="text-[0.55rem] uppercase tracking-[0.12em] text-[#8A8175]">{product.duration}</p>
                  </div>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-[#1D3FE8]">
                  Ver en ficha <Icon name="arrowRight" size={12} className="transition group-hover:translate-x-1" />
                </span>
              </motion.a>
            );
          })}

          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-[#B7FF00] p-6 text-[#171412] sm:col-span-2"
          >
            <Isotope className="pointer-events-none absolute -bottom-10 -right-6 h-56 w-56 text-[#171412]/10" />
            <p className="relative font-display text-[0.68rem] uppercase tracking-[0.16em]">¿No ves tu plataforma?</p>
            <div className="relative">
              <p className="ed-serif text-[1.8rem] leading-tight">Pregúntanos por WhatsApp.</p>
              <span className="mt-3 inline-flex items-center gap-2 text-[0.78rem] font-semibold">
                Escríbenos <Icon name="arrowRight" size={14} />
              </span>
              <p className="mt-3 text-[0.58rem] uppercase tracking-[0.14em] text-[#171412]/50">
                Respuesta en horario hábil
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* FICHA */}
      <section id="ficha" className="relative overflow-hidden bg-[#1D3FE8] text-white">
        <div className="nvx-dots pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-[#B7FF00]/25" />
        <div className="relative mx-auto grid max-w-[1200px] gap-12 px-5 py-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-24">
          <div className="relative">
            <motion.div
              key={selected.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Cover product={selected} ratio="aspect-[4/3]" className="shadow-[0_30px_80px_rgba(0,0,0,0.35)]" />
            </motion.div>
            <Sticker className="absolute -bottom-3 -right-2 rotate-3">Precio estimado</Sticker>
          </div>

          <div>
            <div className="flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.2em] text-white/50">
              <span className="h-2 w-2 rounded-full bg-[#B7FF00]" />
              Estás viendo · {selected.category}
            </div>
            <h2 className="ed-serif mt-3 text-[clamp(2.8rem,5.4vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-white">
              {selected.name}
            </h2>
            <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-white/70">{selected.tagline}</p>
            <p className="ed-serif mt-7 text-[3rem] font-semibold tracking-[-0.03em] text-white">
              {formatMoney(selected.price)}
            </p>
            <p className="text-[0.72rem] text-white/45">COP · confirmamos el monto antes de pagar</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink("product", {
                  product: {
                    name: selected.name,
                    slug: selected.slug,
                    price: selected.price,
                    modality: selected.modality,
                    duration: selected.duration,
                  },
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 bg-[#B7FF00] px-6 text-[0.86rem] font-semibold text-[#171412] transition hover:bg-[#A5E600]"
              >
                <Icon name="whatsapp" size={16} /> Consultar disponibilidad
              </a>
              <a
                href="#como"
                className="inline-flex h-12 items-center gap-2 border border-white/30 px-6 text-[0.86rem] font-semibold text-white transition hover:border-white/60"
              >
                Cómo se activa
              </a>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-white/40">Qué incluye</p>
                <ul className="mt-3 space-y-2 text-[0.85rem] text-white/75">
                  {["Activación en tu cuenta", `${selected.duration} de servicio`, "Acompañamiento por WhatsApp"].map(
                    (item) => (
                      <li key={item} className="flex gap-2">
                        <Icon name="check" size={14} className="mt-0.5 shrink-0 text-[#B7FF00]" /> {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-white/40">Cómo se activa</p>
                <ol className="mt-3 space-y-2 text-[0.85rem] text-white/75">
                  {["Confirmas el plan y el monto", "Validamos el pago y la disponibilidad", "Recibes los pasos para activar"].map(
                    (item, index) => (
                      <li key={item} className="flex gap-2">
                        <span className="font-display shrink-0 text-[#B7FF00]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item}
                      </li>
                    ),
                  )}
                </ol>
              </div>
            </div>

            <p className="mt-6 border-t border-white/15 pt-4 text-[0.7rem] leading-relaxed text-white/40">
              NØVIX no está afiliado a {selected.name}. No pedimos contraseñas ni ofrecemos cuentas
              compartidas no autorizadas.
            </p>
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como" className="relative mx-auto max-w-[1200px] px-5 py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#8A8175]">03 · Cómo funciona</p>
              <h2 className="ed-serif mt-2 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#171412]">
                Tres pasos. Cero contraseñas.
              </h2>
            </div>
            <span className="rotate-[-3deg] border border-[#1D3FE8]/40 px-3 py-2 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-[#1D3FE8]">
              Sin letra pequeña
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.08}>
              <div className="relative border-t border-[#171412]/20 pt-5">
                <span className="absolute -top-2 left-0 h-3 w-3 rounded-full bg-[#B7FF00]" />
                <span className="font-display text-[2.6rem] leading-none text-[#1D3FE8]">{step.n}</span>
                <h3 className="ed-serif mt-4 text-[1.5rem] font-semibold text-[#171412]">{step.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[#6F675C]">{step.text}</p>
                <Icon name={step.icon} size={18} className="mt-4 text-[#1D3FE8]" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MARCA */}
      <section id="marca" className="relative overflow-hidden bg-[#171412] text-[#F4EFE6]">
        <div className="nvx-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto grid max-w-[1200px] gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-24">
          <div className="relative">
            <Isotope className="h-32 w-32 text-[#B7FF00]" />
            <p className="mt-4 font-display text-[0.68rem] uppercase tracking-[0.2em] text-white/35">
              La señal NØVIX
            </p>
            <MascotNova pose="support" bare className="mt-6 h-64 w-auto" label="NØVA, mascota de NØVIX" />
            <span className="absolute bottom-4 right-0 rotate-[-6deg] border border-[#B7FF00]/40 px-3 py-2 text-[0.54rem] uppercase tracking-[0.16em] text-[#B7FF00]">
              Hecho en Colombia
            </span>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-white/35">04 · Marca</p>
            <h2 className="ed-serif mt-3 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-white">
              No somos un marketplace. Somos la señal.
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-white/60">
              NØVIX nació para quitarle ruido a las suscripciones: un equipo pequeño, un proceso claro
              y una persona que responde. NØVA es nuestra mensajera; tú solo eliges qué ver.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { n: "01", title: "Sin cuentas compartidas", text: "Activamos sobre tu cuenta, con tu permiso." },
                { n: "02", title: "Sin letra pequeña", text: "Precio, duración y condiciones antes de pagar." },
              ].map((item) => (
                <div key={item.n} className="border-t border-white/15 pt-4">
                  <p className="font-display text-[2rem] leading-none text-[#B7FF00]">{item.n}</p>
                  <p className="mt-2 text-[0.9rem] font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-white/50">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="ed-serif mt-8 text-[1.25rem] italic text-white/80">“La señal llega. Tú eliges qué ver.”</p>
            <p className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-white/30">Equipo NØVIX</p>
          </div>
        </div>
      </section>

      {/* SEGUIMIENTO */}
      <section id="seguimiento" className="mx-auto max-w-[1200px] px-5 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#8A8175]">05 · Seguimiento</p>
            <h2 className="ed-serif mt-2 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#171412]">
              Tu pedido no desaparece.
            </h2>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-[#6F675C]">
              Cada pedido tiene un folio, un estado y una persona revisando el pago. Así se ve el
              acompañamiento por WhatsApp.
            </p>

            <div className="mt-6 max-w-sm border border-[#171412]/15 bg-[#FBF8F1] p-4 shadow-sm">
              <div className="flex items-center gap-2 border-b border-[#D9D0C1] pb-2">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                <p className="text-[0.6rem] uppercase tracking-[0.14em] text-[#8A8175]">WhatsApp · NØVIX</p>
              </div>
              <div className="mt-3 space-y-2">
                <p className="ml-auto max-w-[88%] bg-[#1D3FE8] px-3 py-2 text-[0.78rem] leading-snug text-white">
                  Hola, ya validamos tu pago. Te envío los pasos para activar Netflix.
                </p>
                <p className="mr-auto max-w-[88%] bg-[#EFE8DC] px-3 py-2 text-[0.78rem] leading-snug text-[#171412]">
                  Listo, quedo atento. Gracias.
                </p>
              </div>
              <p className="mt-3 text-right text-[0.55rem] text-[#8A8175]">Ejemplo de acompañamiento</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-[0.72rem] text-[#6F675C]">
              <span className="flex items-center gap-1.5"><Icon name="bank" size={14} className="text-[#1D3FE8]" /> Bancolombia</span>
              <span className="flex items-center gap-1.5"><Icon name="phone" size={14} className="text-[#1D3FE8]" /> Nequi / Daviplata</span>
              <span className="flex items-center gap-1.5"><Icon name="whatsapp" size={14} className="text-[#1D3FE8]" /> WhatsApp</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-[#171412]/15 bg-[#FBF8F1] p-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#D9D0C1] pb-4">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.16em] text-[#8A8175]">Pedido</p>
                  <p className="ed-mono mt-1 text-[1.2rem] font-bold text-[#171412]">NVX-8F2K</p>
                </div>
                <span className="border border-[#1D3FE8]/30 bg-[#1D3FE8]/5 px-2 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-[#1D3FE8]">
                  Pago validado
                </span>
              </div>
              <ol className="mt-4 space-y-3">
                {ORDER_STEPS.map((step) => (
                  <li key={step.title} className="flex gap-3">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        step.done
                          ? "bg-[#1D3FE8]"
                          : step.current
                            ? "bg-[#B7FF00] ring-4 ring-[#B7FF00]/20"
                            : "bg-[#D9D0C1]"
                      }`}
                    />
                    <div>
                      <p className={`text-[0.8rem] font-semibold ${step.done || step.current ? "text-[#171412]" : "text-[#8A8175]"}`}>
                        {step.title}
                      </p>
                      <p className="text-[0.7rem] text-[#8A8175]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 border-t border-[#D9D0C1] pt-4">
                <div className="flex items-center justify-between text-[0.75rem] text-[#6F675C]">
                  <span>Total</span>
                  <span className="ed-serif text-[1rem] font-semibold text-[#171412]">{formatMoney(netflix.price)}</span>
                </div>
                <p className="mt-1 text-[0.62rem] uppercase tracking-[0.12em] text-[#8A8175]">
                  COP · pago por transferencia
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-[0.7rem] text-[#8A8175]">Ejemplo de seguimiento real.</p>
              <Link href="/pedido" className="text-[0.78rem] font-semibold text-[#1D3FE8] underline underline-offset-4">
                Consultar un pedido
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative overflow-hidden border-t border-[#171412]/15">
        <div className="ed-serif pointer-events-none absolute right-0 top-10 text-[18rem] leading-none text-[#1D3FE8]/5">
          ?
        </div>
        <div className="relative mx-auto grid max-w-[1200px] gap-8 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
          <Reveal>
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#8A8175]">06 · Preguntas</p>
            <h2 className="ed-serif mt-2 text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#171412]">
              Lo que suelen preguntar.
            </h2>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-[0.8rem] font-semibold text-[#1D3FE8] underline underline-offset-4"
            >
              ¿Otra duda? Escríbenos
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="divide-y divide-[#D9D0C1] border-y border-[#D9D0C1]">
              {FAQS.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-semibold text-[#171412]">
                    {item.q}
                    <span className="text-lg leading-none text-[#8A8175] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-xl text-[0.85rem] leading-relaxed text-[#6F675C]">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CIERRE */}
      <section id="contacto" className="relative overflow-hidden bg-[#B7FF00] text-[#171412]">
        <div className="ed-serif pointer-events-none absolute -right-10 -top-20 text-[20rem] leading-none text-[#171412]/5">
          Ø
        </div>
        <div className="relative mx-auto grid max-w-[1200px] gap-8 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-24">
          <Reveal>
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#171412]/50">Última llamada</p>
            <h2 className="ed-serif mt-3 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
              Elige tu señal.
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[#171412]/70">
              Te confirmamos disponibilidad y monto antes de pagar. Sin contraseñas, con acompañamiento.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-3 lg:justify-end">
            <a href="#planes" className="inline-flex h-12 items-center gap-2 bg-[#171412] px-6 text-[0.86rem] font-semibold text-[#F4EFE6]">
              Ver planes <Icon name="arrowRight" size={16} />
            </a>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-[#171412]/30 px-6 text-[0.86rem] font-semibold text-[#171412]"
            >
              <Icon name="whatsapp" size={16} /> Hablar por WhatsApp
            </a>
          </Reveal>
        </div>
        <Marquee items={PLATFORMS} reverse className="border-y-0" />
      </section>
    </main>
  );
}
