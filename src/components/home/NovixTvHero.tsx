"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BrandArt } from "@/components/brand/BrandArt";
import { ShinobiFoxMark } from "@/components/brand/ShinobiFox";
import { useCart } from "@/components/shop/CartProvider";
import { AVAILABILITY_LABEL } from "@/lib/constants";
import { FALLBACK_PRODUCTS } from "@/lib/fallback-catalog";
import { formatMoney } from "@/lib/money";
import type { ProductView } from "@/lib/types";

const BOGOTA_CLOCK = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function channelNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function NovixTvHero({ products }: { products: ProductView[] }) {
  const items = useMemo(
    () => (products.length >= 4 ? products.slice(0, 6) : FALLBACK_PRODUCTS.slice(0, 6)),
    [products],
  );
  const [channel, setChannel] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);
  const [zapping, setZapping] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const zapTimer = useRef<number | null>(null);
  const { add } = useCart();

  const current = items[channel] ?? items[0];

  useEffect(() => {
    const tick = () => setClock(BOGOTA_CLOCK.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const triggerZap = useCallback(() => {
    setZapping(true);
    if (zapTimer.current) window.clearTimeout(zapTimer.current);
    zapTimer.current = window.setTimeout(() => setZapping(false), 430);
  }, []);

  const selectChannel = useCallback(
    (index: number) => {
      if (!items.length) return;
      const next = ((index % items.length) + items.length) % items.length;
      setChannel(next);
      setGuideOpen(false);
      triggerZap();
    },
    [items.length, triggerZap],
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        selectChannel(channel + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        selectChannel(channel - 1);
      } else if (/^[1-6]$/.test(event.key)) {
        event.preventDefault();
        selectChannel(Number(event.key) - 1);
      } else if (event.key.toLowerCase() === "g") {
        setGuideOpen((value) => !value);
      } else if (event.key === "Escape") {
        setGuideOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [channel, selectChannel]);

  useEffect(() => {
    return () => {
      if (zapTimer.current) window.clearTimeout(zapTimer.current);
    };
  }, []);

  function addCurrent() {
    if (!current) return;
    add({
      slug: current.slug,
      name: current.name,
      price: current.price,
      modality: current.modality,
      duration: current.duration,
      accent: current.accent,
      art: current.art,
      priceVerified: current.priceVerified,
      categoryName: current.category.name,
    });
    setLastAdded(current.slug);
    window.setTimeout(() => setLastAdded(null), 1800);
  }

  if (!current) return null;

  return (
    <section className="relative overflow-hidden border-b border-line bg-[#050507] text-white">
      <style>{`
        .tv-crt { background: #050507; }
        .tv-scanlines {
          background: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px);
          mix-blend-mode: overlay;
        }
        .tv-vignette {
          background: radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.62) 100%);
        }
        .tv-static {
          background-image: repeating-radial-gradient(circle at 30% 40%, #ffffff 0 1px, #050507 1px 3px);
          background-size: 5px 5px;
          animation: nvx-static 0.16s steps(2, end) infinite;
        }
        .tv-zap { animation: nvx-zap 0.42s steps(3, end); }
        .tv-breathe { animation: nvx-breathe 16s ease-in-out infinite alternate; }
        .tv-ticker { animation: nvx-ticker 34s linear infinite; }
        @keyframes nvx-static { 50% { background-position: 3px 2px; } }
        @keyframes nvx-zap {
          0% { opacity: 0.45; transform: translateX(-8px) scale(1.01); filter: brightness(2.2) saturate(0.4); }
          30% { opacity: 0.92; transform: translateX(5px); filter: brightness(1.4); }
          65% { opacity: 0.55; transform: translateX(-3px); filter: contrast(1.6); }
          100% { opacity: 1; transform: none; filter: none; }
        }
        @keyframes nvx-breathe { from { transform: scale(1.04); } to { transform: scale(1.1); } }
        @keyframes nvx-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .tv-static, .tv-zap, .tv-ticker, .tv-breathe { animation: none; }
        }
      `}</style>

      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-electric/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#F472B6]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px] px-3 py-4 sm:px-5 sm:py-6">
        <div className="border border-white/15 bg-[#08080c] p-2 shadow-[0_40px_120px_rgba(0,0,0,0.55)] sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-1 pb-2 sm:px-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-6 items-center gap-2 bg-[#E50914] px-2 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                On air
              </span>
              <span className="font-display text-lg uppercase tracking-wide text-white/95 sm:text-xl">
                NØVIX TV
              </span>
              <span className="hidden border border-white/15 px-3 py-1 font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/45 sm:inline-flex">
                Canal {channelNumber(channel)} / {channelNumber(items.length - 1)}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/40">
              <span className="flex items-center gap-1.5 text-[#F472B6]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F472B6]" />
                En vivo
              </span>
              <span>{clock}</span>
              <span className="hidden sm:inline">Bogotá · CO</span>
            </div>
          </div>

          <div className="mt-2">
            <div className="min-w-0">
              <div className="tv-crt relative aspect-[16/10] min-h-[380px] overflow-hidden border border-white/15">
                <>
                    <div key={current.slug} className={`absolute inset-0 ${zapping ? "tv-zap" : ""}`}>
                      <div className="tv-breathe absolute inset-0">
                        <BrandArt
                          slug={current.slug}
                          name={current.name}
                          accent={current.accent}
                          categorySlug={current.category.slug}
                          style="neon"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/25" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.2),transparent_55%)]" />
                      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="flex items-center gap-1.5 bg-[#E50914] px-2 py-1 font-mono text-[0.38rem] uppercase tracking-[0.14em] text-white">
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                              Rec
                            </span>
                            <span className="border border-white/20 bg-black/20 px-2 py-1 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-white/65 backdrop-blur-sm">
                              {current.category.name}
                            </span>
                            <span className="border border-[#F472B6]/40 bg-[#F472B6]/10 px-2 py-1 font-mono text-[0.36rem] uppercase tracking-[0.12em] text-[#F472B6]">
                              {AVAILABILITY_LABEL[current.availability]}
                            </span>
                          </div>
                          <div className="text-right">
                              <ShinobiFoxMark className="ml-auto h-9 w-9 opacity-80" uid="tv-hero-fox" />
                            <p className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/50">
                              Canal {channelNumber(channel)}
                            </p>
                            <div className="mt-1 flex justify-end gap-0.5">
                              {[1, 2, 3, 4, 5].map((bar) => (
                                <span
                                  key={bar}
                                  className="w-1 bg-[#F472B6]"
                                  style={{ height: `${4 + bar * 2}px`, opacity: bar < 4 ? 0.95 : 0.35 }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="max-w-3xl">
                          <p className="font-mono text-[0.4rem] uppercase tracking-[0.18em] text-[#F472B6]">
                            NØVIX Original · señal {channelNumber(channel)}
                          </p>
                          <h1 className="mt-2 max-w-3xl break-words font-display text-[clamp(2.8rem,7vw,7rem)] uppercase leading-[0.78] tracking-[-0.02em] drop-shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
                            {current.name}
                          </h1>
                          <p className="mt-2 max-w-xl text-[0.78rem] leading-relaxed text-white/65 sm:text-[0.9rem]">
                            {current.tagline}
                          </p>
                        </div>

                        <div className="border-t border-white/20 bg-black/55 p-3 backdrop-blur-sm sm:p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                            <div className="flex min-w-0 flex-wrap items-end gap-x-3 gap-y-1">
                              <span className="font-display text-2xl leading-none sm:text-4xl">
                                {formatMoney(current.price)}
                              </span>
                              <span className="min-w-0 break-words font-mono text-[0.34rem] uppercase tracking-[0.1em] text-white/55 sm:text-[0.4rem] sm:tracking-[0.12em]">
                                {current.duration} · {current.modality}
                              </span>
                              <span className="hidden font-mono text-[0.4rem] uppercase tracking-[0.12em] text-white/35 sm:inline">
                                {current.priceVerified ? "Precio validado" : "Precio de referencia"}
                              </span>
                            </div>
                            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                              <Link
                                href={`/producto/${current.slug}`}
                                className="w-full bg-white px-3 py-2.5 text-center font-mono text-[0.4rem] uppercase tracking-[0.14em] text-black transition hover:bg-[#F472B6] sm:w-auto"
                              >
                                Ver ficha →
                              </Link>
                              <button
                                onClick={addCurrent}
                                disabled={current.availability === "sold_out"}
                                className="w-full border border-white/25 px-3 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-white/80 transition hover:border-white hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:w-auto"
                              >
                                {lastAdded === current.slug ? "Añadido ✓" : "Añadir a mi señal"}
                              </button>
                            </div>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.34rem] uppercase tracking-[0.14em] text-white/35">
                            <span>Pago validado por una persona</span>
                            <span className="text-[#F472B6]">Sin contraseñas</span>
                            <span className="hidden sm:inline">Soporte humano por WhatsApp</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {zapping && <div className="tv-static absolute inset-0 z-20 opacity-60" />}
                  </>

                {guideOpen && (
                  <div className="absolute inset-0 z-40 flex flex-col bg-[#050507]/95 p-3 backdrop-blur-sm sm:p-4">
                    <div className="flex items-center justify-between border-b border-white/15 pb-2">
                      <div>
                        <p className="font-mono text-[0.36rem] uppercase tracking-[0.16em] text-[#F472B6]">
                          Guía NØVIX TV · Hoy
                        </p>
                        <p className="mt-1 font-display text-xl uppercase leading-none">Programación</p>
                      </div>
                      <button
                        onClick={() => setGuideOpen(false)}
                        className="border border-white/15 px-2.5 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.1em] text-white/50 transition hover:border-[#F472B6] hover:text-[#F472B6]"
                      >
                        Cerrar ✕
                      </button>
                    </div>
                    <div className="mt-1 min-h-0 flex-1 overflow-y-auto">
                      {items.map((item, index) => (
                        <button
                          key={item.slug}
                          onClick={() => selectChannel(index)}
                          className={`grid w-full grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-2 border-b border-white/10 px-1 py-2 text-left transition hover:bg-white/5 ${
                            index === channel ? "bg-white/5" : ""
                          }`}
                        >
                          <span className="font-display text-lg leading-none text-white/30">{channelNumber(index)}</span>
                          <span className="min-w-0">
                            <span className="block truncate font-display text-sm uppercase leading-none">{item.name}</span>
                            <span className="mt-1 block truncate font-mono text-[0.3rem] uppercase tracking-[0.1em] text-white/35">
                              {item.category.name} · {item.duration}
                            </span>
                          </span>
                          <span className="text-right">
                            <span className={`block font-mono text-[0.32rem] uppercase tracking-[0.1em] ${index === channel ? "text-[#F472B6]" : "text-white/45"}`}>
                              {index === channel ? "Ahora" : "Disponible"}
                            </span>
                            <span className="mt-0.5 block font-mono text-[0.32rem] text-white/35">{formatMoney(item.price)}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 border border-white/10 bg-white/[0.03] p-2.5">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono text-[0.3rem] uppercase tracking-[0.14em] text-[#F472B6]">
                            Ahora en pantalla
                          </p>
                          <p className="mt-1 truncate font-display text-base uppercase leading-none">{current.name}</p>
                          <p className="mt-1 line-clamp-1 text-[0.4rem] leading-relaxed text-white/40">{current.tagline}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="font-display text-lg leading-none">{formatMoney(current.price)}</p>
                          <p className="mt-1 font-mono text-[0.3rem] uppercase tracking-[0.1em] text-white/35">{current.duration}</p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 font-mono text-[0.3rem] uppercase tracking-[0.1em] text-white/25">
                      Selecciona un canal para sintonizar · G para cerrar
                    </p>
                  </div>
                )}
                <div className="tv-scanlines pointer-events-none absolute inset-0 z-30" />
                <div className="tv-vignette pointer-events-none absolute inset-0 z-30" />
              </div>

              <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {items.map((item, index) => (
                  <button
                    key={item.slug}
                    onClick={() => selectChannel(index)}
                    className={`group min-w-0 border p-2 text-left transition ${
                      index === channel
                        ? "border-[#F472B6] bg-white/[0.08]"
                        : "border-white/10 bg-transparent hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.34rem] uppercase tracking-[0.14em] text-white/35">
                        {channelNumber(index)}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: item.accent, boxShadow: `0 0 10px ${item.accent}` }}
                      />
                    </div>
                    <p className="mt-2 truncate font-display text-sm uppercase leading-none">{item.name}</p>
                    <p className="mt-1 font-mono text-[0.34rem] uppercase tracking-[0.08em] text-white/40">
                      {formatMoney(item.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-2 overflow-hidden border border-white/10 bg-white/[0.02] py-1.5">
            <div className="tv-ticker flex w-max gap-6 whitespace-nowrap font-mono text-[0.36rem] uppercase tracking-[0.18em] text-white/35">
              {[...items, ...items].map((item, index) => (
                <span key={`${item.slug}-${index}`} className="flex items-center gap-3">
                  <span style={{ color: item.accent }}>●</span>
                  {item.name}
                  <span className="text-[#F472B6]">{"///"}</span>
                </span>
              ))}
              <span>Pago validado por una persona</span>
              <span className="text-[#F472B6]">{"///"}</span>
              <span>Soporte humano por WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
