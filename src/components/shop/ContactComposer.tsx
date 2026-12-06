"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { track } from "@/lib/track";

const TOPICS = [
  { value: "producto", label: "Consulta de producto" },
  { value: "pedido", label: "Seguimiento de pedido" },
  { value: "pago", label: "Dudas de pago" },
  { value: "soporte", label: "Soporte técnico" },
  { value: "otro", label: "Otro" },
];

export function ContactComposer() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("producto");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");

  const href = useMemo(() => {
    const topicLabel = TOPICS.find((item) => item.value === topic)?.label ?? topic;
    const body = [
      `Hola NØVIX, soy ${name || "[tu nombre]"}.`,
      `Motivo: ${topicLabel}.`,
      message ? message : "Quiero conocer disponibilidad y condiciones.",
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
  }, [name, topic, message]);

  const lookup = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    router.push(`/pedido/${clean}`);
  };

  return (
    <div className="space-y-6">
      <div className="border border-line bg-[#0A0810] p-5">
        <h2 className="font-display text-xl uppercase text-bone">Arma tu mensaje</h2>
        <p className="mt-1 text-[0.75rem] text-bone/40">
          El mensaje se abre en tu WhatsApp. No se envía nada sin que tú lo confirmes.
        </p>
        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/40">
              Tu nombre
            </span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nombre"
              className="chamfer-sm h-10 w-full border border-line bg-void px-3 text-sm outline-none focus:border-acid/60"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/40">
              Motivo
            </span>
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className="chamfer-sm h-10 w-full border border-line bg-void px-2 text-sm outline-none focus:border-acid/60"
            >
              {TOPICS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/40">
              Mensaje
            </span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={3}
              maxLength={400}
              placeholder="Cuéntanos qué servicio te interesa o qué necesitas resolver."
              className="w-full border border-line bg-void px-3 py-2 text-sm outline-none focus:border-acid/60"
            />
          </label>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source: `contact_${topic}` })}
            className="chamfer-sm flex h-11 w-full items-center justify-center gap-2 bg-acid font-mono text-[0.6rem] uppercase tracking-[0.14em] text-void transition hover:bg-[#c8ff2e]"
          >
            <Icon name="whatsapp" size={15} />
            Abrir WhatsApp
          </a>
        </div>
      </div>

      <form onSubmit={lookup} className="border border-line p-5">
        <h2 className="font-display text-xl uppercase text-bone">Seguimiento de pedido</h2>
        <p className="mt-1 text-[0.75rem] text-bone/40">
          Ingresa tu folio (ej. NVX-ABC123) para ver el estado actual.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="NVX-XXXXXX"
            className="chamfer-sm h-10 flex-1 border border-line bg-void px-3 font-mono text-sm uppercase outline-none focus:border-acid/60"
          />
          <button className="chamfer-sm h-10 border border-line px-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-acid/50 hover:text-acid">
            Ver
          </button>
        </div>
      </form>
    </div>
  );
}
