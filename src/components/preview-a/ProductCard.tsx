import Link from "next/link";
import { BrandArt } from "@/components/brand/BrandArt";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";
import type { MockProduct } from "./data";

export function ProductCard({ product }: { product: MockProduct }) {
  return (
    <Link
      href={`/preview/direccion-a/producto/${product.slug}`}
      className="group flex flex-col border border-[#26262C] bg-[#101013] transition hover:border-[#3A3A42]"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#26262C] bg-[#0B0B0D]">
        <BrandArt
          slug={product.slug}
          name={product.name}
          accent={product.accent}
          categorySlug={product.categorySlug}
          style="caratula"
        />
        {product.featured && (
          <span className="absolute left-3 top-3 border border-[#B7FF00]/40 bg-[#0B0B0D]/90 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[#B7FF00]">
            Destacado
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#7C7887]">
          <span>{product.category}</span>
          <span>{product.duration}</span>
        </div>
        <h3 className="mt-3 text-[1.15rem] font-bold tracking-tight text-[#F2EFE8]">{product.name}</h3>
        <p className="mt-1.5 text-[0.85rem] leading-relaxed text-[#9B97A3]">{product.tagline}</p>
        <div className="mt-4 flex items-center gap-2 text-[0.72rem] text-[#7C7887]">
          <Icon name="check" size={13} className="text-[#B7FF00]" />
          {product.modality}
        </div>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#26262C] pt-4">
          <div>
            <p className="text-[1.35rem] font-extrabold tracking-tight text-[#F2EFE8]">
              {formatMoney(product.price)}
            </p>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#6F6B78]">
              COP · precio estimado
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[#B7FF00]">
            Ver plan <Icon name="arrowRight" size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
