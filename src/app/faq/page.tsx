import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion, type FaqGroup } from "@/components/shop/FaqAccordion";
import { Mascot } from "@/components/brand/Mascot";
import { Icon } from "@/components/ui/Icon";
import { SITE_URL } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Cómo funciona NØVIX: activación de servicios, métodos de pago, tiempos, combos, privacidad y seguimiento de pedidos.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Preguntas frecuentes — NØVIX",
    description: "Todo lo que necesitas saber antes de comprar entretenimiento digital.",
    url: `${SITE_URL}/faq`,
    images: ogImage("Preguntas frecuentes", "AYUDA"),
  },
};

const GROUPS: FaqGroup[] = [
  {
    title: "Compra y activación",
    items: [
      {
        question: "¿Necesito crear una cuenta para comprar?",
        answer:
          "No. Puedes completar el pedido con tu nombre, correo y WhatsApp. Usamos esos datos solo para confirmar la disponibilidad, coordinar el pago y darte seguimiento.",
      },
      {
        question: "¿Cómo se activa mi servicio?",
        answer:
          "La activación se realiza sobre tu propia cuenta de la plataforma, con la modalidad indicada en cada ficha. El equipo te indica los pasos exactos por WhatsApp. No pedimos tu contraseña ni accedemos a tus datos personales de la plataforma.",
      },
      {
        question: "¿Cuánto tarda la activación?",
        answer:
          "Depende del servicio y de la modalidad. El tiempo estimado se confirma contigo antes de pagar. No prometemos activaciones instantáneas: preferimos darte un plazo real y avisarte si algo se retrasa.",
      },
      {
        question: "¿Qué pasa si el servicio no está disponible?",
        answer:
          "Si al revisar tu pedido el servicio no está disponible, te lo informamos antes de cualquier cobro y puedes cambiarlo por otro o cancelar sin costo.",
      },
      {
        question: "¿Los precios son finales?",
        answer:
          "Los precios marcados como referencia (REF.) se confirman antes de pagar. El total del pedido se congela cuando el equipo valida la disponibilidad y el método de pago. Si el precio cambia, te avisamos antes de cobrar.",
      },
    ],
  },
  {
    title: "Pagos",
    items: [
      {
        question: "¿Qué métodos de pago aceptan?",
        answer:
          "Transferencia Bancolombia, Nequi, Daviplata y coordinación directa por WhatsApp. Los datos de pago se comparten contigo después de confirmar el pedido; no se muestran de forma pública en el sitio.",
      },
      {
        question: "¿El sitio cobra automáticamente?",
        answer:
          "No. El sitio genera el pedido y el folio; el cobro lo valida una persona del equipo. No almacenamos datos de tarjetas ni procesamos pagos automáticos en esta versión.",
      },
      {
        question: "¿Puedo pedir factura?",
        answer:
          "Escríbenos por WhatsApp con tu folio y tus datos fiscales. Te confirmamos si es posible para tu caso antes de emitir cualquier comprobante.",
      },
    ],
  },
  {
    title: "Combos y promociones",
    items: [
      {
        question: "¿Cómo se calcula el ahorro de un combo?",
        answer:
          "Sumamos los precios publicados de los servicios incluidos y aplicamos el porcentaje de descuento del combo. El descuento se recalcula en el servidor al confirmar el pedido, para que nunca pagues de más si un precio cambió.",
      },
      {
        question: "¿Puedo acumular dos combos?",
        answer:
          "No. Solo se aplica un combo por pedido. Si agregas servicios de dos combos distintos, el sistema aplica el de mayor ahorro y te lo muestra en el resumen.",
      },
    ],
  },
  {
    title: "Soporte y privacidad",
    items: [
      {
        question: "¿Cómo doy seguimiento a mi pedido?",
        answer:
          "Al confirmar el pedido recibes un folio. Con él puedes abrir la página de seguimiento (/pedido/TU-FOLIO) y ver el estado actualizado, o escribirnos por WhatsApp con el mismo folio.",
      },
      {
        question: "¿Qué hacen con mis datos?",
        answer:
          "Usamos nombre, correo y WhatsApp únicamente para procesar y dar seguimiento al pedido. No vendemos ni compartimos tus datos con terceros ajenos a la operación. Puedes solicitar acceso, corrección o eliminación escribiéndonos.",
      },
      {
        question: "¿Guardan mis contraseñas?",
        answer:
          "Nunca. NØVIX no solicita ni almacena contraseñas de tus cuentas de streaming, música o herramientas digitales. Si alguien te pide tu contraseña a nombre de NØVIX, repórtalo por WhatsApp.",
      },
      {
        question: "¿Están afiliados a Netflix, Spotify u otras plataformas?",
        answer:
          "No. Somos una tienda independiente. Las marcas mencionadas pertenecen a sus titulares y cada servicio se sujeta a sus propios términos y condiciones.",
      },
    ],
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GROUPS.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-line">
        <div className="container-nx grid gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-16">
          <div>
            <nav
              aria-label="Ruta de navegación"
              className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
            >
              <Link href="/" className="transition hover:text-bone">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-bone/70">FAQ</span>
            </nav>
            <span className="eyebrow text-acid">Antes de comprar</span>
            <h1 className="display mt-4 text-[clamp(2.6rem,6.4vw,4.8rem)] text-bone">
              Preguntas
              <br />
              <span className="text-electric">frecuentes.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone/55">
              Respuestas directas sobre activación, pagos, combos y privacidad. Si falta algo, el
              equipo responde por WhatsApp.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[280px]">
            <Mascot variant="support" className="w-full" label="Personaje de soporte NØVIX" />
          </div>
        </div>
      </section>

      <div className="container-nx grid gap-10 py-12 lg:grid-cols-[1fr_320px] lg:py-16">
        <FaqAccordion groups={GROUPS} />
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-[#0A0810] p-5">
            <h2 className="font-display text-xl uppercase text-bone">¿Otra duda?</h2>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-bone/45">
              Escríbenos y te respondemos por orden de llegada. Incluye el servicio que te interesa
              para agilizar la respuesta.
            </p>
            <a
              href={whatsappLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-sm mt-4 flex h-11 items-center justify-center gap-2 bg-acid font-mono text-[0.6rem] uppercase tracking-[0.14em] text-void"
            >
              <Icon name="whatsapp" size={15} />
              WhatsApp
            </a>
            <Link
              href="/contacto"
              className="mt-2 flex h-11 items-center justify-center gap-2 border border-line font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/60 transition hover:border-bone/40 hover:text-bone"
            >
              Ver contacto
            </Link>
          </div>
          <div className="border border-line p-5">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/30">
              Documentos
            </p>
            <div className="mt-3 space-y-2">
              <Link href="/terminos" className="block text-[0.8rem] text-bone/60 transition hover:text-acid">
                Términos y condiciones
              </Link>
              <Link href="/privacidad" className="block text-[0.8rem] text-bone/60 transition hover:text-acid">
                Política de privacidad
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
