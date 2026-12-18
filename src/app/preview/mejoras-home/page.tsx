import Link from "next/link";
import { ShinobiFoxIcon } from "@/components/brand/ShinobiFox";

export const metadata = {
  title: "8 mejoras para la home — NØVIX",
};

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

function DemoCard({
  n,
  title,
  impact,
  effort,
  note,
  children,
}: {
  n: string;
  title: string;
  impact: string;
  effort: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col border border-line bg-surface">
      <div className="flex items-start justify-between gap-4 border-b border-line p-5">
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.18em] text-electric">Mejora {n}</p>
          <h2 className="mt-2 font-display text-[1.7rem] uppercase leading-none">{title}</h2>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <Tag active>{impact}</Tag>
          <Tag>{effort}</Tag>
        </div>
      </div>
      <div className="flex-1 p-5">{children}</div>
      <p className="border-t border-line px-5 py-3 text-[0.68rem] leading-relaxed text-muted">{note}</p>
    </section>
  );
}

function ProductArt({ color, label }: { color: string; label: string }) {
  return (
    <div
      className="flex aspect-[4/3] items-center justify-center text-2xl font-black tracking-tight text-white"
      style={{ background: color }}
    >
      {label}
    </div>
  );
}

export default function HomeImprovementsPage() {
  return (
    <main className="min-h-screen bg-void text-bone">
      <div className="border-b border-line bg-surface">
        <div className="container-nx flex h-11 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-muted transition hover:text-electric"
          >
            ← Volver a la tienda
          </Link>
          <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-muted">
            NØVIX / Home lab · Mejoras 01–08
          </span>
        </div>
      </div>

      <header className="container-nx py-14 lg:py-20">
        <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-electric">
          Preview de propuestas
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.82]">
          8 mejoras para la home.
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
          Esto es una maqueta visual. Ninguna de estas mejoras está aplicada a la tienda real todavía.
          Cada tarjeta muestra el cambio propuesto para que puedas elegir uno.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Tag active>No toca checkout</Tag>
          <Tag>Jerarquía</Tag>
          <Tag>Conversión</Tag>
          <Tag>Marca</Tag>
        </div>
      </header>

      <div className="container-nx grid gap-6 pb-24 lg:grid-cols-2">
        <DemoCard
          n="01"
          title="Hero con producto real"
          impact="Impacto alto"
          effort="Esfuerzo medio"
          note="El orbe queda de fondo; el producto y el precio pasan a ser el centro de la primera pantalla."
        >
          <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-center">
              <p className="font-mono text-[0.42rem] uppercase tracking-[0.16em] text-electric">
                En vivo · atención humana
              </p>
              <p className="mt-3 font-display text-[2.4rem] uppercase leading-[0.84]">
                Tu entretenimiento,
                <br />
                <span className="text-electric">versión 2.0.</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-electric px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white">
                  Ver planes y precios →
                </span>
                <span className="border border-line px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-muted">
                  Cómo funciona
                </span>
              </div>
            </div>
            <div className="border border-line bg-void p-3">
              <ProductArt color="#E50914" label="N" />
              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <p className="font-display text-xl uppercase leading-none">Netflix</p>
                  <p className="mt-1 font-mono text-[0.4rem] uppercase tracking-[0.1em] text-muted">
                    1 mes · activación hoy
                  </p>
                </div>
                <p className="font-display text-xl leading-none">$219</p>
              </div>
              <div className="mt-3 bg-electric px-3 py-2 text-center font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white">
                Ver ficha
              </div>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="02"
          title="Precio y entrega legibles"
          impact="Impacto alto"
          effort="Esfuerzo bajo"
          note="Hoy el precio vive en 0.4rem. En la propuesta sube a 1.4rem y se acompaña de duración y entrega."
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-line p-3">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Antes</p>
              <ProductArt color="#E50914" label="N" />
              <div className="mt-2 flex items-end justify-between gap-2">
                <span className="font-display text-sm uppercase leading-none">Netflix</span>
                <span className="font-mono text-[0.34rem] text-muted">$219</span>
              </div>
            </div>
            <div className="border border-electric/60 p-3">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">Después</p>
              <ProductArt color="#E50914" label="N" />
              <div className="mt-2 flex items-end justify-between gap-2">
                <div>
                  <span className="font-display text-lg uppercase leading-none">Netflix</span>
                  <div className="mt-1 flex gap-1">
                    <Tag>1 mes</Tag>
                    <Tag>Hoy</Tag>
                  </div>
                </div>
                <span className="font-display text-2xl leading-none">$219</span>
              </div>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="03"
          title="“Ahora en foco” útil"
          impact="Impacto medio"
          effort="Esfuerzo medio"
          note="El espacio más caro de la home deja de ser una etiqueta muerta y pasa a responder dudas antes del clic."
        >
          <div className="grid gap-3 sm:grid-cols-[0.8fr_1fr]">
            <div className="relative">
              <ProductArt color="#E50914" label="N" />
              <span className="absolute left-2 top-2 bg-acid px-2 py-1 font-mono text-[0.36rem] uppercase tracking-[0.1em] text-bone">
                En foco
              </span>
            </div>
            <div className="border border-line p-4">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Ahora en foco</p>
              <p className="mt-1 font-display text-3xl uppercase leading-none">Netflix</p>
              <ul className="mt-3 space-y-2 text-[0.68rem] leading-relaxed text-muted">
                <li>✓ 1 mes de acceso</li>
                <li>✓ Activación el mismo día</li>
                <li>✓ Pago por Nequi o Bancolombia</li>
              </ul>
              <p className="mt-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-electric">
                Ver ficha →
              </p>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="04"
          title="Marquesina → filtros"
          impact="Impacto medio"
          effort="Esfuerzo bajo"
          note="La cinta repite los mismos nombres cuatro veces. Los chips convierten ese ruido en navegación."
        >
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Antes: cinta repetida</p>
              <div className="mt-2 overflow-hidden border border-line bg-void px-2 py-2 font-display text-[0.8rem] uppercase tracking-[0.04em] text-bone/70">
                NETFLIX // PRIME VIDEO // DISNEY+ // HBO MAX // PARAMOUNT+ // VIX //
              </div>
            </div>
            <div>
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">
                Después: filtros de categoría
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Tag active>Streaming</Tag>
                <Tag>Música</Tag>
                <Tag>Anime</Tag>
                <Tag>Combos</Tag>
                <Tag>Ver todo →</Tag>
              </div>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="05"
          title="Móvil: planes primero"
          impact="Impacto alto"
          effort="Esfuerzo medio"
          note="En móvil, el orbe y la marca empujan los precios demasiado abajo. La propuesta pone un carrusel de planes antes."
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[1.4rem] border border-line p-3">
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-muted">Antes</p>
              <div className="mt-3 space-y-2">
                <div className="h-8 bg-electric/15" />
                <div className="h-16 bg-bone/10" />
                <div className="h-8 bg-bone/10" />
                <div className="h-28 rounded-full bg-bone/10" />
              </div>
              <p className="mt-3 text-center font-mono text-[0.34rem] uppercase tracking-[0.1em] text-muted">
                Scroll para ver precios
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-electric/60 p-3">
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.14em] text-electric">Después</p>
              <div className="mt-3 space-y-2">
                <div className="h-8 bg-electric/20" />
                <div className="flex gap-2 overflow-hidden">
                  <div className="h-24 w-20 shrink-0 border border-line">
                    <ProductArt color="#E50914" label="N" />
                  </div>
                  <div className="h-24 w-20 shrink-0 border border-line">
                    <ProductArt color="#00A8E1" label="P" />
                  </div>
                </div>
                <div className="h-8 bg-bone/10" />
              </div>
              <p className="mt-3 text-center font-mono text-[0.34rem] uppercase tracking-[0.1em] text-electric">
                Precios visibles al inicio
              </p>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="06"
          title="Sello Shinobi Fox"
          impact="Impacto medio"
          effort="Esfuerzo bajo"
          note="El logo nuevo ya está en header y footer; la propuesta lo repite como sello en tarjetas, foco y CTA final."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-line p-3">
              <div className="relative">
                <ProductArt color="#E50914" label="N" />
                <span className="absolute bottom-2 right-2 h-9 w-9 drop-shadow-lg">
                  <ShinobiFoxIcon className="h-full w-full" />
                </span>
              </div>
              <div className="mt-2 flex items-end justify-between">
                <span className="font-display text-lg uppercase leading-none">Netflix</span>
                <span className="font-display text-xl leading-none">$219</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center border border-line p-4 text-center">
              <ShinobiFoxIcon className="h-16 w-16" />
              <p className="mt-3 font-display text-2xl uppercase leading-none">NØVIX</p>
              <p className="mt-2 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">
                Marca recurrente
              </p>
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="07"
          title="Confianza y medios de pago"
          impact="Impacto medio"
          effort="Esfuerzo bajo"
          note="Nequi, Bancolombia y Daviplata dejan de estar escondidos en el footer y aparecen junto al CTA."
        >
          <div className="border border-line p-4">
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Pago claro</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Tag>Nequi</Tag>
              <Tag>Bancolombia</Tag>
              <Tag>Daviplata</Tag>
            </div>
            <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
              Una persona valida el comprobante antes de activar. Respondemos en horario hábil.
            </p>
            <div className="mt-3 inline-flex bg-electric px-3 py-2 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-white">
              Hablar por WhatsApp →
            </div>
          </div>
        </DemoCard>

        <DemoCard
          n="08"
          title="CTA y copy claros"
          impact="Impacto medio"
          effort="Esfuerzo bajo"
          note="“Elegir mi señal” es una metáfora; “Ver planes y precios” dice exactamente qué pasa al hacer clic."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border border-line p-4">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-muted">Antes</p>
              <p className="mt-3 font-display text-2xl uppercase leading-none">Elegir mi señal →</p>
              <p className="mt-2 text-[0.68rem] leading-relaxed text-muted">
                Suena a marca, pero no dice qué encuentra el usuario.
              </p>
            </div>
            <div className="border border-electric/60 p-4">
              <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-electric">Después</p>
              <p className="mt-3 font-display text-2xl uppercase leading-none">Ver planes y precios →</p>
              <p className="mt-2 text-[0.68rem] leading-relaxed text-muted">
                Claro, directo y fácil de escanear.
              </p>
            </div>
          </div>
        </DemoCard>
      </div>

      <section className="border-t border-line bg-surface">
        <div className="container-nx py-12 text-center">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-electric">Elige una</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-none">
            Dime el número y la aplico.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.8rem] leading-relaxed text-muted">
            Puedes elegir una o combinar varias. La tienda real sigue igual hasta que me digas cuál va.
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
