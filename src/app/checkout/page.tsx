import type { Metadata } from "next";
import { CheckoutClient } from "@/components/shop/CheckoutClient";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Finalizar compra",
  description: "Confirma tu pedido de entretenimiento digital sin registro obligatorio.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <section className="border-b border-line bg-[#0A0810]">
        <div className="container-nx py-10">
          <span className="eyebrow text-acid">Checkout NØVIX</span>
          <h1 className="display mt-3 text-[clamp(2.4rem,5.4vw,3.8rem)] text-bone">
            Confirma tu <span className="text-acid">pedido</span>.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-bone/50">
            Sin registro obligatorio. Revisa el resumen, elige cómo pagar y el equipo confirma la
            disponibilidad contigo.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            {["Pago validado por una persona", "Sin contraseñas", "Soporte por WhatsApp"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-bone/40">
                <Icon name="check" size={12} className="text-acid" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
      <CheckoutClient />
    </>
  );
}
