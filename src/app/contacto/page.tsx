import type { Metadata } from "next";
import Link from "next/link";
import { ContactComposer } from "@/components/shop/ContactComposer";
import { Mascot } from "@/components/brand/Mascot";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import { SITE_URL, STORE_NAME } from "@/lib/constants";

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Contacto y soporte",
  description:
    "Habla con el equipo NØVIX por WhatsApp: dudas de productos, seguimiento de pedidos, pagos y soporte.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: "Contacto y soporte — NØVIX",
    description: "Atención personalizada por WhatsApp.",
    url: `${SITE_URL}/contacto`,
    images: ogImage("Contacto y soporte", "ATENCIÓN AL CLIENTE"),
  },
};

const CHANNELS = [
  {
    title: "WhatsApp",
    detail: WHATSAPP_DISPLAY,
    description: "Canal principal: productos, pagos y seguimiento.",
    icon: "whatsapp" as const,
    href: whatsappLink("support"),
    external: true,
  },
  {
    title: "Correo",
    detail: CONTACT_EMAIL,
    description: "Para facturación, prensa o temas administrativos.",
    icon: "mail" as const,
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
  {
    title: "Seguimiento",
    detail: "Folio NVX-XXXXXX",
    description: "Consulta el estado de tu pedido en línea.",
    icon: "clock" as const,
    href: "/pedido",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-nx grid gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-16">
          <div>
            <nav
              aria-label="Ruta de navegación"
              className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
            >
              <Link href="/" className="transition hover:text-bone">Inicio</Link>
              <span>/</span>
              <span className="text-bone/70">Contacto</span>
            </nav>
            <span className="eyebrow text-acid">Soporte</span>
            <h1 className="display mt-4 text-[clamp(2.6rem,6.4vw,4.8rem)] text-bone">
              Hablemos de
              <br />
              <span className="text-neon">tu próximo plan.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone/55">
              Atendemos por WhatsApp y correo. Respondemos por orden de llegada y te confirmamos
              disponibilidad antes de cualquier pago.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Atención personalizada", "Sin respuestas automáticas", "Datos protegidos"].map((item) => (
                <span key={item} className="border border-line px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/45">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[280px]">
            <Mascot variant="support" className="w-full" label="Personaje de soporte NØVIX" />
          </div>
        </div>
      </section>

      <div className="container-nx grid gap-6 py-12 lg:grid-cols-[1fr_1fr] lg:py-16">
        <div className="space-y-3">
          {CHANNELS.map((channel) =>
            channel.href === "/pedido" ? (
              <div key={channel.title} className="border border-line bg-[#0A0810] p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-acid">
                    <Icon name={channel.icon} size={17} />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-bone">{channel.title}</h2>
                    <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-bone/50">
                      {channel.detail}
                    </p>
                    <p className="mt-1.5 text-[0.78rem] text-bone/40">{channel.description}</p>
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={channel.title}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-4 border border-line bg-[#0A0810] p-5 transition hover:border-acid/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-acid transition group-hover:border-acid/40">
                  <Icon name={channel.icon} size={17} />
                </span>
                <div className="flex-1">
                  <h2 className="text-sm font-semibold text-bone">{channel.title}</h2>
                  <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-bone/50">
                    {channel.detail}
                  </p>
                  <p className="mt-1.5 text-[0.78rem] text-bone/40">{channel.description}</p>
                </div>
                <Icon name="arrowUpRight" size={14} className="mt-1 text-bone/25 transition group-hover:text-acid" />
              </a>
            ),
          )}
          <div className="border border-line/60 p-5">
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/30">
              Antes de escribir
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-bone/45">
              Nunca compartas contraseñas, códigos de verificación ni datos bancarios por chat.{" "}
              {STORE_NAME} jamás solicita ese tipo de información para activar un servicio.
            </p>
          </div>
        </div>
        <ContactComposer />
      </div>
    </>
  );
}
