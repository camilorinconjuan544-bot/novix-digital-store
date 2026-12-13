import Link from "next/link";
import type { ReactNode } from "react";
import { Cover } from "@/components/editorial/Cover";
import { DialLogo } from "@/components/brand/DialLogo";
import { MascotNova } from "@/components/brand/MascotNova";
import { Barcode, Postmark, Stamp, Tape, Waveform } from "@/components/nvx/Bits";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MOCK_PRODUCTS, type MockProduct } from "@/components/preview-a/data";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";

function product(slug: string): MockProduct {
  return MOCK_PRODUCTS.find((item) => item.slug === slug) ?? MOCK_PRODUCTS[0];
}

const NETFLIX = product("netflix");
const DISNEY = product("disney-plus");
const MAX = product("hbo-max");
const SPOTIFY = product("spotify-premium");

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
      ? "bg-[#2440D8] text-white hover:bg-[#1B33B8]"
      : variant === "light"
        ? "bg-[#F2C14E] text-[#171310] hover:bg-[#E8B53F]"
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

function MiniCover({
  item,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  item: MockProduct;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={`shadow-[0_16px_30px_rgba(23,19,16,0.2)] ${className}`}>
      <Cover product={item} ratio={ratio} />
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

function PortadaHero() {
  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10">
      <div className="nvx-dots pointer-events-none absolute inset-0 opacity-20" />
      <div className="relative border border-[#171310]/25 bg-[#FBF4E4] p-5 sm:p-7">
        <MockTop label="Edición 02 · Diciembre 2026 · Colombia" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
              <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#6E6559]">
                On air · Señal humana
              </span>
              <Waveform className="h-4 w-16 text-[#2440D8]" />
            </div>
            <h3 className="ed-serif mt-4 text-[clamp(2.8rem,5.2vw,5.4rem)] font-black leading-[0.84] tracking-[-0.055em]">
              Tu entretenimiento,
              <br />
              <em className="text-[#2440D8]">con señal humana.</em>
            </h3>
            <p className="mt-5 max-w-xl text-[0.94rem] leading-relaxed text-[#6E6559]">
              Netflix, Disney+, Spotify y más. Elige tu plan, paga por Nequi o Bancolombia y recibe
              los pasos por WhatsApp. Sin contraseñas y con seguimiento real.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Cta href="/#planes">Sintoniza tu plan</Cta>
              <Cta href="/#como" variant="ghost">Cómo funciona</Cta>
            </div>
            <div className="mt-8 grid gap-3 border-t border-[#171310]/15 pt-4 text-[0.78rem] text-[#171310] sm:grid-cols-3">
              <p><span className="text-[#C8552F]">01</span> Sin contraseñas</p>
              <p><span className="text-[#C8552F]">02</span> Pago validado</p>
              <p><span className="text-[#C8552F]">03</span> Seguimiento real</p>
            </div>
          </div>
          <div className="relative min-h-[360px] lg:min-h-[430px]">
            <MiniCover item={NETFLIX} className="absolute left-1 top-2 w-[62%] rotate-[-3deg]" />
            <MiniCover item={DISNEY} className="absolute right-0 top-14 w-[47%] rotate-[4deg]" />
            <MiniCover item={SPOTIFY} className="absolute bottom-1 left-4 w-[43%] rotate-[2deg]" />
            <MiniCover item={MAX} className="absolute bottom-9 right-1 w-[35%] rotate-[-4deg]" />
            <Tape className="left-[34%] top-0 rotate-[-8deg]" />
            <Stamp className="absolute right-2 top-2 rotate-[5deg] text-[#C8552F]">Plan del mes</Stamp>
            <div className="absolute bottom-0 left-0 border border-[#171310]/25 bg-[#F2C14E] px-3 py-2 text-[0.7rem] font-semibold">
              Desde {formatMoney(NETFLIX.price)}
            </div>
            <Postmark className="absolute bottom-2 right-12 text-[#C8552F]" />
            <Barcode className="absolute bottom-1 left-[45%] text-[#171310]/55" />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#171310]/15 pt-3 font-mono text-[0.48rem] uppercase tracking-[0.16em] text-[#6E6559]">
          <span>NØVIX · Edición 02 · Impreso en Colombia</span>
          <span>Netflix · Disney+ · Max · Spotify</span>
        </div>
      </div>
    </div>
  );
}

function DialHero() {
  return (
    <div className="relative overflow-hidden bg-[#F2C14E] p-5 sm:p-8 lg:p-10">
      <div className="nvx-halftone pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative border border-[#171310]/25 bg-[#F3EAD8] p-5 sm:p-7">
        <MockTop label="FM 88.1 · On air · Colombia" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#C8552F]">Sintoniza tu entretenimiento</p>
            <h3 className="ed-serif mt-3 text-[clamp(2.8rem,5vw,5rem)] font-black leading-[0.84] tracking-[-0.055em]">
              Elige tu frecuencia.
              <br />
              <em className="text-[#2440D8]">Nosotros ponemos la señal.</em>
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
          <div>
            <div className="relative mx-auto aspect-square w-full max-w-[400px] rounded-full border-2 border-[#171310]/30 bg-[#FBF4E4] p-4 shadow-[0_24px_50px_rgba(23,19,16,0.18)]">
              <div className="absolute inset-3 rounded-full border border-dashed border-[#171310]/20" />
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="100" cy="100" r="84" fill="none" stroke="#171310" strokeOpacity="0.18" />
                {Array.from({ length: 25 }).map((_, index) => {
                  const angle = -120 + index * 10;
                  const major = index % 5 === 0;
                  return (
                    <line
                      key={index}
                      x1="100"
                      y1="18"
                      x2="100"
                      y2={major ? "29" : "23"}
                      transform={`rotate(${angle} 100 100)`}
                      stroke="#171310"
                      strokeWidth={major ? 1.5 : 0.8}
                      strokeLinecap="round"
                    />
                  );
                })}
                <line x1="100" y1="100" x2="148" y2="43" stroke="#C8552F" strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="100" r="4" fill="#2440D8" />
              </svg>
              <span className="absolute left-8 top-7 font-mono text-[0.48rem] tracking-[0.12em] text-[#6E6559]">88.1</span>
              <span className="absolute right-8 top-7 font-mono text-[0.48rem] tracking-[0.12em] text-[#6E6559]">92.3</span>
              <span className="absolute bottom-9 left-8 font-mono text-[0.48rem] tracking-[0.12em] text-[#6E6559]">96.7</span>
              <span className="absolute bottom-9 right-8 font-mono text-[0.48rem] tracking-[0.12em] text-[#6E6559]">104.7</span>
              <div className="absolute inset-x-0 top-[58%] text-center">
                <p className="font-mono text-[0.45rem] uppercase tracking-[0.22em] text-[#6E6559]">Sintonizando</p>
                <p className="ed-serif mt-1 text-[2.5rem] font-black leading-none">NØVIX</p>
                <p className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.2em] text-[#C8552F]">Señal humana</p>
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-2">
              {[NETFLIX, DISNEY, SPOTIFY, MAX].map((item) => (
                <MiniCover key={item.slug} item={item} className="w-14" ratio="aspect-square" />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-[#171310]/15 pt-2 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#6E6559]">
              <span>Netflix · 88.1</span>
              <span>Disney+ · 92.3</span>
              <span>Max · 96.7</span>
              <span>Spotify · 104.7</span>
            </div>
          </div>
        </div>
        <div className="mt-6 overflow-hidden border-t border-[#171310]/15 pt-3">
          <div className="flex gap-8 whitespace-nowrap font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]">
            <span>Netflix</span><span>·</span><span>Disney+</span><span>·</span><span>Max</span><span>·</span><span>Spotify</span><span>·</span><span>Prime Video</span><span>·</span><span>Crunchyroll</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsAppHero() {
  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10">
      <div className="relative grid gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[#6E6559]">
              Atención humana · Colombia
            </span>
          </div>
          <h3 className="ed-serif mt-4 text-[clamp(2.8rem,5.2vw,5.4rem)] font-black leading-[0.84] tracking-[-0.055em]">
            Tu entretenimiento,
            <br />
            <em className="text-[#2440D8]">sin contraseñas.</em>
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
            <MascotNova pose="support" bare className="nvx-duotone h-24 w-auto" label="NØVA, mascota de NØVIX" />
            <p className="nvx-hand max-w-[170px] text-[1.35rem] leading-tight text-[#C8552F]">
              yo te paso los pasos, tranquilo.
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="border border-[#171310]/25 bg-[#FBF4E4] shadow-[12px_12px_0_#C8552F]">
            <div className="flex items-center justify-between gap-3 bg-[#2440D8] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                  <Icon name="whatsapp" size={16} />
                </span>
                <div>
                  <p className="text-[0.82rem] font-semibold leading-none">NØVIX</p>
                  <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.16em] text-white/70">en línea · señal humana</p>
                </div>
              </div>
              <span className="font-mono text-[0.48rem] tracking-[0.1em] text-white/70">NVX-8F2K</span>
            </div>
            <div className="space-y-3 p-4 text-[0.8rem]">
              <div className="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#F2C14E] p-3 text-[#171310]">
                Hola, quiero Netflix.
              </div>
              <div className="max-w-[88%] rounded-lg rounded-tl-none border border-[#171310]/15 bg-white p-3 text-[#171310]">
                Listo. Pago por Nequi o Bancolombia. Te paso los pasos.
              </div>
              <div className="mx-auto w-fit border border-[#C8552F]/40 bg-[#C8552F]/5 px-3 py-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#C8552F]">
                Pago validado ✓
              </div>
              <div className="max-w-[88%] rounded-lg rounded-tl-none border border-[#171310]/15 bg-white p-3 text-[#171310]">
                Activado. Sin pedirte contraseña. Cualquier cosa, aquí estoy.
              </div>
              <div className="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#F2C14E] p-3 text-[#171310]">
                Gracias 🙌
              </div>
              <div className="flex items-center justify-between border-t border-[#171310]/10 pt-2 font-mono text-[0.45rem] uppercase tracking-[0.12em] text-[#6E6559]">
                <span>Hoy · 10:42</span>
                <span className="flex items-center gap-1"><Icon name="check" size={11} /> leído</span>
              </div>
            </div>
          </div>
          <Tape className="-top-3 left-8 rotate-[-6deg]" />
          <Stamp className="absolute -right-2 top-28 rotate-[7deg] bg-[#FBF4E4] text-[#C8552F]">Sin contraseñas</Stamp>
          <div className="absolute -bottom-4 -left-2 border border-[#171310]/20 bg-[#FBF4E4] px-3 py-2 shadow-[4px_4px_0_#2440D8]">
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-[#6E6559]">Seguimiento real</p>
            <p className="ed-serif mt-1 text-[1.05rem] font-semibold leading-tight">Tu pedido no desaparece.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollageHero() {
  return (
    <div className="relative overflow-hidden bg-[#F3EAD8] p-5 sm:p-8 lg:p-10">
      <div className="nvx-grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative lg:min-h-[640px]">
        <div className="relative z-10 w-full rotate-[-1.5deg] border border-[#171310]/25 bg-[#FBF4E4] p-6 shadow-[10px_12px_0_rgba(23,19,16,0.15)] lg:absolute lg:left-0 lg:top-6 lg:w-[54%]">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8552F]" />
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-[#6E6559]">On air · señal humana</span>
            <Waveform className="h-4 w-14 text-[#2440D8]" />
          </div>
          <h3 className="ed-serif mt-4 text-[clamp(2.7rem,4.7vw,4.8rem)] font-black leading-[0.85] tracking-[-0.055em]">
            Tu entretenimiento,
            <br />
            <em className="text-[#2440D8]">con señal humana.</em>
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
        </div>
        <MiniCover item={NETFLIX} className="relative mt-7 w-[72%] rotate-[2deg] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:w-[38%]" />
        <MiniCover item={DISNEY} className="relative ml-auto -mt-10 w-[56%] rotate-[-4deg] lg:absolute lg:right-[22%] lg:top-[35%] lg:mt-0 lg:w-[32%]" />
        <MiniCover item={SPOTIFY} className="relative -mt-6 w-[48%] rotate-[2deg] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[35%]" />
        <Tape className="left-[46%] top-0 hidden rotate-[-10deg] lg:block" />
        <Stamp className="absolute right-4 top-4 hidden rotate-[6deg] text-[#C8552F] lg:inline-block">Plan del mes</Stamp>
        <div className="absolute bottom-2 left-[40%] hidden rotate-[-3deg] border border-[#171310]/25 bg-[#F2C14E] px-4 py-3 text-[0.72rem] font-semibold shadow-[4px_4px_0_#171310] lg:block">
          Desde {formatMoney(NETFLIX.price)}
          <span className="block font-mono text-[0.42rem] uppercase tracking-[0.14em] text-[#6E6559]">al mes</span>
        </div>
        <MascotNova pose="support" bare className="nvx-duotone absolute bottom-10 left-[6%] hidden h-44 w-auto lg:block" label="NØVA, mascota de NØVIX" />
        <p className="nvx-hand absolute bottom-24 left-[28%] hidden rotate-[-4deg] text-[1.35rem] leading-tight text-[#C8552F] lg:block">
          la señal llega, tú eliges qué ver.
        </p>
        <Postmark className="absolute right-6 top-7 hidden text-[#C8552F] lg:flex" />
        <Barcode className="absolute bottom-2 left-2 hidden text-[#171310]/60 lg:flex" />
      </div>
    </div>
  );
}

export default function HeroReferencesPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171310]/15 pb-5">
        <Link href="/" className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#6E6559] transition hover:text-[#171310]">
          ← Volver a la tienda
        </Link>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[#6E6559]">
          NØVIX · Edición 02 · Referencias de hero
        </span>
      </header>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">04 mejoras / elige una</p>
          <h1 className="ed-serif mt-4 max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[0.82] tracking-[-0.06em]">
            Cuatro formas de abrir la señal.
          </h1>
        </div>
        <div className="border-l border-[#171310]/15 pl-5 lg:pl-8">
          <p className="text-[0.95rem] leading-relaxed text-[#6E6559]">
            La base es el hero actual. Estas cuatro rutas cambian el foco: portada editorial, dial de
            radio, conversación de WhatsApp o collage físico. No son cuatro páginas nuevas; son cuatro
            formas de mejorar la misma primera pantalla.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              ["01", "Portada", "#portada"],
              ["02", "Dial", "#dial"],
              ["03", "WhatsApp", "#whatsapp"],
              ["04", "Collage", "#collage"],
            ].map(([number, name, href]) => (
              <a key={name} href={href} className="border border-[#171310]/20 px-2.5 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-[#6E6559] transition hover:bg-[#171310] hover:text-[#F3EAD8]">
                {number} · {name}
              </a>
            ))}
          </div>
          <p className="nvx-hand mt-6 text-2xl text-[#C8552F]">la primera pantalla también se sintoniza.</p>
        </div>
      </section>

      <div id="portada">
        <HeroFrame
          number="01"
          name="Portada"
          idea="Más jerarquía editorial: masthead, fecha, portada, líneas de cubierta y código de barras. Se siente como una revista, no como una landing."
          fit="quieres que la marca se vea más impresa y con más información visible."
        >
          <PortadaHero />
        </HeroFrame>
      </div>

      <div id="dial">
        <HeroFrame
          number="02"
          name="Dial"
          idea="El hero se vuelve un receptor: frecuencia, aguja, planes y portadas como discos. La metáfora de sintonizar pasa de detalle a protagonista."
          fit="quieres interacción y una imagen de marca más memorable."
        >
          <DialHero />
        </HeroFrame>
      </div>

      <div id="whatsapp">
        <HeroFrame
          number="03"
          name="WhatsApp"
          idea="La promesa se prueba con una conversación real: pago validado, pasos, activación sin contraseñas. El hero vende confianza, no solo estética."
          fit="quieres mejorar conversión y bajar la objeción de '¿quién está detrás?'."
        >
          <WhatsAppHero />
        </HeroFrame>
      </div>

      <div id="collage">
        <HeroFrame
          number="04"
          name="Collage"
          idea="Papel, cinta, sellos, portadas recortadas y NØVA. Menos plantilla, más objeto físico; el hero se siente hecho a mano."
          fit="quieres que la marca se vea más humana y menos 'diseñada por IA'."
        >
          <CollageHero />
        </HeroFrame>
      </div>

      <section className="mt-12 border border-[#171310]/20 bg-[#FBF4E4] p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-[#C8552F]">Mi lectura</p>
            <h2 className="ed-serif mt-3 text-4xl font-black leading-none md:text-5xl">Cada una mejora algo distinto.</h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-[#6E6559]">
              La 03 es la que más puede mover conversión; la 01 es la que más ordena la marca; la 02 es
              la más memorable; la 04 es la que más personalidad tiene. Se puede mezclar: por ejemplo,
              la estructura de la 01 con la prueba de la 03.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["01", "Portada", "Marca y jerarquía."],
              ["02", "Dial", "Interacción y memoria."],
              ["03", "WhatsApp", "Confianza y conversión."],
              ["04", "Collage", "Humanidad y tacto."],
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
        <span>NØVIX · Referencias de hero · Edición 02</span>
        <span>Dime el número y lo llevo a la home.</span>
      </footer>
    </main>
  );
}
