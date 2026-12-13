import { BrandArt } from "@/components/brand/BrandArt";
import type { MockProduct } from "@/components/preview-a/data";

export function Cover({
  product,
  ratio = "aspect-[4/3]",
  className = "",
}: {
  product: MockProduct;
  ratio?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden border border-[#171412]/15 bg-[#FBF8F1] ${ratio} ${className}`}>
      <BrandArt
        slug={product.slug}
        name={product.name}
        accent={product.accent}
        categorySlug={product.categorySlug}
        style="caratula"
      />
    </div>
  );
}
