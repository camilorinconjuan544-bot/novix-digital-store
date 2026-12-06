"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";
import type { ProductView } from "@/lib/types";

export function ProductPurchase({ product }: { product: ProductView }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const disabled = product.availability === "sold_out";

  const handleAdd = () => {
    add(
      {
        slug: product.slug,
        name: product.name,
        price: product.price,
        modality: product.modality,
        duration: product.duration,
        accent: product.accent,
        art: product.art,
        priceVerified: product.priceVerified,
        categoryName: product.category.name,
      },
      { quantity },
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-stretch gap-3">
        <div className="flex items-center border border-line">
          <button
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="flex h-12 w-10 items-center justify-center text-bone/60 transition hover:bg-bone/5 hover:text-bone"
            aria-label="Reducir cantidad"
          >
            <Icon name="minus" size={14} />
          </button>
          <span className="w-9 text-center font-mono text-sm">{quantity}</span>
          <button
            onClick={() => setQuantity((value) => Math.min(5, value + 1))}
            className="flex h-12 w-10 items-center justify-center text-bone/60 transition hover:bg-bone/5 hover:text-bone disabled:opacity-30"
            disabled={quantity >= 5}
            aria-label="Aumentar cantidad"
          >
            <Icon name="plus" size={14} />
          </button>
        </div>
        <Button onClick={handleAdd} size="lg" icon="cart" iconPosition="left" disabled={disabled} className="flex-1">
          {disabled ? "Sin disponibilidad" : "Agregar al carrito"}
        </Button>
      </div>

      <a
        href={whatsappLink("product", {
          product: {
            name: product.name,
            slug: product.slug,
            price: product.price,
            modality: product.modality,
            duration: product.duration,
            quantity,
          },
        })}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { source: "product_detail", productSlug: product.slug })}
        className="chamfer-sm flex h-12 w-full items-center justify-center gap-2.5 border border-bone/20 font-semibold uppercase tracking-[0.14em] text-bone/85 transition hover:border-[#25D366]/60 hover:text-[#25D366]"
      >
        <Icon name="whatsapp" size={17} />
        Consultar disponibilidad
      </a>

      <ul className="space-y-2 pt-1">
        {[
          "Pago validado manualmente antes de activar.",
          "Sin contraseñas: la activación se hace contigo.",
          "Seguimiento del pedido por WhatsApp.",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2 text-[0.78rem] text-bone/45">
            <Icon name="check" size={13} className="mt-0.5 shrink-0 text-acid" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
