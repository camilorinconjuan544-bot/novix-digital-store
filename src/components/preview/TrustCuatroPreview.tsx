import { Icon, type IconName } from "@/components/ui/Icon";

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Pago validado por una persona", text: "Revisamos el comprobante antes de activar." },
  { icon: "eye", title: "Tu pedido tiene folio", text: "Consultas el estado real cuando quieras." },
  { icon: "lock", title: "Nunca pedimos contraseñas", text: "La activación se hace contigo." },
  { icon: "whatsapp", title: "Soporte por WhatsApp", text: "Respondemos en horario hábil." },
];

function CintaNegra() {
  return (
    <div className="bg-bone text-void">
      <div className="mx-auto grid max-w-[1280px] sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((item, index) => (
          <div
            key={item.title}
            className={`group flex gap-3 px-4 py-5 transition-colors hover:bg-void/5 ${
              index > 0 ? "border-t border-void/10 sm:border-l sm:border-t-0" : ""
            }`}
          >
            <div className="flex shrink-0 flex-col items-center gap-2">
              <span className="font-mono text-[0.44rem] tracking-[0.16em] text-acid">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex h-8 w-8 items-center justify-center border border-void/15 text-acid transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon name={item.icon} size={15} />
              </span>
            </div>
            <div>
              <p className="font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-void">{item.title}</p>
              <p className="mt-1 text-[0.66rem] leading-relaxed text-void/55">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Sellos() {
  return (
    <div className="bg-[#F4F1EA] px-4 py-5">
      <div className="mx-auto grid max-w-[1280px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((item, index) => (
          <div
            key={item.title}
            className="group relative border border-bone/20 bg-[#F4F1EA] p-4 outline outline-1 outline-offset-[-6px] outline-bone/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_-20px_rgba(10,10,10,0.5)]"
          >
            <span className="absolute right-3 top-3 font-mono text-[0.42rem] tracking-[0.14em] text-bone/25">
              NØVIX / {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex h-9 w-9 items-center justify-center border border-bone/20 bg-bone text-void">
              <Icon name={item.icon} size={15} />
            </span>
            <p className="mt-4 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-bone">{item.title}</p>
            <p className="mt-1 text-[0.66rem] leading-relaxed text-bone/55">{item.text}</p>
            <span className="absolute inset-x-0 bottom-0 h-0.5 w-8 bg-acid transition-all duration-300 group-hover:w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Proceso() {
  return (
    <div className="bg-surface px-4 py-6">
      <div className="relative mx-auto max-w-[1280px]">
        <span className="absolute left-4 right-4 top-4 hidden h-px bg-line lg:block" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((item, index) => (
            <div key={item.title} className="group relative flex gap-3 lg:block">
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-surface-2 font-mono text-[0.48rem] tracking-[0.1em] text-electric">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-4">
                <div className="flex items-center gap-2 text-electric">
                  <Icon name={item.icon} size={15} />
                  <span className="h-px w-5 bg-electric/35" />
                </div>
                <p className="mt-2 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-bone/80 transition-colors group-hover:text-bone">
                  {item.title}
                </p>
                <p className="mt-1 text-[0.66rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tira() {
  return (
    <div className="border-y border-line bg-surface-2">
      <div className="no-scrollbar mx-auto flex max-w-[1280px] items-center gap-4 overflow-x-auto px-4 py-3">
        <span className="flex shrink-0 items-center gap-2 border-r border-line pr-4 font-mono text-[0.44rem] uppercase tracking-[0.16em] text-bone/45">
          <span className="pulse-dot h-1.5 w-1.5 bg-acid" />
          Confianza
        </span>
        {TRUST.map((item, index) => (
          <div key={item.title} className="flex shrink-0 items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-acid/10 text-acid">
              <Icon name={item.icon} size={12} />
            </span>
            <div>
              <p className="font-mono text-[0.44rem] uppercase leading-tight tracking-[0.08em] text-bone/75">{item.title}</p>
              <p className="text-[0.58rem] leading-tight text-bone/40">{item.text}</p>
            </div>
            {index < TRUST.length - 1 && <span className="ml-2 h-4 w-px shrink-0 bg-line" />}
          </div>
        ))}
        <span className="ml-auto shrink-0 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-electric">
          Cómo funciona →
        </span>
      </div>
    </div>
  );
}

const VARIANTS = [
  {
    id: "cinta",
    number: "01",
    name: "Cinta negra",
    note: "Máximo contraste y numeración 01–04. La franja se siente como una garantía impresa, no como un detalle decorativo.",
    Strip: CintaNegra,
  },
  {
    id: "sellos",
    number: "02",
    name: "Sellos",
    note: "Tarjetas crema con borde interior y sello NØVIX. Más editorial, más cercano a una casa de confianza.",
    Strip: Sellos,
  },
  {
    id: "proceso",
    number: "03",
    name: "Proceso",
    note: "Línea de tiempo con pasos 01–04. Explica el recorrido de compra y hace visible que hay un proceso detrás.",
    Strip: Proceso,
  },
  {
    id: "tira",
    number: "04",
    name: "Tira",
    note: "Una sola línea baja y compacta. Ocupa menos altura, se escanea rápido y deja respirar al catálogo.",
    Strip: Tira,
  },
];

export function TrustCuatroPreview() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.22em] text-[#F472B6]">NØVIX · Confianza</p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.8rem)] uppercase leading-[0.82] tracking-[-0.02em]">
              Cuatro
              <br />
              <span className="italic text-[#F472B6]">sellos.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45">
            Cuatro formas de mejorar la franja que va entre el hero y el catálogo. Mismo contenido, distinta
            jerarquía para que la confianza se lea antes de comprar.
          </p>
        </div>

        <div className="mt-8 grid gap-8">
          {VARIANTS.map((variant) => (
            <section key={variant.id} id={variant.id} className="scroll-mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#F472B6]">{variant.number}</span>
                  <h2 className="font-display text-xl uppercase leading-none">{variant.name}</h2>
                </div>
                <p className="max-w-xl text-[0.72rem] leading-relaxed text-white/40">{variant.note}</p>
              </div>

              <div className="border border-white/15 bg-surface p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-4">
                <div className="border border-line">
                  <div className="flex items-center justify-between border-b border-line bg-void px-4 py-2.5">
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-bone/45">
                      Hero / fin
                    </span>
                    <span className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-bone/25">
                      La señal sin ruido
                    </span>
                  </div>
                  <variant.Strip />
                  <div className="border-t border-line bg-surface px-4 py-3 text-bone">
                    <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-electric">Catálogo / planes</p>
                    <p className="mt-1 font-display text-xl uppercase leading-none">Elige tu señal.</p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            Dime 01, 02, 03 o 04 y la aplico al home.
          </p>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/25">
            La franja actual queda intacta hasta elegir.
          </p>
        </div>
      </div>
    </main>
  );
}
