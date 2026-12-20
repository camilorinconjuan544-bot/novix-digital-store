import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { ShinobiFoxMark } from "@/components/brand/ShinobiFox";
import { formatMoney } from "@/lib/money";
import type { ProductView } from "@/lib/types";

const CHROME =
  "linear-gradient(135deg, #f8fafc 0%, #64748b 20%, #e2e8f0 44%, #475569 68%, #f8fafc 100%)";

function ScreenArt({ product, zoom = false }: { product: ProductView; zoom?: boolean }) {
  return (
    <div
      className={`absolute inset-0 transition-transform duration-700 ${
        zoom ? "group-hover:scale-[1.035]" : ""
      }`}
    >
      <BrandArt
        slug={product.slug}
        name={product.name}
        accent={product.accent}
        categorySlug={product.category.slug}
        style="neon"
      />
    </div>
  );
}

function ScreenOverlays() {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(124,58,237,0.24),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_4px)]" />
    </>
  );
}

function OptionHeader({
  n,
  title,
  description,
  tags,
}: {
  n: string;
  title: string;
  description: string;
  tags: string[];
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-[#F472B6]">
          Opción {n}
        </p>
        <h2 className="mt-2 font-display text-3xl uppercase leading-none sm:text-4xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-[0.78rem] leading-relaxed text-white/50">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-white/40"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function CineTotal({ product }: { product: ProductView }) {
  return (
    <div className="group relative">
      <div className="relative overflow-hidden border border-white/15 bg-black shadow-[0_60px_160px_rgba(0,0,0,0.65)]">
        <div className="relative aspect-[16/9] min-h-[320px]">
          <ScreenArt product={product} zoom />
          <ScreenOverlays />
          <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/65 backdrop-blur-sm">
                NØVIX Original · Señal 01
              </span>
              <ShinobiFoxMark uid="tv-cine" className="h-9 w-9 opacity-80 sm:h-11 sm:w-11" />
            </div>
            <div className="max-w-2xl">
              <p className="font-mono text-[0.36rem] uppercase tracking-[0.18em] text-[#F472B6]">
                {product.category.name} · {product.duration}
              </p>
              <h3 className="mt-2 break-words font-display text-[clamp(2.4rem,7vw,6.2rem)] uppercase leading-[0.8] tracking-[-0.02em] drop-shadow-[0_10px_35px_rgba(0,0,0,0.55)]">
                {product.name}
              </h3>
              <p className="mt-3 max-w-lg text-[0.72rem] leading-relaxed text-white/60 sm:text-[0.82rem]">
                {product.tagline}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href={`/producto/${product.slug}`}
                  className="border border-white/25 bg-white px-4 py-2.5 font-mono text-[0.42rem] uppercase tracking-[0.16em] text-black transition hover:bg-[#F472B6]"
                >
                  Ver ficha →
                </Link>
                <span className="font-display text-2xl leading-none">{formatMoney(product.price)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/30">
        Pantalla completa · sin marco ni controles visibles
      </p>
    </div>
  );
}

function MarcoCromo({ product }: { product: ProductView }) {
  return (
    <div className="group relative mx-auto max-w-5xl">
      <div className="relative p-[3px]" style={{ background: CHROME }}>
        <div className="border border-black/60 bg-[#08080c] p-2 sm:p-3">
          <div className="relative aspect-[16/10] min-h-[320px] overflow-hidden border border-white/20">
            <ScreenArt product={product} zoom />
            <ScreenOverlays />
            <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="border border-white/20 bg-black/30 px-2.5 py-1 font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/65 backdrop-blur-sm">
                  {product.category.name} · {product.duration}
                </span>
                <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/40">
                  Chrome Series
                </span>
              </div>
              <div>
                <h3 className="max-w-2xl break-words font-display text-[clamp(2rem,6vw,5.2rem)] uppercase leading-[0.82]">
                  {product.name}
                </h3>
                <p className="mt-2 max-w-md text-[0.7rem] leading-relaxed text-white/55">{product.tagline}</p>
              </div>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-[#0a0a0f] px-3 py-2">
            <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/35">
              NØVIX TV · Marco cromo
            </span>
            <span className="font-display text-lg leading-none">{formatMoney(product.price)}</span>
            <Link
              href={`/producto/${product.slug}`}
              className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-[#F472B6] transition hover:text-white"
            >
              Ver ficha →
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 border border-white/20 bg-[#0a0a0f] px-4 py-1 font-mono text-[0.36rem] uppercase tracking-[0.2em] text-white/60">
        NØVIX TV
      </div>
      {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} h-1.5 w-1.5 rounded-full bg-black/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]`}
        />
      ))}
    </div>
  );
}

function NovaConduce({ product }: { product: ProductView }) {
  return (
    <div className="relative overflow-hidden border border-white/10 bg-[#08080c] p-4 sm:p-6">
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#F472B6]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-[#06B6D4]/10 blur-[100px]" />
      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
        <div>
          <div className="relative aspect-[16/10] min-h-[300px] overflow-hidden border border-white/15">
            <ScreenArt product={product} />
            <ScreenOverlays />
            <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="border border-[#FF2E8B]/40 bg-[#140A14]/80 px-2.5 py-1 font-mono text-[0.34rem] uppercase tracking-[0.16em] text-[#FF9BC8] backdrop-blur-sm">
                  NØVA Pick
                </span>
                <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/35">
                  {product.category.name}
                </span>
              </div>
              <div>
                <h3 className="max-w-2xl break-words font-display text-[clamp(2rem,6vw,5rem)] uppercase leading-[0.82]">
                  {product.name}
                </h3>
                <p className="mt-2 max-w-md text-[0.7rem] leading-relaxed text-white/55">{product.tagline}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-2xl leading-none">{formatMoney(product.price)}</span>
              <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/35">
                {product.duration}
              </span>
            </div>
            <Link
              href={`/producto/${product.slug}`}
              className="border border-[#FF2E8B]/50 px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-[#FF9BC8] transition hover:bg-[#FF2E8B] hover:text-black"
            >
              Ver ficha →
            </Link>
          </div>
        </div>

        <div className="relative flex flex-col items-center lg:items-end">
          <div className="relative mb-1 max-w-[230px] border border-[#FF2E8B]/40 bg-[#140A14] px-3 py-2.5 text-[0.58rem] leading-snug text-white/70">
            “Hoy te recomiendo {product.name}. Yo lo pondría en la pantalla grande.”
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-8 h-3 w-3 rotate-45 border-b border-r border-[#FF2E8B]/40 bg-[#140A14]"
            />
          </div>
          <MascotSignal
            className="h-[300px] w-auto drop-shadow-[0_28px_50px_rgba(0,0,0,0.55)] sm:h-[360px] lg:h-[390px]"
            label="NØVA, mascota de NØVIX"
          />
          <p className="mt-1 font-mono text-[0.34rem] uppercase tracking-[0.18em] text-white/30">
            NØVA · tu guía de señal
          </p>
        </div>
      </div>
    </div>
  );
}

function EditorialSplit({ product }: { product: ProductView }) {
  return (
    <div className="grid overflow-hidden border border-white/15 bg-[#08080c] lg:grid-cols-[0.82fr_1.18fr]">
      <div className="flex flex-col justify-between gap-10 p-5 sm:p-7 lg:p-9">
        <div>
          <p className="font-mono text-[0.36rem] uppercase tracking-[0.18em] text-[#F472B6]">
            NØVIX TV · Editorial
          </p>
          <h3 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] uppercase leading-[0.84]">
            La señal,
            <br />
            <span className="italic text-[#F472B6]">sin ruido.</span>
          </h3>
          <p className="mt-4 max-w-md text-[0.78rem] leading-relaxed text-white/50">
            {product.tagline} Una pantalla limpia, precio claro y la marca en primer plano.
          </p>
          <div className="mt-6 flex flex-wrap items-baseline gap-4">
            <span className="font-display text-3xl leading-none">{formatMoney(product.price)}</span>
            <span className="font-mono text-[0.36rem] uppercase tracking-[0.14em] text-white/35">
              {product.duration}
            </span>
          </div>
        </div>
        <div>
          <Link
            href={`/producto/${product.slug}`}
            className="inline-flex border border-white/20 px-4 py-2.5 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/75 transition hover:border-[#F472B6] hover:text-[#F472B6]"
          >
            Ver ficha →
          </Link>
          <p className="mt-4 font-mono text-[0.32rem] uppercase tracking-[0.14em] text-white/25">
            Pago validado · Activación humana
          </p>
        </div>
      </div>
      <div className="group relative min-h-[300px] overflow-hidden border-t border-white/10 lg:min-h-[480px] lg:border-l lg:border-t-0">
        <ScreenArt product={product} zoom />
        <ScreenOverlays />
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-[0.34rem] uppercase tracking-[0.16em] text-white/50">
              {product.category.name} · {product.duration}
            </span>
            <ShinobiFoxMark uid="tv-editorial" className="h-8 w-8 opacity-75" />
          </div>
          <div>
            <p className="font-mono text-[0.34rem] uppercase tracking-[0.18em] text-white/50">Ahora en pantalla</p>
            <p className="mt-1 font-display text-2xl uppercase leading-none">{product.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TvFormasPreview({ products }: { products: ProductView[] }) {
  const a = products[0];
  const b = products[1] ?? a;
  const c = products[2] ?? a;
  const d = products[3] ?? a;

  return (
    <div className="min-h-screen bg-[#050507] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050507]/92 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="font-mono text-[0.38rem] uppercase tracking-[0.16em] text-white/50 transition hover:text-[#F472B6]"
          >
            ← Volver a la tienda
          </Link>
          <span className="font-mono text-[0.36rem] uppercase tracking-[0.2em] text-white/35">
            NØVIX TV · 4 formas
          </span>
          <span className="hidden font-mono text-[0.34rem] uppercase tracking-[0.14em] text-white/25 sm:block">
            Elegida: 04 Editorial
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <div className="max-w-3xl">
          <p className="font-mono text-[0.44rem] uppercase tracking-[0.2em] text-[#F472B6]">
            Laboratorio de pantalla
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,8vw,6rem)] uppercase leading-[0.82] tracking-[-0.02em]">
            Cuatro formas
            <br />
            <span className="italic text-[#F472B6]">de ver la señal.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-white/50">
            La misma NØVIX TV, cuatro personalidades. Ninguna muestra control remoto, canalera ni
            ticker. Dime cuál quieres y la paso a la home.
          </p>
          <nav className="mt-6 flex flex-wrap gap-2">
            {[
              ["01", "Cine total", "opcion-1"],
              ["02", "Marco cromo", "opcion-2"],
              ["03", "NØVA conduce", "opcion-3"],
              ["04", "Editorial", "opcion-4"],
            ].map(([n, label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="border border-white/10 px-2.5 py-1.5 font-mono text-[0.34rem] uppercase tracking-[0.12em] text-white/40 transition hover:border-[#F472B6] hover:text-[#F472B6]"
              >
                {n} · {label}
              </a>
            ))}
          </nav>
        </div>

        <section id="opcion-1" className="scroll-mt-24 border-t border-white/10 py-12 sm:py-16">
          <OptionHeader
            n="01"
            title="Cine total"
            description="La señal ocupa todo el ancho, sin bisel ni barra. El precio y la ficha viven dentro de la pantalla, como un estreno."
            tags={["Inmersiva", "Móvil", "Mínima"]}
          />
          <CineTotal product={a} />
        </section>

        <section id="opcion-2" className="scroll-mt-24 border-t border-white/10 py-12 sm:py-16">
          <OptionHeader
            n="02"
            title="Marco cromo"
            description="Un televisor físico: bisel metálico, placa NØVIX y pie con precio. Mantiene el espíritu Y2K de la marca sin volver al control remoto."
            tags={["Y2K", "Objeto", "Premium"]}
          />
          <MarcoCromo product={b} />
        </section>

        <section id="opcion-3" className="scroll-mt-24 border-t border-white/10 py-12 sm:py-16">
          <OptionHeader
            n="03"
            title="NØVA conduce"
            description="La mascota recomienda la señal y le pone voz al catálogo. Más cercana, más humana, con la pantalla como escenario."
            tags={["Mascota", "Cercana", "CTA"]}
          />
          <NovaConduce product={c} />
        </section>

        <section id="opcion-4" className="scroll-mt-24 border-t border-white/10 py-12 sm:py-16">
          <OptionHeader
            n="04"
            title="Editorial"
            description="Mitad texto, mitad pantalla. La marca y el precio se leen como una portada de revista; la señal queda como imagen principal."
            tags={["Editorial", "Tipográfica", "Desktop"]}
          />
          <EditorialSplit product={d} />
        </section>

        <footer className="border-t border-white/10 pt-8">
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.16em] text-white/35">
            La 04 · Editorial ya está aplicada a la home.
          </p>
        </footer>
      </main>
    </div>
  );
}
