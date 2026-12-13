import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";
import type { MockProduct } from "@/components/preview-a/data";
import { Cover } from "./Cover";

export function PlanRow({ product }: { product: MockProduct }) {
  return (
    <Link
      href={`/preview/editorial/producto/${product.slug}`}
      className="group grid gap-5 border-b border-[#D9D0C1] py-6 sm:grid-cols-[112px_1fr_auto] sm:items-center"
    >
      <Cover product={product} ratio="aspect-square" className="w-28" />
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="ed-serif text-[1.45rem] font-semibold tracking-[-0.02em] text-[#171412]">
            {product.name}
          </h3>
          <span className="text-[0.66rem] uppercase tracking-[0.12em] text-[#8A8175]">
            {product.category} · {product.duration}
          </span>
        </div>
        <p className="mt-1 max-w-md text-[0.88rem] leading-relaxed text-[#6F675C]">{product.tagline}</p>
        <p className="mt-2 text-[0.72rem] text-[#8A8175]">{product.modality} · Entrega por WhatsApp</p>
      </div>
      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
        <div className="text-right">
          <p className="ed-serif text-[1.45rem] font-semibold tracking-[-0.02em] text-[#171412]">
            {formatMoney(product.price)}
          </p>
          <p className="text-[0.6rem] uppercase tracking-[0.12em] text-[#8A8175]">COP · estimado</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-[#1D3FE8]">
          Ver plan <Icon name="arrowRight" size={14} />
        </span>
      </div>
    </Link>
  );
}
