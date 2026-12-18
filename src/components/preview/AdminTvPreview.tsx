"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ShinobiFoxMark } from "@/components/brand/ShinobiFox";
import { Icon } from "@/components/ui/Icon";

type SlotKind = "program" | "ad" | "combo";
type MediaType = "image" | "video";
type StyleId = "cinema" | "neon" | "clean";

type TvSlot = {
  id: string;
  title: string;
  subtitle: string;
  kind: SlotKind;
  mediaType: MediaType;
  mediaUrl: string;
  mediaName: string;
  accent: string;
  style: StyleId;
  ctaLabel: string;
  ctaHref: string;
  duration: string;
  active: boolean;
};

const ACCENTS = ["#F472B6", "#06B6D4", "#7C3AED", "#E50914", "#A3E635", "#F59E0B"];

const KIND_LABEL: Record<SlotKind, string> = {
  program: "Programa",
  ad: "Publicidad",
  combo: "Combo",
};

const INITIAL_SLOTS: TvSlot[] = [
  {
    id: "netflix",
    title: "Netflix",
    subtitle: "Series, películas y documentales.",
    kind: "program",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#E50914",
    style: "cinema",
    ctaLabel: "Ver ficha",
    ctaHref: "/producto/netflix",
    duration: "30 s",
    active: true,
  },
  {
    id: "disney",
    title: "Disney+",
    subtitle: "Disney, Pixar, Marvel y Star Wars.",
    kind: "program",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#06B6D4",
    style: "neon",
    ctaLabel: "Ver ficha",
    ctaHref: "/producto/disney-plus",
    duration: "30 s",
    active: true,
  },
  {
    id: "combo",
    title: "Combo NØVIX",
    subtitle: "Streaming + música desde $19.900.",
    kind: "combo",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#F472B6",
    style: "neon",
    ctaLabel: "Ver combos",
    ctaHref: "/combos",
    duration: "15 s",
    active: true,
  },
  {
    id: "spotify",
    title: "Spotify Premium",
    subtitle: "Música sin anuncios, en todos tus dispositivos.",
    kind: "ad",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#A3E635",
    style: "clean",
    ctaLabel: "Aprovechar",
    ctaHref: "/producto/spotify-premium",
    duration: "15 s",
    active: true,
  },
  {
    id: "max",
    title: "Max",
    subtitle: "HBO, Warner, DC y deportes.",
    kind: "program",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#7C3AED",
    style: "cinema",
    ctaLabel: "Ver ficha",
    ctaHref: "/producto/hbo-max",
    duration: "30 s",
    active: false,
  },
];

const fieldClass =
  "w-full border border-line bg-void px-3 py-2 text-sm text-bone outline-none transition placeholder:text-bone/20 focus:border-acid/60";
const labelClass = "mb-1 block font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/35";
const buttonClass =
  "chamfer-sm flex h-10 items-center justify-center gap-2 px-3 font-mono text-[0.56rem] uppercase tracking-[0.12em] transition";

function channelNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function newSlot(): TvSlot {
  return {
    id: `slot-${Math.random().toString(36).slice(2, 9)}`,
    title: "Nueva señal",
    subtitle: "Describe aquí lo que verá el visitante.",
    kind: "program",
    mediaType: "image",
    mediaUrl: "",
    mediaName: "",
    accent: "#F472B6",
    style: "cinema",
    ctaLabel: "Ver más",
    ctaHref: "/catalogo",
    duration: "15 s",
    active: true,
  };
}

export function AdminTvPreview() {
  const [slots, setSlots] = useState<TvSlot[]>(INITIAL_SLOTS);
  const [selectedId, setSelectedId] = useState(INITIAL_SLOTS[0].id);
  const [autoRotate, setAutoRotate] = useState(false);
  const [intervalSec, setIntervalSec] = useState(8);
  const [zapping, setZapping] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [clock, setClock] = useState("--:--:--");
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const zapTimer = useRef<number | null>(null);
  const objectUrl = useRef<string | null>(null);

  const current = slots.find((slot) => slot.id === selectedId) ?? slots[0];
  const activeSlots = slots.filter((slot) => slot.active);

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("es-CO", {
          hour12: false,
          timeZone: "America/Bogota",
        }),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (zapTimer.current) window.clearTimeout(zapTimer.current);
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    };
  }, []);

  function triggerZap() {
    setZapping(true);
    if (zapTimer.current) window.clearTimeout(zapTimer.current);
    zapTimer.current = window.setTimeout(() => setZapping(false), 420);
  }

  useEffect(() => {
    if (!autoRotate || activeSlots.length < 2) return;
    const id = window.setInterval(() => {
      setSelectedId((previous) => {
        const list = slots.filter((slot) => slot.active);
        if (list.length < 2) return previous;
        const index = list.findIndex((slot) => slot.id === previous);
        return list[(index + 1) % list.length]?.id ?? previous;
      });
      triggerZap();
    }, intervalSec * 1000);
    return () => window.clearInterval(id);
  }, [autoRotate, activeSlots.length, intervalSec, slots]);

  function updateCurrent(patch: Partial<TvSlot>) {
    setSlots((previous) =>
      previous.map((slot) => (slot.id === current.id ? { ...slot, ...patch } : slot)),
    );
    setDirty(true);
    setPublished(false);
  }

  function selectSlot(id: string) {
    setSelectedId(id);
    triggerZap();
  }

  function addSlot() {
    const slot = newSlot();
    setSlots((previous) => [...previous, slot]);
    setSelectedId(slot.id);
    setDirty(true);
    setPublished(false);
    triggerZap();
  }

  function deleteSlot() {
    if (slots.length <= 1) return;
    const remaining = slots.filter((slot) => slot.id !== current.id);
    setSlots(remaining);
    setSelectedId(remaining[0].id);
    setDirty(true);
    setPublished(false);
    triggerZap();
  }

  function moveSlot(direction: -1 | 1) {
    const index = slots.findIndex((slot) => slot.id === current.id);
    const next = index + direction;
    if (next < 0 || next >= slots.length) return;
    const copy = [...slots];
    const [item] = copy.splice(index, 1);
    copy.splice(next, 0, item);
    setSlots(copy);
    setDirty(true);
    setPublished(false);
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    const url = URL.createObjectURL(file);
    objectUrl.current = url;
    updateCurrent({
      mediaUrl: url,
      mediaName: file.name,
      mediaType: file.type.startsWith("video") ? "video" : "image",
    });
    event.target.value = "";
  }

  function clearMedia() {
    if (objectUrl.current) {
      URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = null;
    }
    updateCurrent({ mediaUrl: "", mediaName: "" });
  }

  function save() {
    setDirty(false);
    setPublished(false);
    setSavedAt(
      new Date().toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Bogota",
      }),
    );
  }

  function publish() {
    setDirty(false);
    setSavedAt(
      new Date().toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Bogota",
      }),
    );
    setPublished(true);
  }

  function resetDemo() {
    if (objectUrl.current) {
      URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = null;
    }
    setSlots(INITIAL_SLOTS);
    setSelectedId(INITIAL_SLOTS[0].id);
    setAutoRotate(false);
    setIntervalSec(8);
    setDirty(false);
    setPublished(false);
    setSavedAt(null);
    triggerZap();
  }

  const currentIndex = Math.max(0, slots.findIndex((slot) => slot.id === current.id));
  const currentChannel = channelNumber(currentIndex);
  const styleOverlay =
    current.style === "cinema"
      ? "bg-gradient-to-t from-black/90 via-black/25 to-black/20"
      : current.style === "neon"
        ? "bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.16),transparent_38%),linear-gradient(to_top,rgba(0,0,0,0.88),rgba(0,0,0,0.12))]"
        : "bg-gradient-to-t from-black/75 via-transparent to-transparent";

  return (
    <div className="min-h-screen bg-void text-bone">
      <style>{`
        .adv-static {
          background-image: repeating-radial-gradient(circle at 30% 40%, #ffffff 0 1px, #050507 1px 3px);
          background-size: 5px 5px;
          animation: adv-static 0.16s steps(2, end) infinite;
        }
        .adv-scanlines {
          background: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 3px);
          mix-blend-mode: overlay;
        }
        .adv-vignette {
          background: radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.62) 100%);
        }
        @keyframes adv-static { 50% { background-position: 3px 2px; } }
        @media (prefers-reduced-motion: reduce) {
          .adv-static { animation: none; }
        }
      `}</style>

      <div className="border-b border-line bg-surface/60">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-3 lg:px-8">
          <Link
            href="/preview/home-locuras"
            className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-bone/40 transition hover:text-acid"
          >
            ← Volver a conceptos
          </Link>
          <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-bone/25">
            NØVIX / Admin TV · Prototipo
          </span>
          <Link
            href="/"
            className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-acid transition hover:text-bone"
          >
            Ver home →
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-[1500px] px-4 py-7 lg:px-8 lg:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow text-acid">Administración</span>
            <h1 className="display mt-2 text-4xl text-bone lg:text-5xl">NØVIX TV</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bone/45">
              Así manejaría el administrador la señal de la home: sube videos o imágenes,
              escribe la publicidad, elige el estilo y decide si rota o se queda fija.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-line px-3 py-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-bone/35">
              {dirty ? "Cambios sin guardar" : published ? "Publicado · simulado" : "Borrador local"}
            </span>
            <button
              onClick={resetDemo}
              className={`${buttonClass} border border-line text-bone/45 hover:border-bone/35 hover:text-bone`}
            >
              <Icon name="refresh" size={13} />
              Reiniciar demo
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[400px_minmax(0,1fr)]">
          <aside className="order-2 space-y-3 xl:order-1">
            <section className="border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/55">
                  Señales
                </h2>
                <button
                  onClick={addSlot}
                  className="flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-acid transition hover:text-bone"
                >
                  <Icon name="plus" size={12} />
                  Añadir
                </button>
              </div>
              <div className="max-h-[270px] overflow-y-auto p-2">
                {slots.map((slot, index) => {
                  const selected = slot.id === current.id;
                  return (
                    <button
                      key={slot.id}
                      onClick={() => selectSlot(slot.id)}
                      className={`mb-1 flex w-full items-center gap-2 border px-2 py-2 text-left transition ${
                        selected
                          ? "border-acid/50 bg-acid/[0.06]"
                          : "border-transparent hover:border-line hover:bg-bone/[0.03]"
                      }`}
                    >
                      <span className="w-6 shrink-0 font-mono text-[0.52rem] text-bone/25">
                        {channelNumber(index)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-bone/85">{slot.title}</span>
                        <span className="mt-0.5 block font-mono text-[0.46rem] uppercase tracking-[0.1em] text-bone/30">
                          {KIND_LABEL[slot.kind]} · {slot.duration}
                        </span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${slot.active ? "" : "opacity-20"}`}
                        style={{ background: slot.accent, boxShadow: slot.active ? `0 0 8px ${slot.accent}` : undefined }}
                      />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/55">
                  Editar señal
                </h2>
                <span className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-bone/25">
                  Canal {currentChannel}
                </span>
              </div>
              <div className="space-y-3 p-3">
                <div>
                  <label className={labelClass} htmlFor="slot-title">Título</label>
                  <input
                    id="slot-title"
                    value={current.title}
                    onChange={(event) => updateCurrent({ title: event.target.value })}
                    className={fieldClass}
                    placeholder="Ej. Netflix"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="slot-subtitle">Texto / publicidad</label>
                  <textarea
                    id="slot-subtitle"
                    value={current.subtitle}
                    onChange={(event) => updateCurrent({ subtitle: event.target.value })}
                    rows={2}
                    className={fieldClass}
                    placeholder="Lo que quieres comunicar en pantalla"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass} htmlFor="slot-kind">Tipo</label>
                    <select
                      id="slot-kind"
                      value={current.kind}
                      onChange={(event) => updateCurrent({ kind: event.target.value as SlotKind })}
                      className={fieldClass}
                    >
                      <option value="program">Programa</option>
                      <option value="ad">Publicidad</option>
                      <option value="combo">Combo</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="slot-style">Estilo</label>
                    <select
                      id="slot-style"
                      value={current.style}
                      onChange={(event) => updateCurrent({ style: event.target.value as StyleId })}
                      className={fieldClass}
                    >
                      <option value="cinema">Cine</option>
                      <option value="neon">Neón</option>
                      <option value="clean">Limpio</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="slot-media">Video o imagen</label>
                  <input
                    id="slot-media"
                    type="file"
                    accept="video/*,image/*"
                    onChange={handleFile}
                    className="block w-full cursor-pointer border border-line bg-void px-3 py-2 text-[0.65rem] text-bone/45 file:mr-3 file:border-0 file:bg-acid/15 file:px-2 file:py-1 file:font-mono file:text-[0.5rem] file:uppercase file:tracking-[0.1em] file:text-acid"
                  />
                  {current.mediaName && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 border border-line/70 px-2 py-1.5">
                      <span className="truncate font-mono text-[0.46rem] uppercase tracking-[0.08em] text-bone/35">
                        {current.mediaName}
                      </span>
                      <button
                        onClick={clearMedia}
                        className="shrink-0 font-mono text-[0.46rem] uppercase tracking-[0.08em] text-red-300/70 hover:text-red-300"
                      >
                        Quitar
                      </button>
                    </div>
                  )}
                  <input
                    value={current.mediaUrl.startsWith("blob:") ? "" : current.mediaUrl}
                    onChange={(event) => updateCurrent({ mediaUrl: event.target.value, mediaName: "" })}
                    className={`${fieldClass} mt-1.5 text-[0.65rem]`}
                    placeholder="O pega una URL de video/imagen"
                  />
                  <div className="mt-1.5 flex gap-2">
                    <select
                      value={current.mediaType}
                      onChange={(event) => updateCurrent({ mediaType: event.target.value as MediaType })}
                      className={`${fieldClass} w-auto py-1 text-[0.55rem]`}
                      aria-label="Tipo de archivo"
                    >
                      <option value="image">Imagen</option>
                      <option value="video">Video</option>
                    </select>
                    <span className="self-center font-mono text-[0.44rem] uppercase tracking-[0.08em] text-bone/25">
                      Se reproduce silenciado en loop
                    </span>
                  </div>
                </div>

                <div>
                  <span className={labelClass}>Color de acento</span>
                  <div className="flex flex-wrap gap-1.5">
                    {ACCENTS.map((color) => (
                      <button
                        key={color}
                        onClick={() => updateCurrent({ accent: color })}
                        className={`h-7 w-7 border-2 transition ${
                          current.accent === color ? "border-bone" : "border-transparent hover:border-bone/40"
                        }`}
                        style={{ background: color }}
                        aria-label={`Usar color ${color}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass} htmlFor="slot-cta">Botón</label>
                    <input
                      id="slot-cta"
                      value={current.ctaLabel}
                      onChange={(event) => updateCurrent({ ctaLabel: event.target.value })}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="slot-href">Enlace</label>
                    <input
                      id="slot-href"
                      value={current.ctaHref}
                      onChange={(event) => updateCurrent({ ctaHref: event.target.value })}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass} htmlFor="slot-duration">Duración</label>
                    <select
                      id="slot-duration"
                      value={current.duration}
                      onChange={(event) => updateCurrent({ duration: event.target.value })}
                      className={fieldClass}
                    >
                      <option value="10 s">10 s</option>
                      <option value="15 s">15 s</option>
                      <option value="30 s">30 s</option>
                      <option value="45 s">45 s</option>
                    </select>
                  </div>
                  <div>
                    <span className={labelClass}>Estado</span>
                    <button
                      onClick={() => updateCurrent({ active: !current.active })}
                      className={`flex h-[38px] w-full items-center justify-between border px-3 font-mono text-[0.52rem] uppercase tracking-[0.1em] transition ${
                        current.active
                          ? "border-acid/40 text-acid"
                          : "border-line text-bone/30"
                      }`}
                    >
                      {current.active ? "Activa" : "Pausada"}
                      <span className={`h-2 w-2 rounded-full ${current.active ? "bg-acid" : "bg-bone/20"}`} />
                    </button>
                  </div>
                </div>

                <div className="flex gap-1.5 border-t border-line pt-3">
                  <button
                    onClick={() => moveSlot(-1)}
                    className={`${buttonClass} flex-1 border border-line text-bone/45 hover:border-bone/35 hover:text-bone`}
                  >
                    ↑ Subir
                  </button>
                  <button
                    onClick={() => moveSlot(1)}
                    className={`${buttonClass} flex-1 border border-line text-bone/45 hover:border-bone/35 hover:text-bone`}
                  >
                    ↓ Bajar
                  </button>
                  <button
                    onClick={deleteSlot}
                    disabled={slots.length <= 1}
                    className={`${buttonClass} border border-red-500/20 text-red-300/60 hover:border-red-500/50 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-30`}
                  >
                    <Icon name="trash" size={13} />
                  </button>
                </div>
              </div>
            </section>

            <section className="border border-line bg-surface p-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/55">
                    Cambio automático
                  </h2>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-bone/35">
                    Apagado: la home se queda en la señal que elijas. Encendido: rota sola.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAutoRotate((value) => !value);
                    setDirty(true);
                    setPublished(false);
                  }}
                  className={`relative h-6 w-11 shrink-0 border transition ${
                    autoRotate ? "border-acid/60 bg-acid/20" : "border-line bg-void"
                  }`}
                  aria-pressed={autoRotate}
                  aria-label="Activar cambio automático"
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 transition ${
                      autoRotate ? "left-[22px] bg-acid" : "left-0.5 bg-bone/25"
                    }`}
                  />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-2">
                <label className={`${labelClass} mb-0`} htmlFor="slot-interval">Cada</label>
                <select
                  id="slot-interval"
                  value={intervalSec}
                  onChange={(event) => {
                    setIntervalSec(Number(event.target.value));
                    setDirty(true);
                    setPublished(false);
                  }}
                  className={`${fieldClass} w-24 py-1 text-[0.6rem]`}
                >
                  <option value={8}>8 s</option>
                  <option value={15}>15 s</option>
                  <option value={30}>30 s</option>
                  <option value={60}>60 s</option>
                </select>
              </div>
            </section>

            <div className="flex gap-2">
              <button
                onClick={save}
                className={`${buttonClass} flex-1 border border-line text-bone/55 hover:border-acid/40 hover:text-acid`}
              >
                <Icon name="check" size={13} />
                Guardar
              </button>
              <button
                onClick={publish}
                className={`${buttonClass} flex-1 bg-acid text-bone hover:bg-acid/90`}
              >
                <Icon name="bolt" size={13} />
                Publicar
              </button>
            </div>
            <p className="font-mono text-[0.46rem] uppercase leading-relaxed tracking-[0.08em] text-bone/20">
              Prototipo visual. No guarda en la base todavía.
              {savedAt ? ` Último guardado: ${savedAt}.` : ""}
            </p>
          </aside>

          <section className="order-1 min-w-0 xl:order-2">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-acid">
                  Vista previa · home
                </p>
                <p className="mt-1 text-[0.78rem] text-bone/35">
                  Lo que ve el visitante con la señal seleccionada.
                </p>
              </div>
              <div className="flex gap-1">
                {(["desktop", "mobile"] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => setDevice(option)}
                    className={`border px-3 py-1.5 font-mono text-[0.48rem] uppercase tracking-[0.1em] transition ${
                      device === option
                        ? "border-acid/50 text-acid"
                        : "border-line text-bone/30 hover:text-bone/60"
                    }`}
                  >
                    {option === "desktop" ? "Desktop" : "Móvil"}
                  </button>
                ))}
              </div>
            </div>

            <div className={`border border-white/15 bg-[#08080c] p-2 ${device === "mobile" ? "mx-auto max-w-[420px]" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-1 pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-5 items-center gap-1.5 bg-[#E50914] px-2 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    On air
                  </span>
                  <span className="font-display text-base uppercase tracking-wide text-white/90">NØVIX TV</span>
                  <span className="border border-white/15 px-2 py-0.5 font-mono text-[0.38rem] uppercase tracking-[0.12em] text-white/30">
                    Señal {currentChannel}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-white/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
                  {clock} · Bogotá
                </div>
              </div>

              <div
                className={`relative mt-2 overflow-hidden bg-[#050507] ${
                  device === "mobile" ? "aspect-[9/13]" : "aspect-[16/10] min-h-[330px]"
                }`}
              >
                {current.mediaUrl && current.mediaType === "video" ? (
                  <video
                    key={current.mediaUrl}
                    src={current.mediaUrl}
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : current.mediaUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={current.mediaUrl}
                    alt={current.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 72% 25%, ${current.accent}55 0%, transparent 40%), radial-gradient(circle at 18% 82%, ${current.accent}22 0%, transparent 45%), linear-gradient(135deg, #08080c 0%, #0b0910 55%, #050507 100%)`,
                    }}
                  />
                )}

                {!current.mediaUrl && (
                  <>
                    <ShinobiFoxMark className="absolute -right-8 top-1/2 h-72 w-72 -translate-y-1/2 opacity-[0.12]" />
                    <p
                      className={`absolute left-4 top-1/2 -translate-y-1/2 break-words font-display uppercase leading-[0.78] text-white/85 ${
                        device === "mobile" ? "max-w-[82%] text-5xl" : "max-w-[72%] text-[clamp(2.6rem,7vw,7rem)]"
                      }`}
                      style={{ textShadow: `0 0 50px ${current.accent}66` }}
                    >
                      {current.title}
                    </p>
                  </>
                )}

                <div className={`absolute inset-0 ${styleOverlay}`} />
                <div className="relative z-10 flex h-full flex-col justify-between p-3 sm:p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="border border-white/20 bg-black/40 px-2 py-1 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-white/60">
                        {KIND_LABEL[current.kind]}
                      </span>
                      <span className="border border-white/10 px-2 py-1 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-white/35">
                        {current.active ? "En vivo" : "Pausada"}
                      </span>
                    </div>
                    <span className="font-mono text-[0.36rem] uppercase tracking-[0.12em] text-white/30">
                      {current.duration}
                    </span>
                  </div>

                  <div className="max-w-[78%]">
                    <p
                      className="font-mono text-[0.34rem] uppercase tracking-[0.16em]"
                      style={{ color: current.accent }}
                    >
                      {current.kind === "ad" ? "Espacio publicitario" : current.kind === "combo" ? "Combo NØVIX" : "NØVIX Original"}
                    </p>
                    <h2 className="mt-1 font-display text-2xl uppercase leading-[0.9] text-white sm:text-3xl">
                      {current.title}
                    </h2>
                    <p className="mt-1 max-w-lg text-[0.72rem] leading-relaxed text-white/55 sm:text-xs">
                      {current.subtitle}
                    </p>
                    <a
                      href={current.ctaHref}
                      className="mt-3 inline-flex items-center gap-2 px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-black transition hover:brightness-110"
                      style={{ background: current.accent }}
                    >
                      {current.ctaLabel || "Ver más"} <span>→</span>
                    </a>
                  </div>
                </div>

                {!current.active && (
                  <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-black/75 backdrop-blur-[2px]">
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.18em] text-white/40">
                      Señal pausada
                    </span>
                    <p className="font-display text-2xl uppercase text-white/80">Fuera del aire</p>
                    <button
                      onClick={() => updateCurrent({ active: true })}
                      className="mt-1 border border-white/25 px-3 py-1.5 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-white/60 hover:border-white/60 hover:text-white"
                    >
                      Activar señal
                    </button>
                  </div>
                )}

                {zapping && <div className="adv-static absolute inset-0 z-30 opacity-60" />}
                <div className="adv-scanlines pointer-events-none absolute inset-0 z-20" />
                <div className="adv-vignette pointer-events-none absolute inset-0 z-20" />
              </div>

              <div className={`mt-2 grid gap-1.5 ${device === "mobile" ? "grid-cols-2" : "grid-cols-3 sm:grid-cols-5"}`}>
                {slots.map((slot, index) => (
                  <button
                    key={slot.id}
                    onClick={() => selectSlot(slot.id)}
                    className={`group min-w-0 border p-2 text-left transition ${
                      slot.id === current.id
                        ? "border-white/50 bg-white/[0.08]"
                        : "border-white/10 hover:border-white/30"
                    } ${slot.active ? "" : "opacity-40"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.34rem] uppercase tracking-[0.14em] text-white/35">
                        {channelNumber(index)}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: slot.accent, boxShadow: `0 0 8px ${slot.accent}` }}
                      />
                    </div>
                    <p className="mt-1 truncate font-display text-[0.66rem] uppercase leading-none text-white/80">
                      {slot.title}
                    </p>
                    <p className="mt-1 font-mono text-[0.3rem] uppercase tracking-[0.1em] text-white/30">
                      {KIND_LABEL[slot.kind]}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {[
                ["01", "Sube el contenido", "Video o imagen, o pega una URL. Se reproduce silenciado en loop."],
                ["02", "Define el estilo", "Color, tipo de señal, botón y texto publicitario."],
                ["03", "Decide la rotación", "Fija o automática. Tú controlas el ritmo y el orden."],
              ].map(([number, title, text]) => (
                <div key={number} className="border border-line bg-surface p-3">
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-acid">{number}</span>
                  <p className="mt-1 font-display text-sm uppercase text-bone/80">{title}</p>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-bone/35">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 border border-line bg-surface p-3">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/45">
                Cómo se conecta al panel real
              </p>
              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-bone/35">
                Al aprobarlo, esta pantalla entra como <strong className="text-bone/60">/admin/tv</strong> dentro del panel.
                Cada señal se guarda con su video, texto, color, botón, orden y estado. La home lee solo las activas:
                si el cambio automático está apagado, muestra la que dejes seleccionada; si está encendido, rota en el orden que definas.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
