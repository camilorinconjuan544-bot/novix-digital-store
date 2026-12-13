import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { MascotNova } from "@/components/brand/MascotNova";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";
import type { MockProduct } from "./data";

export function ProductMock({ product }: { product: MockProduct }) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6F6B78]">
        <Link href="/preview/direccion-a/home" className="transition hover:text-[#B7FF00]">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/preview/direccion-a/catalogo" className="transition hover:text-[#B7FF00]">
          Planes
        </Link>
        <span>/</span>
        <span className="text-[#A8A4B0]">{product.name}</span>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <div className="aspect-[4/3] overflow-hidden border border-[#26262C] bg-[#0C0C0F]">
            <BrandArt
              slug={product.slug}
              name={product.name}
              accent={product.accent}
              categorySlug={product.categorySlug}
              style="caratula"
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="border border-[#26262C] bg-[#101013] p-4">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#7C7887]">
                Pago
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-[#C9C5D0]">
                Bancolombia · Nequi · Daviplata · WhatsApp
              </p>
            </div>
            <div className="border border-[#26262C] bg-[#101013] p-4">
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#7C7887]">
                Seguimiento
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-[#C9C5D0]">
                Folio consultable en /pedido
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-end gap-3 border border-[#26262C] bg-[#101013] p-4">
            <MascotNova
              pose="support"
              bare
              label="NØVA, guía de NØVIX"
              className="h-24 w-auto shrink-0"
            />
            <div>
              <p className="text-[0.85rem] font-semibold text-[#F2EFE8]">¿Dudas antes de pagar?</p>
              <p className="mt-1 text-[0.78rem] leading-relaxed text-[#9B97A3]">
                Escríbenos por WhatsApp. Te confirmamos disponibilidad y monto.
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#7C7887]">
            {product.category} · {product.duration}
          </p>
          <h1 className="mt-3 text-[2.8rem] font-extrabold leading-none tracking-[-0.03em] text-[#F2EFE8]">
            {product.name}
          </h1>
          <p className="mt-3 text-[1rem] leading-relaxed text-[#A8A4B0]">{product.tagline}</p>
          <div className="mt-6 border-y border-[#26262C] py-5">
            <p className="text-[2.2rem] font-extrabold tracking-[-0.02em] text-[#F2EFE8]">
              {formatMoney(product.price)}
            </p>
            <p className="mt-1 text-[0.75rem] text-[#7C7887]">
              COP · precio estimado. Confirmamos el monto antes de pagar.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-[#B7FF00] px-5 text-[0.9rem] font-bold text-[#08080B]"
            >
              Consultar disponibilidad
            </Link>
            <Link
              href="/contacto"
              className="inline-flex h-12 items-center justify-center gap-2 border border-[#26262C] px-5 text-[0.9rem] font-semibold text-[#F2EFE8]"
            >
              <Icon name="whatsapp" size={16} /> WhatsApp
            </Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div>
              <h2 className="text-[0.95rem] font-bold text-[#F2EFE8]">Qué incluye</h2>
              <ul className="mt-3 space-y-2 text-[0.82rem] text-[#A8A4B0]">
                {[
                  "Activación en tu cuenta",
                  `${product.duration} de servicio`,
                  "Acompañamiento por WhatsApp",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" size={14} className="mt-0.5 shrink-0 text-[#B7FF00]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[0.95rem] font-bold text-[#F2EFE8]">Cómo se activa</h2>
              <ol className="mt-3 space-y-2 text-[0.82rem] text-[#A8A4B0]">
                {["Confirmas el plan", "Validamos el pago", "Recibes los pasos"].map((item, index) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-mono text-[0.65rem] text-[#B7FF00]">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-7 border border-[#26262C] bg-[#0C0C0F] p-4 text-[0.72rem] leading-relaxed text-[#7C7887]">
            NØVIX no está afiliado a {product.name}. No pedimos contraseñas ni ofrecemos cuentas
            compartidas no autorizadas. La disponibilidad se confirma antes de cualquier pago.
          </div>
        </div>
      </div>
    </main>
  );
}
