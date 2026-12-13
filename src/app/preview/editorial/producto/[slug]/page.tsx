import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialShell } from "@/components/editorial/EditorialShell";
import { Cover } from "@/components/editorial/Cover";
import { Icon } from "@/components/ui/Icon";
import { MOCK_PRODUCTS } from "@/components/preview-a/data";
import { formatMoney } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return MOCK_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((item) => item.slug === slug);
  return {
    title: product ? `${product.name} — NØVIX` : "Ficha — NØVIX",
    robots: { index: false, follow: false },
  };
}

export default async function EditorialProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((item) => item.slug === slug);
  if (!product) notFound();

  const details = [
    { label: "Categoría", value: product.category },
    { label: "Duración", value: product.duration },
    { label: "Activación", value: product.modality },
    { label: "Entrega", value: "Por WhatsApp, tras validar el pago" },
    { label: "Precio", value: `${formatMoney(product.price)} COP` },
  ];

  const includes = [
    "Activación en tu cuenta",
    `${product.duration} de servicio`,
    "Acompañamiento por WhatsApp",
  ];

  const activation = [
    "Confirmas el plan y el monto",
    "Validamos el pago y la disponibilidad",
    "Recibes los pasos para activar",
  ];

  return (
    <EditorialShell>
      <main className="mx-auto max-w-[1200px] px-5 py-10 lg:py-14">
        <div className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-[#8A8175]">
          <Link href="/preview/editorial/home" className="hover:text-[#171412]">Inicio</Link>
          <span>/</span>
          <Link href="/preview/editorial/catalogo" className="hover:text-[#171412]">Planes</Link>
          <span>/</span>
          <span className="text-[#171412]">{product.name}</span>
        </div>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Cover product={product} ratio="aspect-[4/3]" />
            <p className="mt-2 text-[0.72rem] text-[#8A8175]">
              Portada de referencia · {product.category}
            </p>

            <dl className="mt-8 divide-y divide-[#D9D0C1] border-y border-[#D9D0C1] text-[0.82rem]">
              {details.map((item) => (
                <div key={item.label} className="flex justify-between gap-6 py-2.5">
                  <dt className="text-[#8A8175]">{item.label}</dt>
                  <dd className="text-right text-[#171412]">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border border-[#171412]/15 bg-[#FBF8F1] p-4">
              <p className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Medios de pago</p>
              <p className="mt-2 text-[0.85rem] text-[#171412]">Bancolombia · Nequi · Daviplata · WhatsApp</p>
              <p className="mt-1 text-[0.75rem] leading-relaxed text-[#8A8175]">
                No pedimos contraseñas ni datos de tu cuenta.
              </p>
            </div>
          </div>

          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#8A8175]">
              {product.category} · {product.duration}
            </p>
            <h1 className="ed-serif mt-3 text-[clamp(3rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#171412]">
              {product.name}
            </h1>
            <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-[#6F675C]">{product.tagline}</p>

            <p className="ed-serif mt-8 text-[2.8rem] font-semibold tracking-[-0.03em] text-[#171412]">
              {formatMoney(product.price)}
            </p>
            <p className="mt-1 text-[0.75rem] text-[#8A8175]">
              COP · precio estimado. Confirmamos el monto antes de pagar.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contacto"
                className="inline-flex h-12 items-center gap-2 bg-[#1D3FE8] px-6 text-[0.86rem] font-semibold text-white transition hover:bg-[#1532C8]"
              >
                Consultar disponibilidad
              </Link>
              <a
                href={whatsappLink("product", {
                  product: {
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    modality: product.modality,
                    duration: product.duration,
                  },
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 border border-[#171412]/20 px-6 text-[0.86rem] font-semibold text-[#171412] transition hover:border-[#171412]/50"
              >
                <Icon name="whatsapp" size={16} /> Hablar por WhatsApp
              </a>
            </div>

            <blockquote className="ed-serif mt-8 border-l-2 border-[#1D3FE8] pl-4 text-[1.1rem] italic leading-snug text-[#171412]">
              “La activación se hace contigo, sobre tu cuenta.”
            </blockquote>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Qué incluye</h2>
                <ul className="mt-3 space-y-2 text-[0.85rem] text-[#6F675C]">
                  {includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Icon name="check" size={14} className="mt-0.5 shrink-0 text-[#1D3FE8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-[0.62rem] uppercase tracking-[0.16em] text-[#8A8175]">Cómo se activa</h2>
                <ol className="mt-3 space-y-2 text-[0.85rem] text-[#6F675C]">
                  {activation.map((item, index) => (
                    <li key={item} className="flex gap-2">
                      <span className="ed-serif shrink-0 text-[#1D3FE8]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <p className="mt-8 border-t border-[#D9D0C1] pt-4 text-[0.72rem] leading-relaxed text-[#8A8175]">
              NØVIX no está afiliado a {product.name}. No pedimos contraseñas ni ofrecemos cuentas
              compartidas no autorizadas. La disponibilidad se confirma antes de cualquier pago.
            </p>
          </div>
        </div>
      </main>
    </EditorialShell>
  );
}
